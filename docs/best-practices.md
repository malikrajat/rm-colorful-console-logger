# Best Practices

## Configure once, in one place

Create a `logger.ts` module that owns configuration, and import the logger functions from it:

```ts
// src/logger.ts
import { configureLogger } from 'rm-colorful-console-logger';

configureLogger({
  prefix: 'checkout',
  showTimestamp: !import.meta.env.PROD,
  levels: { debug: !import.meta.env.PROD, trace: false },
  colors: { success: 'lime', warn: 'gold' },
});

export { success, error, warn, info, debug, trace, styledLog } from 'rm-colorful-console-logger';
```

One configuration point means no module can silently change global behaviour at runtime.

## Remember the colour position

The second positional argument is the colour. Passing a value there by accident is the single most
common misuse:

```ts
info('user', undefined, user.id); // correct
info('user', user.id); // wrong: user.id becomes a CSS colour
```

## Use levels consistently

| Level     | Use it for                                                     | Frequency                     |
| --------- | -------------------------------------------------------------- | ----------------------------- |
| `error`   | Failures that affect the user or the system                    | Rare                          |
| `warn`    | Recoverable problems, deprecations, retries                    | Occasional                    |
| `success` | Completed milestones — deploy finished, connection established | Occasional                    |
| `info`    | Lifecycle and state changes you would read in a postmortem     | Regular                       |
| `debug`   | Development detail, feature flags, payload sizes               | Frequent, dev only            |
| `trace`   | Step-by-step tracing inside a single unit                      | Very frequent, off by default |

If a level feels ambiguous, ask what a reader would do with the line. If the answer is "nothing",
it is `debug` or `trace`.

## Keep messages structured and greppable

```ts
// Good: stable keywords, machine-parsable values, no prose.
info('job.start', undefined, JSON.stringify({ jobId, queue: 'emails' }));

// Bad: prose that is hard to search and impossible to aggregate.
info('Alright, so we just kicked off the email queue job for this user…');
```

## Log values, not templates full of values

```ts
// Avoid
error(`Failed to fetch ${url} after ${attempts} tries`);

// Prefer
error('fetch.failed', undefined, url, `attempts=${attempts}`);
```

This keeps format-specifier escaping and colour handling predictable, and it survives refactors.

## Never log secrets or personal data

- Tokens, API keys, cookies, session ids, passwords
- Full request bodies from authentication or payment endpoints
- Email addresses, phone numbers and anything else covered by your privacy policy
- Raw stack traces that contain environment variables

Apply redaction before the value reaches the logger; see [Security](./security.md#redaction-helpers).

## Do not use logging for control flow

```ts
// Bad
if (process.env.DEBUG) {
  debug('retrying');
  return retry();
}

// Good
if (attempt < maxAttempts) {
  debug('retrying', undefined, attempt);
  return retry();
}
```

Logging must never change behaviour when it is disabled.

## Keep logging out of render paths

In React, Vue, Angular or Svelte, log from effects, handlers, services and lifecycle hooks. Rendering
can happen many times per second, and every render-phase log allocates and prints.

## Silence in production, but keep errors visible when needed

```ts
const isProduction = process.env.NODE_ENV === 'production';

configureLogger({
  enabled: !isProduction,
  levels: { info: false, debug: false, trace: false },
});
```

If you rely on `error`/`warn` in production, keep `enabled: true` and disable only the chatty levels.

## Wrap errors deliberately

```ts
try {
  await saveOrder(order);
} catch (cause) {
  error('order.save.failed', undefined, order.id, cause instanceof Error ? cause.message : cause);
  throw cause;
}
```

Log the message, keep the stack in the error object, and re-throw so the caller can still decide what
to do. Never swallow an exception just because you logged it.

## Test the contract, not the colours

```ts
expect(console.error).toHaveBeenCalledWith('%csave failed', 'font-weight: bold; color: crimson');
```

Assert on the format string and the style. Colour rendering is devtools behaviour and cannot be
asserted reliably.

## Next steps

- [Configuration](./configuration.md) — every option with examples
- [Troubleshooting](./troubleshooting.md) — when something does not behave as expected
