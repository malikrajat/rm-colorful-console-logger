# Configuration

`rm-colorful-console-logger` keeps a single global configuration object. Every log call reads it at
call time, so changes apply immediately to all subsequent calls.

```ts
import { configureLogger } from 'rm-colorful-console-logger';

configureLogger({
  enabled: true,
  showTimestamp: false,
  showCallerInfo: false,
  prefix: 'checkout',
  levels: { debug: false, trace: false },
  colors: { success: 'lime', error: 'crimson', warn: 'gold' },
});
```

## Merge semantics

| Sequence                                                                               | Result                                 |
| -------------------------------------------------------------------------------------- | -------------------------------------- |
| `configureLogger({ prefix: 'a' })` then `configureLogger({ prefix: 'b' })`             | `prefix` is `'b'`                      |
| `configureLogger({ levels: { debug: false } })` then `{ levels: { trace: false } }`    | both levels stay disabled              |
| `configureLogger({ colors: { success: 'lime' } })` then `{ colors: { error: 'red' } }` | both colours are kept                  |
| `resetLoggerConfig()`                                                                  | everything returns to factory defaults |

Because `levels` and `colors` merge key by key, you can configure feature by feature:

```ts
if (isVerbose) configureLogger({ levels: { debug: true, trace: true } });
if (isAuditing) configureLogger({ colors: { info: 'teal' } });
```

## Colour precedence

1. Explicit colour argument — `success('ok', 'lime')`
2. Configured colour — `configureLogger({ colors: { success: 'lime' } })`
3. Built-in default — `success` → `green`, `error` → `red`, `warn` → `orange`, `info` → `blue`,
   `debug` → `gray`, `trace` → `darkgray`

## Disabling output

```ts
// Master switch: every method returns immediately.
configureLogger({ enabled: process.env.NODE_ENV !== 'production' });

// Per-level switch: keep errors and warnings, drop chatter.
configureLogger({ levels: { info: false, debug: false, trace: false } });
```

## Prefix, timestamps and caller info

The rendered message is assembled in this order:

```
[<prefix>] <ISO timestamp> (<file>:<line>) <your message>
```

Only the enabled parts are emitted. Example:

```ts
configureLogger({ prefix: 'api', showTimestamp: true });
error('upstream timeout');
// %c[api] 2026-09-27T10:15:32.104Z upstream timeout
```

`showCallerInfo` parses `new Error().stack`. It works in Node and modern browsers, but the file path
is only as accurate as your build: bundlers and source maps often replace it with a chunk name. See
[Troubleshooting](./troubleshooting.md#caller-info-is-missing-or-wrong).

## Environment-driven configuration

```ts
const isProduction = process.env.NODE_ENV === 'production';
const isVerbose = process.env.LOG_LEVEL === 'verbose';

configureLogger({
  enabled: !isProduction || process.env.ENABLE_APP_LOGS === 'true',
  showTimestamp: !isProduction,
  prefix: process.env.APP_NAME ?? 'app',
  levels: {
    debug: !isProduction || isVerbose,
    trace: isVerbose,
  },
});
```

Keep this block in a single `logger.ts` module and import it everywhere, so configuration is applied
exactly once.

## Per-scope prefixes

There is one global prefix, so build scope-aware messages by composing your own helper:

```ts
import { info } from 'rm-colorful-console-logger';

export const scoped =
  (scope: string) =>
  (msg: unknown, ...rest: unknown[]) =>
    info(msg, undefined, `[${scope}]`, ...rest);

const db = scoped('db');
db('connected', 'primary'); // [db] connected primary
```

## Reading the current configuration

```ts
import { getLoggerConfig } from 'rm-colorful-console-logger';

const { enabled, prefix, levels } = getLoggerConfig();
```

The returned object is a shallow copy: safe to inspect, but the `levels`/`colors` sub-objects are
shared references.

## Resetting configuration

```ts
import { resetLoggerConfig } from 'rm-colorful-console-logger';

afterEach(() => resetLoggerConfig());
```

## Configuring for tests

```ts
beforeAll(() => configureLogger({ enabled: false }));
afterAll(() => resetLoggerConfig());
```

Silencing logs in tests keeps CI output readable and avoids leaking secrets into build logs.

## Next steps

- [Architecture](./architecture.md) — why configuration is global and how it is stored
- [Extending the Library](./extending.md) — build a factory for per-instance configuration
