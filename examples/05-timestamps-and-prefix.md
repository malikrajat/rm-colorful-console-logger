# 05 · Timestamps and Prefix

**Goal:** produce log lines that are greppable and sortable.

## Code

```ts
import { configureLogger, info, error } from 'rm-colorful-console-logger';

configureLogger({
  prefix: 'api',
  showTimestamp: true,
});

info('server.start', undefined, 'port=3000');
error('db.timeout', undefined, 'primary');
```

## Output shape

```
[api] 2026-09-27T10:15:32.104Z server.start port=3000
[api] 2026-09-27T10:15:33.882Z db.timeout primary
```

The timestamp is a UTC ISO-8601 string, so it sorts lexicographically and parses in every log
platform.

## Combining with caller info

```ts
configureLogger({ prefix: 'api', showTimestamp: true, showCallerInfo: true });
// [api] 2026-09-27T10:15:32.104Z (src/server.ts:88) server.start port=3000
```

## Per-scope tags

There is one global prefix. Add scope as a value instead:

```ts
info('cache.hit', undefined, '[catalog]', key);
```

Or build a scoped helper once:

```ts
import { info as baseInfo } from 'rm-colorful-console-logger';

const scoped =
  (scope: string) =>
  (msg: unknown, ...rest: unknown[]) =>
    baseInfo(msg, undefined, `[${scope}]`, ...rest);

const cache = scoped('cache');
cache('hit', 'products:42');
```

## Gotcha

Timestamps are generated at call time with `new Date().toISOString()`. If you log inside a tight
loop, consider batching the message instead of emitting hundreds of timestamped lines.

## Related

- [Caller Info](./06-caller-info.md)
- [Configuration](../docs/configuration.md)
