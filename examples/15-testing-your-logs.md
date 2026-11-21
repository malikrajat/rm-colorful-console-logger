# 15 · Testing Your Logs

**Goal:** assert on log output without making the tests brittle or leaking configuration between
specs.

## The two rules

1. **Mock the console, never the library.** The library's contract _is_ the console call.
2. **Reset configuration in `afterEach`.** Global state otherwise leaks between tests.

## A reusable harness

```ts
// tests/helpers/console.ts
import { afterEach, beforeEach, vi } from 'vitest';
import { resetLoggerConfig } from 'rm-colorful-console-logger';

export interface ConsoleSpies {
  log: ReturnType<typeof vi.spyOn>;
  error: ReturnType<typeof vi.spyOn>;
  warn: ReturnType<typeof vi.spyOn>;
  debug: ReturnType<typeof vi.spyOn>;
}

export function installConsoleSpies(): ConsoleSpies {
  const spies = {
    log: vi.spyOn(console, 'log').mockImplementation(() => undefined),
    error: vi.spyOn(console, 'error').mockImplementation(() => undefined),
    warn: vi.spyOn(console, 'warn').mockImplementation(() => undefined),
    debug: vi.spyOn(console, 'debug').mockImplementation(() => undefined),
  };

  beforeEach(() => {
    resetLoggerConfig();
    for (const spy of Object.values(spies)) spy.mockClear();
  });

  afterEach(() => {
    resetLoggerConfig();
  });

  return spies;
}

export function formatArg(spy: ReturnType<typeof vi.spyOn>): string {
  return String(spy.mock.calls.at(-1)?.[0]);
}

export function styleArg(spy: ReturnType<typeof vi.spyOn>): string {
  return String(spy.mock.calls.at(-1)?.[1]);
}
```

## Assert the format string and the style separately

```ts
import { expect, it } from 'vitest';
import { success } from 'rm-colorful-console-logger';
import { formatArg, installConsoleSpies, styleArg } from './helpers/console';

const spies = installConsoleSpies();

it('logs a success in green', () => {
  success('done');

  expect(spies.log).toHaveBeenCalledTimes(1);
  expect(formatArg(spies.log)).toBe('%cdone');
  expect(styleArg(spies.log)).toBe('font-weight: bold; color: green');
});
```

Combining them into one `toHaveBeenCalledWith` assertion works too, but splitting them tells you
_which_ half broke.

## Assert that a level is routed to the right method

```ts
it('routes errors to console.error', () => {
  error('boom');

  expect(spies.error).toHaveBeenCalledTimes(1);
  expect(spies.log).not.toHaveBeenCalled();
});

it('routes debug and trace to console.debug', () => {
  debug('d');
  trace('t');

  expect(spies.debug).toHaveBeenCalledTimes(2);
});
```

## Assert that filtering works

```ts
it('silences debug when the level is disabled', () => {
  configureLogger({ levels: { debug: false } });

  debug('hidden');

  expect(spies.debug).not.toHaveBeenCalled();
});

it('silences everything when disabled', () => {
  configureLogger({ enabled: false });

  success('a');
  error('b');
  warn('c');

  expect(spies.log).not.toHaveBeenCalled();
  expect(spies.error).not.toHaveBeenCalled();
  expect(spies.warn).not.toHaveBeenCalled();
});
```

## Keep configuration out of your application tests

In an app, the logger is noise. Silence it for the whole file instead of asserting on it:

```ts
import { afterAll, beforeAll } from 'vitest';
import { configureLogger, resetLoggerConfig } from 'rm-colorful-console-logger';

beforeAll(() => configureLogger({ enabled: false }));
afterAll(() => resetLoggerConfig());
```

If you prefer not to touch global state in tests, inject a logger interface into your modules and
swap it for a fake — see the façade in [TypeScript Usage](./13-typescript-usage.md).

## Make the caller-info output deterministic

`showCallerInfo` reads `new Error().stack`, so assertions depend on the runner's stack format. Stub
the global:

```ts
import { vi } from 'vitest';

class FakeError {
  public readonly stack =
    'Error\n    at getCallerInfo (src/index.ts:1:1)\n    at log (src/index.ts:2:2)\n    at run (app.ts:7:3)';
}

vi.stubGlobal('Error', FakeError);
configureLogger({ showCallerInfo: true });
```

## Test messages you build, not just the call

When your code composes log messages, assert the composition:

```ts
it('includes the correlation id in extra values', () => {
  log.info('job.start', { runId: 'abc', jobId: '42' });

  expect(formatArg(spies.log)).toContain('job.start');
  expect(formatArg(spies.log)).toContain('runId=abc');
  expect(formatArg(spies.log)).toContain('jobId=42');
});
```

## What not to assert

| Avoid                                  | Reason                                                     |
| -------------------------------------- | ---------------------------------------------------------- |
| The exact timestamp                    | It changes on every run                                    |
| The caller file path                   | It differs between source, build and CI                    |
| `mock.calls.length` on unrelated spies | Ordering across files is not guaranteed                    |
| Colour styling in Node tests           | `%c` is inert there; the style string is the real contract |

## Coverage reminder

The repository gate is 90% for statements, branches, functions and lines, enforced by
`vitest.config.ts`. Run it with:

```bash
pnpm test:coverage
```

## Related

- [Testing](../docs/testing.md)
- [Configuration Lifecycle](./09-configuration-lifecycle.md)
- [Failure Handling](./10-failure-handling.md)
