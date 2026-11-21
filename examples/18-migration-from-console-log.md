# 18 · Migration from `console.log`

**Goal:** replace raw console calls with the logger in small, reviewable steps — with no big-bang
rewrite and no broken build.

## The mapping

| Before                             | After                                              |
| ---------------------------------- | -------------------------------------------------- |
| `console.log('done')`              | `success('done')`                                  |
| `console.log('serving on :3000')`  | `info('serving on :3000')`                         |
| `console.warn('stale cache')`      | `warn('stale cache')`                              |
| `console.error('boom')`            | `error('boom')`                                    |
| `console.debug(payload)`           | `debug('payload', undefined, payload)`             |
| `console.trace()`                  | `trace('entered handleRequest')`                   |
| `console.log('%cHi', 'color:red')` | `styledLog('Hi', { color: 'red' })` or `customLog` |

The shape is the same: one message plus optional values. The difference is that a level now decides
the console method and the colour, and configuration can silence it globally.

## Step 1 — add the dependency

```bash
pnpm add rm-colorful-console-logger
```

## 2 — configure once

```ts
// src/logger.ts
import { configureLogger } from 'rm-colorful-console-logger';

export function setupLogger(): void {
  const isProduction = process.env.NODE_ENV === 'production';

  configureLogger({
    enabled: true,
    prefix: 'app',
    showTimestamp: !isProduction,
    showCallerInfo: false,
    levels: { debug: !isProduction, trace: !isProduction },
  });
}
```

```ts
// src/main.ts
import { setupLogger } from './logger';

setupLogger();
```

Configuration is global, so this is the only place that touches it.

## 3 — migrate one module at a time

Start with the module you debug most, map its calls, and run the tests. A single file is easy to
review and easy to revert.

```ts
// before
console.log('[cart] validated', cartId, items.length);
console.warn('[cart] empty');
console.error('[cart] failed', err);
```

```ts
// after
import { error, success, warn } from 'rm-colorful-console-logger';

success('cart.validated', undefined, cartId, items.length);
warn('cart.empty');
error('cart.failed', undefined, err instanceof Error ? err.message : err);
```

Note two deliberate changes:

- the `[cart]` prefix moved into the global `prefix` option, or into the message itself;
- the caught value is narrowed before it is read, which is required under `strict`.

## 4 — fix the argument order while you are there

The second positional argument is the colour, so `console.log('a', b)` does **not** translate to
`success('a', b)`:

```ts
console.log('user', 42); // prints "user 42"

info('user', undefined, 42); // correct: "user 42"
info('user', 'teal', 42); // correct: "user 42" in teal
info('user', 42); // wrong: colour "42", value dropped
```

## 5 — swap the class API for named exports

The class wrapper still works, but named exports are tree-shakable. If you use the class today:

```ts
import { Log } from 'rm-colorful-console-logger';

Log.success('done');
Log.configure({ prefix: 'legacy' });
```

migrate to:

```ts
import { configureLogger, success } from 'rm-colorful-console-logger';

configureLogger({ prefix: 'legacy' });
success('done');
```

| Class method         | Named export           |
| -------------------- | ---------------------- |
| `Log.success(...)`   | `success(...)`         |
| `Log.error(...)`     | `error(...)`           |
| `Log.warn(...)`      | `warn(...)`            |
| `Log.info(...)`      | `info(...)`            |
| `Log.debug(...)`     | `debug(...)`           |
| `Log.trace(...)`     | `trace(...)`           |
| `Log.styledLog(...)` | `styledLog(...)`       |
| `Log.customLog(...)` | `customLog(...)`       |
| `Log.configure(...)` | `configureLogger(...)` |
| `Log.resetConfig()`  | `resetLoggerConfig()`  |
| `Log.getConfig()`    | `getLoggerConfig()`    |

## 6 — remove leftover debugging

```bash
rg "console\.(log|warn|error|debug|trace)" src/ --glob '!**/logger.ts'
```

Anything still matching is either a genuine migration miss or a deliberate native console call —
decide per line. Keeping `console.error(errorObject)` for stack traces is a legitimate exception
([see Failure Handling](./10-failure-handling.md)).

## 7 — verify

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

Then confirm the runtime behaviour that changed:

- errors still reach `stderr`,
- production output is quiet apart from `warn`/`error`,
- no log line contains a raw object where a readable message used to be.

## Rollout checklist

- [ ] Dependency added
- [ ] `setupLogger()` called at every entry point (server and client)
- [ ] One module migrated and reviewed
- [ ] Extra values passed as the third argument, not the second
- [ ] `Log.*` calls replaced with named exports
- [ ] `rg "console\."` shows only intentional calls
- [ ] Production configuration silences `debug`/`trace`
- [ ] `pnpm verify` passes

## Related

- [Migration Guide](../docs/migration-guide.md)
- [Configuration Lifecycle](./09-configuration-lifecycle.md)
- [Basic Usage](./01-basic-usage.md)
