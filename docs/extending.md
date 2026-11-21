# Extending the Library

The core API is intentionally minimal. Everything below is built on top of the public exports, which
means you get upgrades for free and never fork the library.

## Scoped loggers

There is one global prefix, so compose scope-aware helpers when several modules log:

```ts
import { debug, error, info, warn } from 'rm-colorful-console-logger';

export function createLogger(scope: string) {
  const tag = `[${scope}]`;
  return {
    info: (msg: unknown, ...rest: unknown[]) => info(msg, undefined, tag, ...rest),
    warn: (msg: unknown, ...rest: unknown[]) => warn(msg, undefined, tag, ...rest),
    error: (msg: unknown, ...rest: unknown[]) => error(msg, undefined, tag, ...rest),
    debug: (msg: unknown, ...rest: unknown[]) => debug(msg, undefined, tag, ...rest),
  };
}

const http = createLogger('http');
http.info('GET /health', 200);
// %cGET /health 200 [http]
```

## Tagged levels

Prefer a fixed, greppable vocabulary over free-form prefixes:

```ts
import { success, warn } from 'rm-colorful-console-logger';

success('OK', undefined, 'TASK', 'build', 'took 1.2s');
warn('SLOW', undefined, 'TASK', 'build', 'exceeded budget');
```

## Adding transports

The library writes to `console`; to fan logs out to a file, a socket, or an HTTP collector, wrap the
console methods once at startup rather than patching the library:

```ts
import { configureLogger } from 'rm-colorful-console-logger';

const original = console.info.bind(console);

console.info = (...args: unknown[]) => {
  original(...args);
  void fetch('/telemetry/log', {
    method: 'POST',
    body: JSON.stringify({ args: args.map(String), at: Date.now() }),
  });
};

configureLogger({ levels: { debug: false } });
```

Because the library funnels every level through a console method, this one hook captures everything.

## Custom log levels

New levels are a source change (add to `LogLevel`, `DEFAULT_COLORS`, a public function and the `Log`
class). If you cannot wait for a release, map your domain levels onto the existing six:

| Your level | Maps to   | Why                                                      |
| ---------- | --------- | -------------------------------------------------------- |
| `fatal`    | `error`   | Uses `console.error`, stays visible in every environment |
| `notice`   | `info`    | Neutral, always-on signal                                |
| `verbose`  | `debug`   | Hidden by default, enabled during investigation          |
| `audit`    | `success` | Green, non-error confirmation                            |

```ts
export const notice = (msg: unknown, ...rest: unknown[]) => info(msg, 'teal', ...rest);
```

## Environment-aware wrapper

```ts
import { configureLogger, type LoggerConfig } from 'rm-colorful-console-logger';

export function initLogging(
  env: 'dev' | 'staging' | 'prod',
  overrides: Partial<LoggerConfig> = {},
) {
  const presets: Record<typeof env, Partial<LoggerConfig>> = {
    dev: { enabled: true, showTimestamp: true, levels: { trace: false } },
    staging: { enabled: true, prefix: 'staging', levels: { trace: false, debug: false } },
    prod: { enabled: false },
  };

  configureLogger({ ...presets[env], ...overrides });
}
```

## Framework injection

In React, Vue, Angular or Svelte, expose the wrapper through the framework's own dependency-injection
mechanism and provide a silent implementation in tests:

```ts
// logger.ts
export interface Logger {
  info(msg: unknown, ...rest: unknown[]): void;
  error(msg: unknown, ...rest: unknown[]): void;
}

export const silentLogger: Logger = { info() {}, error() {} };
```

```tsx
// React
import { createContext, useContext } from 'react';
import { createLogger, type Logger } from './logger';

const LoggerContext = createContext<Logger>(createLogger('ui'));
export const useLogger = () => useContext(LoggerContext);
```

## Formatting values

Objects are stringified, so format them before logging:

```ts
import { info } from 'rm-colorful-console-logger';

const pretty = (value: unknown) => JSON.stringify(value, null, 2);

info('payload', undefined, pretty({ retries: 3, region: 'eu-west-1' }));
```

For a collapsed, single-line alternative, use `JSON.stringify(value)`.

## Guidelines for extensions

1. Depend only on the public exports — never reach into `src/index.ts` internals.
2. Keep helpers pure so they can be unit tested without mocking `console`.
3. Return `void` from loggers; do not make logging part of a control flow.
4. Do not let logging throw: wrap risky work (serialisation, network) in `try/catch`.

## Next steps

- [Best Practices](./best-practices.md) — applied patterns
- [Performance Optimization](./performance-optimization.md) — keep wrappers cheap
