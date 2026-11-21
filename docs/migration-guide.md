# Migration Guide

## Overview

| Version | API style                                                            | Status                  |
| ------- | -------------------------------------------------------------------- | ----------------------- |
| 1.x     | `Log` class only                                                     | Legacy, still supported |
| 2.x     | `Log` class + configuration helpers                                  | Legacy, still supported |
| 3.x     | Named exports as the primary API, `Log` kept as a deprecated wrapper | Current                 |

## From the class API to named exports

```ts
// Before (v1/v2)
import { Log } from 'rm-colorful-console-logger';

Log.success('Saved', 'green');
Log.configure({ prefix: 'app' });
Log.resetConfig();
Log.getConfig();
```

```ts
// After (v3)
import {
  success,
  configureLogger,
  resetLoggerConfig,
  getLoggerConfig,
} from 'rm-colorful-console-logger';

success('Saved', 'green');
configureLogger({ prefix: 'app' });
resetLoggerConfig();
getLoggerConfig();
```

### Method mapping

| Class API                              | Named export                        |
| -------------------------------------- | ----------------------------------- |
| `Log.success(msg, color?, ...rest)`    | `success(msg, color?, ...rest)`     |
| `Log.error(...)`                       | `error(...)`                        |
| `Log.warn(...)`                        | `warn(...)`                         |
| `Log.info(...)`                        | `info(...)`                         |
| `Log.debug(...)`                       | `debug(...)`                        |
| `Log.trace(...)`                       | `trace(...)`                        |
| `Log.styledLog(msg, options, ...rest)` | `styledLog(msg, options?, ...rest)` |
| `Log.customLog(msg, rawCss, ...rest)`  | `customLog(msg, rawCss, ...rest)`   |
| `Log.configure(config)`                | `configureLogger(config)`           |
| `Log.resetConfig()`                    | `resetLoggerConfig()`               |
| `Log.getConfig()`                      | `getLoggerConfig()`                 |

There is no behaviour change in the mapping: the class methods forward to the same functions.

## From plain `console.log`

```ts
// Before
console.log('✅ Build finished');
console.error('❌ Build failed');
console.warn('⚠️ Cache is stale');
```

```ts
// After
import { success, error, warn } from 'rm-colorful-console-logger';

success('Build finished');
error('Build failed');
warn('Cache is stale');
```

Benefits: stable keywords instead of emoji, consistent colours, one switch to silence everything, and
sanitised formatting.

## Upgrading to 2.1.0

2.1.0 fixes the issues that the unit suite and the runnable examples uncovered:

1. **Configured colours were ignored.** Named functions always substituted the built-in default, so
   `configureLogger({ colors })` never applied. Precedence is now
   `explicit → configured → default` for every level.
2. **`styledLog()` threw without options.** The second parameter is now optional and defaults to `{}`.
3. **`customLog()` normalised values inconsistently.** `null` and `undefined` now render as
   `null`/`undefined`, matching the rest of the API, and messages go through the same
   format-specifier escaping.
4. **`showCallerInfo` reported the library, not your code.** It read a fixed stack index, which
   always landed on the internal wrapper function. It now walks the stack and returns the first
   frame outside the library, so `(file:line)` is the real call site.
5. **The build script imported an undeclared dependency.** `copy-extra-files.js` used `fs-extra`,
   which is not (and never was) a declared dependency. It now uses `node:fs`.

If you relied on the old behaviour, watch for:

| Change                                                           | Impact                                                                            |
| ---------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Configured colours now apply                                     | Logs previously rendered in default colours may render in your configured colours |
| `styledLog()` no longer throws without options                   | Code that used the throw for control flow (unlikely) must change                  |
| `customLog()` prints `null`/`undefined` instead of empty strings | Log lines may be slightly longer                                                  |
| Caller info now points at your file instead of `index.ts`        | `showCallerInfo` output changes — and becomes useful                              |

## Adoption checklist

1. Replace class calls with named imports (or keep the class — it still works).
2. Move configuration into one `logger.ts` module and call `configureLogger` once at boot.
3. Audit call sites for the colour position: `fn(msg, undefined, value)`.
4. Silence `debug`/`trace` outside development.
5. Add `resetLoggerConfig()` to your test teardown.
6. Re-run your tests; assert on the format string and style arguments.

## Codemod

For large codebases, a quick regex migration of the common calls is usually enough:

```bash
# Review before committing: this rewrites Log.x( → x( and updates the import.
rg -l "Log\.(success|error|warn|info|debug|trace)\(" src | xargs sed -i -E \
  "s/Log\.(success|error|warn|info|debug|trace)\(/\1(/g"
```

Then fix the import statement and any `Log.configure`/`Log.resetConfig`/`Log.getConfig` usages by
hand.

## Next steps

- [API Reference](./api-reference.md) — the complete current surface
- [Examples](../examples/18-migration-from-console-log.md) — a migration walkthrough
