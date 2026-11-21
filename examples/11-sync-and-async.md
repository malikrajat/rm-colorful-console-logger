# 11 · Sync and Async Logging

**Goal:** understand ordering, correlation and cost when logs cross `await` boundaries.

## Logging is synchronous

Every helper writes to the console immediately and returns `undefined`. There is nothing to await,
no queue and no buffering:

```ts
import { debug, info } from 'rm-colorful-console-logger';

info('before');
await Promise.resolve();
info('after');
```

Output order matches code order. A `console.log` inside a promise callback appears when that
callback runs, not when the promise was created.

## Ordering across concurrent work

Interleaved async work produces interleaved logs, and that is correct — but it is hard to read
without a correlation id:

```ts
const runId = crypto.randomUUID().slice(0, 8);

async function handle(jobId: string) {
  debug('job.start', undefined, runId, jobId);
  await processJob(jobId);
  debug('job.done', undefined, runId, jobId);
}

await Promise.all([handle('a'), handle('b')]);
```

```
job.start 3f9ac102 a
job.start 3f9ac102 b
job.done 3f9ac102 b
job.done 3f9ac102 a
```

Add the id as an extra value rather than concatenating it into the message, so the message column
stays greppable.

## Wrapping once, then reusing

```ts
import { error, info, warn } from 'rm-colorful-console-logger';

export function createLogger(scope: string) {
  return {
    info: (msg: string, ...rest: unknown[]) => info(`[${scope}] ${msg}`, undefined, ...rest),
    warn: (msg: string, ...rest: unknown[]) => warn(`[${scope}] ${msg}`, undefined, ...rest),
    error: (msg: string, ...rest: unknown[]) => error(`[${scope}] ${msg}`, undefined, ...rest),
  };
}

const log = createLogger('checkout');
log.info('cart.validated', cartId);
```

No global state, safe under concurrency, and the scope is part of the message. This is the
recommended pattern for async code, because the global `prefix` option is process-wide.

## Batching noisy async work

Logging inside a tight `await` loop is the usual way to flood a terminal. Aggregate instead:

```ts
let processed = 0;
let failures = 0;

for (const item of items) {
  try {
    await handleItem(item);
    processed += 1;
  } catch {
    failures += 1;
  }
  if ((processed + failures) % 100 === 0) {
    info('batch.progress', undefined, processed, 'ok /', failures, 'failed');
  }
}

info('batch.done', undefined, processed, 'ok /', failures, 'failed');
```

## Log-and-throw across `await`

```ts
async function loadConfig(path: string) {
  try {
    return await readJson(path);
  } catch (cause) {
    error('config.load.failed', undefined, path);
    throw cause;
  }
}
```

The log happens before the stack unwinds, so it carries the reason at the moment it was known.

## Fire-and-forget work

```ts
void (async () => {
  try {
    await warmCache();
    debug('cache.warmed');
  } catch (cause) {
    error('cache.warm.failed', undefined, cause instanceof Error ? cause.message : cause);
  }
})();
```

An unawaited promise that throws produces an `unhandledRejection` instead of a log line. Catch it
explicitly, or wire up a top-level handler as shown in
[Failure Handling](./10-failure-handling.md).

## Rules of thumb

| Situation       | Do                                       |
| --------------- | ---------------------------------------- |
| Sequential work | Log at the boundaries, not at every step |
| Concurrent work | Add a correlation id as an extra value   |
| Loops           | Log every N items plus a summary         |
| Fire-and-forget | Always attach a `catch`                  |
| Before `throw`  | Log once, at the layer that has context  |

## Related

- [Failure Handling](./10-failure-handling.md)
- [Performance](./17-performance.md)
- [Configuration](../docs/configuration.md)
