# 16 · Production Guard

**Goal:** keep shipped builds quiet by default while still surfacing real failures.

## The simplest guard

```ts
import { configureLogger } from 'rm-colorful-console-logger';

configureLogger({
  enabled: process.env.NODE_ENV !== 'production',
});
```

Every level helper and `styledLog` now return without touching the console. One line, no
per-call checks.

## Keep errors visible

Silencing everything hides the failures you actually need. Keep errors on and drop the noise:

```ts
const isProduction = process.env.NODE_ENV === 'production';

configureLogger({
  enabled: true,
  prefix: 'app',
  showTimestamp: true,
  showCallerInfo: false,
  levels: {
    debug: !isProduction,
    trace: !isProduction,
    info: !isProduction,
    success: !isProduction,
    warn: true,
    error: true,
  },
});
```

Development gets every line; production keeps only warnings and errors.

## What the guard does and does not cover

| API                                                  | Respects `enabled` | Respects `levels` |
| ---------------------------------------------------- | ------------------ | ----------------- |
| `success`, `info`, `warn`, `error`, `debug`, `trace` | Yes                | Yes               |
| `styledLog`                                          | Yes                | Yes (as `info`)   |
| `customLog`                                          | **No**             | **No**            |

`customLog` writes to the console directly, so it always prints. Guard it yourself when the call
ships to production:

```ts
import { customLog, getLoggerConfig } from 'rm-colorful-console-logger';

export function debugBanner(msg: string, css: string): void {
  if (!getLoggerConfig().enabled) return;
  customLog(msg, css);
}
```

## Build-time removal

`enabled: false` skips the work at runtime, but the calls and the library stay in the bundle. If
you want them gone entirely, mark the call sites with a compile-time flag so the bundler can drop
them:

```ts
if (import.meta.env.DEV) {
  debug('expensive detail', undefined, heavyPayload);
}
```

With Vite, webpack or esbuild, `import.meta.env.DEV` (or `process.env.NODE_ENV !== 'production'`)
is replaced at build time, and the whole block is removed. Note the double protection:

- the `if` removes the call site from the bundle,
- `configureLogger` still guards anything that runs.

## Guarding expensive arguments

Arguments are evaluated before the function is called, so `debug('payload', undefined, big())`
still runs `big()` even when debug is disabled:

```ts
import { debug, getLoggerConfig } from 'rm-colorful-console-logger';

// Expensive: buildPayload() runs regardless.
debug('payload', undefined, buildPayload());

// Cheap: buildPayload() only runs when debug is on.
if (getLoggerConfig().enabled && getLoggerConfig().levels?.debug !== false) {
  debug('payload', undefined, buildPayload());
}
```

See [Performance](./17-performance.md) for a reusable helper.

## Per-environment configuration

```ts
import { configureLogger, type LoggerConfig } from 'rm-colorful-console-logger';

const configs: Record<string, Partial<LoggerConfig>> = {
  development: {
    enabled: true,
    showTimestamp: true,
    showCallerInfo: true,
    levels: { debug: true, trace: true },
  },
  test: { enabled: false },
  staging: { enabled: true, showTimestamp: true, levels: { debug: false, trace: false } },
  production: {
    enabled: true,
    showTimestamp: true,
    levels: { debug: false, trace: false, info: false, success: false },
  },
};

configureLogger(configs[process.env.NODE_ENV ?? 'development'] ?? configs.development!);
```

## Keep logs out of the shipped tarball

The guard is about runtime output, not bundle contents. To shrink the published bundle further:

- import only the helpers you use (the package is tree-shakable),
- avoid `import * as logger`,
- keep the legacy `Log` class out of new code so bundlers can drop it.

## Checklist

- [ ] `configureLogger` runs at the entry point of every runtime (server and client)
- [ ] `debug` and `trace` are off in production
- [ ] `error` and `warn` stay on in production
- [ ] `customLog` calls are wrapped or removed
- [ ] Expensive arguments sit behind a flag check
- [ ] The build has no leftover `console.log` from debugging sessions

## Related

- [Custom CSS](./08-custom-css.md)
- [Performance](./17-performance.md)
- [Configuration](../docs/configuration.md)
