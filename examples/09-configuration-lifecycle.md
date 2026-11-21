# 09 · Configuration Lifecycle

**Goal:** configure the logger exactly once at startup, inspect what is active, and reset cleanly
between tests.

## The lifecycle

```
defaults → configureLogger(...) → log, log, log → resetLoggerConfig() → defaults
```

Global configuration is module-level state. It is convenient at application level and easy to
leak between tests, so treat it as a resource with an explicit open and close.

## 1. Configure once at boot

```ts
// src/logger.ts — the single place that touches configuration.
import { configureLogger } from 'rm-colorful-console-logger';

const isProduction = process.env.NODE_ENV === 'production';

export function setupLogger() {
  configureLogger({
    enabled: true,
    prefix: 'api',
    showTimestamp: !isProduction,
    showCallerInfo: !isProduction,
    levels: { debug: !isProduction, trace: false },
    colors: { success: 'lime', warn: 'gold', error: 'crimson' },
  });
}
```

```ts
// src/main.ts — call it before anything logs.
import { setupLogger } from './logger';

setupLogger();
```

## 2. Merge semantics

`configureLogger` merges **shallowly**, except for `levels` and `colors`, which are merged key by
key:

| Call                                                                                                        | Result                            |
| ----------------------------------------------------------------------------------------------------------- | --------------------------------- |
| `configureLogger({ prefix: 'a' })` then `configureLogger({ prefix: 'b' })`                                  | `prefix: 'b'`                     |
| `configureLogger({ levels: { debug: false } })` then `configureLogger({ levels: { trace: false } })`        | both disabled                     |
| `configureLogger({ colors: { success: 'lime' } })` then `configureLogger({ colors: { error: 'crimson' } })` | both overridden                   |
| `configureLogger({ enabled: false })`                                                                       | logging stops; other options stay |

Your second call never has to repeat the first — but it also cannot remove a key by omission. To
clear everything, call `resetLoggerConfig()`.

## 3. Inspect the active configuration

```ts
import { getLoggerConfig } from 'rm-colorful-console-logger';

console.log(getLoggerConfig());
// { enabled: true, showTimestamp: false, showCallerInfo: false, levels: {}, colors: {} }
```

Useful in a startup banner or a health endpoint so an operator can confirm what is active.

## 4. Reset between tests

```ts
import { afterEach, beforeEach } from 'vitest';
import { resetLoggerConfig } from 'rm-colorful-console-logger';

beforeEach(() => {
  resetLoggerConfig();
  vi.spyOn(console, 'log').mockImplementation(() => undefined);
});

afterEach(() => {
  vi.restoreAllMocks();
  resetLoggerConfig();
});
```

Without the reset, a test that silences `debug` changes the behaviour of every later test in the
same file.

## 5. Reset at runtime

```ts
import { configureLogger, resetLoggerConfig } from 'rm-colorful-console-logger';

export function toggleVerbose(on: boolean) {
  if (on) {
    configureLogger({ levels: { debug: true, trace: true }, showCallerInfo: true });
  } else {
    resetLoggerConfig();
  }
}
```

Handy behind a `--verbose` flag or a debug menu in development builds.

## Environment matrix

| Setting          | Development     | Test    | Production  |
| ---------------- | --------------- | ------- | ----------- |
| `enabled`        | `true`          | `false` | `true`      |
| `showTimestamp`  | `true`          | `false` | `true`      |
| `showCallerInfo` | `true`          | `false` | `false`     |
| `levels.debug`   | `true`          | `false` | `false`     |
| `levels.trace`   | `true`          | `false` | `false`     |
| `colors`         | verbose palette | n/a     | errors only |

## Gotcha

Configuration is global, not per-module. Two libraries in one process share it, so a helper that
calls `configureLogger` at import time will surprise its host. Export a `setupLogger()` function
and let the application decide when to call it.

## Related

- [Configuration](../docs/configuration.md)
- [Testing Your Logs](./15-testing-your-logs.md)
- [Production Guard](./16-production-guard.md)
