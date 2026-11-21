import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import Log, {
  configureLogger,
  customLog,
  debug,
  error,
  getLoggerConfig,
  info,
  resetLoggerConfig,
  styledLog,
  success,
  trace,
  warn,
} from '../src/index';

const OriginalError = globalThis.Error;

let logSpy: ReturnType<typeof vi.spyOn>;
let errorSpy: ReturnType<typeof vi.spyOn>;
let warnSpy: ReturnType<typeof vi.spyOn>;
let debugSpy: ReturnType<typeof vi.spyOn>;

/** First argument (the format string) of the most recent call. */
function formatArg(spy: ReturnType<typeof vi.spyOn>): string {
  return String(spy.mock.calls.at(-1)?.[0]);
}

/** Second argument (the CSS style) of the most recent call. */
function styleArg(spy: ReturnType<typeof vi.spyOn>): string {
  return String(spy.mock.calls.at(-1)?.[1]);
}

/** Replace `Error` with a fake whose stack (or failure) we control. */
function stubStack(factory: () => string | undefined): void {
  class FakeError {
    public readonly stack: string | undefined;

    public constructor() {
      this.stack = factory();
    }
  }

  vi.stubGlobal('Error', FakeError as unknown as ErrorConstructor);
}

beforeEach(() => {
  resetLoggerConfig();
  logSpy = vi.spyOn(console, 'log').mockImplementation(() => undefined);
  errorSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
  warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  debugSpy = vi.spyOn(console, 'debug').mockImplementation(() => undefined);
});

afterEach(() => {
  vi.unstubAllGlobals();
  resetLoggerConfig();
});

describe('default colours and console routing', () => {
  it('logs success through console.log in green', () => {
    success('Hello');

    expect(logSpy).toHaveBeenCalledTimes(1);
    expect(formatArg(logSpy)).toBe('%cHello');
    expect(styleArg(logSpy)).toBe('font-weight: bold; color: green');
  });

  it('logs errors through console.error in red', () => {
    error('Boom');

    expect(errorSpy).toHaveBeenCalledTimes(1);
    expect(formatArg(errorSpy)).toBe('%cBoom');
    expect(styleArg(errorSpy)).toBe('font-weight: bold; color: red');
  });

  it('logs warnings through console.warn in orange', () => {
    warn('Careful');

    expect(warnSpy).toHaveBeenCalledTimes(1);
    expect(styleArg(warnSpy)).toBe('font-weight: bold; color: orange');
  });

  it('logs info through console.log in blue', () => {
    info('FYI');

    expect(logSpy).toHaveBeenCalledTimes(1);
    expect(styleArg(logSpy)).toBe('font-weight: bold; color: blue');
  });

  it('logs debug through console.debug in gray', () => {
    debug('Details');

    expect(debugSpy).toHaveBeenCalledTimes(1);
    expect(styleArg(debugSpy)).toBe('font-weight: bold; color: gray');
  });

  it('logs trace through console.debug in darkgray', () => {
    trace('Stack');

    expect(debugSpy).toHaveBeenCalledTimes(1);
    expect(styleArg(debugSpy)).toBe('font-weight: bold; color: darkgray');
  });
});

describe('message handling', () => {
  it('joins extra arguments with a single space', () => {
    success('user', undefined, 42, true);

    expect(formatArg(logSpy)).toBe('%cuser 42 true');
  });

  it('stringifies null and undefined deliberately', () => {
    success(null);
    expect(formatArg(logSpy)).toBe('%cnull');

    error(undefined);
    expect(formatArg(errorSpy)).toBe('%cundefined');
  });

  it('escapes console format specifiers so user input cannot hijack the call', () => {
    info('%s leaked %d %c %o %O %i %f');

    expect(formatArg(logSpy)).toBe('%c%%%s leaked %%%d %%%c %%%o %%%O %%%i %%%f');
  });

  it('accepts numbers, objects and arrays', () => {
    success(1.5, undefined, { a: 1 }, [1, 2]);

    expect(formatArg(logSpy)).toBe('%c1.5 [object Object] 1,2');
  });
});

describe('colour resolution', () => {
  it('lets an explicit colour win over the level default', () => {
    success('Custom', 'crimson');

    expect(styleArg(logSpy)).toBe('font-weight: bold; color: crimson');
  });

  it('uses colours from the global configuration', () => {
    configureLogger({ colors: { success: 'lime' } });
    success('Configured');

    expect(styleArg(logSpy)).toBe('font-weight: bold; color: lime');
  });

  it('still lets an explicit colour win over the configured colour', () => {
    configureLogger({ colors: { success: 'lime' } });
    success('Explicit', 'navy');

    expect(styleArg(logSpy)).toBe('font-weight: bold; color: navy');
  });

  it('sanitises unsafe characters out of colour values', () => {
    success('Safe', 'red; background:url("javascript:alert(1)")');

    // `:` and `;` are stripped, so the injected text cannot start a new declaration.
    expect(styleArg(logSpy)).toBe(
      'font-weight: bold; color: red backgroundurl("javascriptalert(1)")',
    );
  });
});

describe('global configuration', () => {
  it('silences everything when disabled', () => {
    configureLogger({ enabled: false });

    success('hidden');
    error('hidden');
    warn('hidden');
    info('hidden');
    debug('hidden');
    trace('hidden');

    expect(logSpy).not.toHaveBeenCalled();
    expect(errorSpy).not.toHaveBeenCalled();
    expect(warnSpy).not.toHaveBeenCalled();
    expect(debugSpy).not.toHaveBeenCalled();
  });

  it('silences individual levels when a level is set to false', () => {
    configureLogger({ levels: { debug: false, trace: false } });

    debug('hidden');
    trace('hidden');
    info('visible');

    expect(debugSpy).not.toHaveBeenCalled();
    expect(logSpy).toHaveBeenCalledTimes(1);
  });

  it('keeps other level flags when only one level is configured', () => {
    configureLogger({ levels: { debug: false } });
    configureLogger({ levels: { trace: false } });

    expect(getLoggerConfig().levels).toEqual({ debug: false, trace: false });
  });

  it('prepends a prefix when configured', () => {
    configureLogger({ prefix: 'MyApp' });
    success('started');

    expect(formatArg(logSpy)).toBe('%c[MyApp] started');
  });

  it('prepends an ISO timestamp when configured', () => {
    configureLogger({ showTimestamp: true });
    success('started');

    expect(formatArg(logSpy)).toMatch(/^%c\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z started$/);
  });

  it('combines prefix, timestamp, caller info and message in order', () => {
    stubStack(
      () =>
        'Error\n    at getCallerInfo (src/index.ts:1:1)\n    at log (src/index.ts:2:2)\n    at run (app.ts:42:9)',
    );
    configureLogger({ prefix: 'App', showTimestamp: true, showCallerInfo: true });
    success('ready');

    expect(formatArg(logSpy)).toMatch(/^%c\[App\] \S+ \(app\.ts:42\) ready$/);
  });

  it('returns a snapshot of the configuration', () => {
    configureLogger({ prefix: 'App' });

    const snapshot = getLoggerConfig();
    expect(snapshot.prefix).toBe('App');
    expect(snapshot.enabled).toBe(true);
    expect(snapshot.showTimestamp).toBe(false);

    // The returned object is a copy: mutating it must not affect the logger.
    (snapshot as { prefix?: string }).prefix = 'Mutated';
    expect(getLoggerConfig().prefix).toBe('App');
  });

  it('resets back to factory defaults', () => {
    configureLogger({
      enabled: false,
      prefix: 'App',
      showTimestamp: true,
      levels: { debug: false },
      colors: { success: 'lime' },
    });

    resetLoggerConfig();

    const config = getLoggerConfig();
    expect(config.enabled).toBe(true);
    expect(config.prefix).toBeUndefined();
    expect(config.showTimestamp).toBe(false);
    expect(config.levels).toEqual({});
    expect(config.colors).toEqual({});
  });
});

describe('caller information', () => {
  it('reads a modern "at fn (file:line:col)" stack entry', () => {
    stubStack(
      () =>
        'Error\n    at getCallerInfo (index.ts:10:11)\n    at log (index.ts:20:21)\n    at run (app.ts:7:3)',
    );
    configureLogger({ showCallerInfo: true });
    success('here');

    expect(formatArg(logSpy)).toBe('%c(app.ts:7) here');
  });

  it('falls back to a bare "at file:line:col" stack entry', () => {
    stubStack(
      () =>
        'Error\n    at getCallerInfo (index.ts:10:11)\n    at log (index.ts:20:21)\n    at app.ts:99:12',
    );
    configureLogger({ showCallerInfo: true });
    success('here');

    expect(formatArg(logSpy)).toBe('%c(app.ts:99) here');
  });

  it('omits caller info when the stack is unavailable', () => {
    stubStack(() => undefined);
    configureLogger({ showCallerInfo: true });
    success('here');

    expect(formatArg(logSpy)).toBe('%chere');
  });

  it('omits caller info when the stack has no caller frame', () => {
    stubStack(() => 'Error');
    configureLogger({ showCallerInfo: true });
    success('here');

    expect(formatArg(logSpy)).toBe('%chere');
  });

  it('omits caller info when the frame cannot be parsed', () => {
    stubStack(
      () =>
        'Error\n    at getCallerInfo (index.ts:10:11)\n    at log (index.ts:20:21)\n    at someUnknownFrame',
    );
    configureLogger({ showCallerInfo: true });
    success('here');

    expect(formatArg(logSpy)).toBe('%chere');
  });

  it('skips unparsable frames and reports the first caller outside the library', () => {
    stubStack(() => 'Error\n    at <anonymous>\n    at run (app.ts:5:1)');
    configureLogger({ showCallerInfo: true });
    success('here');

    expect(formatArg(logSpy)).toBe('%c(app.ts:5) here');
  });

  it('skips the public wrapper frames as well as the core and helper frames', () => {
    stubStack(
      () =>
        'Error\n    at getCallerInfo (index.ts:10:11)\n    at log (index.ts:20:21)\n    at success (index.ts:30:31)\n    at handler (app.ts:12:5)',
    );
    configureLogger({ showCallerInfo: true });
    success('here');

    expect(formatArg(logSpy)).toBe('%c(app.ts:12) here');
  });

  it('never throws when reading the stack fails', () => {
    stubStack(() => {
      throw new OriginalError('stack unavailable');
    });
    configureLogger({ showCallerInfo: true });

    expect(() => success('here')).not.toThrow();
    expect(formatArg(logSpy)).toBe('%chere');
  });

  it('resolves caller info from a real runtime stack when enabled', () => {
    configureLogger({ showCallerInfo: true });

    expect(() => info('real stack')).not.toThrow();
    expect(formatArg(logSpy)).toContain('real stack');
  });
});

describe('styledLog', () => {
  it('applies background, font size and extra CSS', () => {
    styledLog('Banner', {
      color: 'white',
      background: 'rebeccapurple',
      fontSize: '18px',
      extra: 'text-shadow: 1px 1px 2px gray',
    });

    expect(logSpy).toHaveBeenCalledTimes(1);
    expect(styleArg(logSpy)).toBe(
      'font-weight: bold; color: white; background: rebeccapurple; font-size: 18px; text-shadow: 1px 1px 2px gray',
    );
  });

  it('works without an explicit colour', () => {
    styledLog('Plain');

    expect(styleArg(logSpy)).toBe('font-weight: bold; color: blue');
  });

  it('joins extra arguments', () => {
    styledLog('Count', { color: 'teal' }, 1, 2);

    expect(formatArg(logSpy)).toBe('%cCount 1 2');
  });
});

describe('customLog', () => {
  it('passes the raw CSS through after sanitising it', () => {
    customLog('Urgent', 'color: red; background: yellow; font-size: 2em;');

    expect(logSpy).toHaveBeenCalledTimes(1);
    expect(formatArg(logSpy)).toBe('%cUrgent');
    expect(styleArg(logSpy)).toBe('color: red; background: yellow; font-size: 2em;');
  });

  it('strips characters that could break out of the CSS context', () => {
    customLog('Safe', 'color: red;}<script>alert(1)</script>');

    expect(styleArg(logSpy)).not.toContain('<script>');
  });

  it('joins rest arguments and tolerates empty values', () => {
    customLog(null, 'color: green', undefined, 'tail');

    expect(formatArg(logSpy)).toBe('%cnull undefined tail');
  });

  it('escapes console format specifiers in the message', () => {
    customLog('%s', 'color: green');

    expect(formatArg(logSpy)).toBe('%c%%%s');
  });
});

describe('Log class (backward compatible API)', () => {
  it('exposes every named function as a static method', () => {
    Log.success('s');
    Log.error('e');
    Log.warn('w');
    Log.info('i');
    Log.debug('d');
    Log.trace('t');
    Log.styledLog('st', { color: 'pink' });
    Log.customLog('cu', 'color: pink');

    expect(logSpy).toHaveBeenCalledTimes(4); // success, info, styledLog, customLog
    expect(errorSpy).toHaveBeenCalledTimes(1);
    expect(warnSpy).toHaveBeenCalledTimes(1);
    expect(debugSpy).toHaveBeenCalledTimes(2); // debug + trace
  });

  it('forwards colour arguments', () => {
    Log.success('Custom', 'teal');

    expect(styleArg(logSpy)).toBe('font-weight: bold; color: teal');
  });

  it('manages configuration through static helpers', () => {
    Log.configure({ prefix: 'Classy' });
    expect(Log.getConfig().prefix).toBe('Classy');

    Log.success('hello');
    expect(formatArg(logSpy)).toBe('%c[Classy] hello');

    Log.resetConfig();
    expect(Log.getConfig().prefix).toBeUndefined();
  });

  it('is also the default export', () => {
    expect(Log).toBeTypeOf('function');
    expect(typeof Log.success).toBe('function');
  });
});
