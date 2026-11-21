# 10 · Failure Handling

**Goal:** log failures so they are genuinely useful — without leaking secrets, losing the stack, or
swallowing the error.

## 1. Log the error you caught

```ts
import { error, warn } from 'rm-colorful-console-logger';

try {
  await chargeCustomer(order);
} catch (cause) {
  error('payment.failed', undefined, cause instanceof Error ? cause.message : cause);
  throw cause;
}
```

Two rules are doing the work here:

1. `throw cause` — logging is not error handling. Re-throw so the caller can still react.
2. `cause instanceof Error ? cause.message : cause` — a thrown value is not guaranteed to be an
   `Error`, so narrow it before reading `.message`.

## 2. Keep the stack trace

The library joins every argument with the message string, so a raw `Error` object loses its
inspectable shape. Log the message through the library and hand the object to the console when you
need the stack:

```ts
try {
  await chargeCustomer(order);
} catch (cause) {
  error('payment.failed', undefined, describe(cause));
  if (cause instanceof Error && process.env.NODE_ENV !== 'production') {
    console.error(cause); // native inspect: keeps the stack, the cause chain and the frames
  }
  throw cause;
}

function describe(cause: unknown): string {
  if (cause instanceof Error) return `${cause.name}: ${cause.message}`;
  return String(cause);
}
```

## 3. Walk the cause chain

Wrapped errors hide the interesting part in `cause`:

```ts
function formatCauseChain(cause: unknown, depth = 0): string {
  if (!(cause instanceof Error)) return String(cause);
  const head = `${cause.name}: ${cause.message}`;
  if (depth >= 3 || cause.cause === undefined) return head;
  return `${head} <- ${formatCauseChain(cause.cause, depth + 1)}`;
}

error('db.query.failed', undefined, formatCauseChain(cause));
// Error: query timeout <- Error: connection refused
```

The depth guard matters: a self-referencing `cause` would otherwise recurse forever.

## 4. Log a retry without crying wolf

```ts
import { error, info, warn } from 'rm-colorful-console-logger';

async function withRetry<T>(label: string, run: () => Promise<T>, attempts = 3): Promise<T> {
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const result = await run();
      if (attempt > 1) info(`${label}.recovered`, undefined, `attempt ${attempt}`);
      return result;
    } catch (cause) {
      if (attempt === attempts) {
        error(`${label}.exhausted`, undefined, `${attempts} attempts`);
        throw cause;
      }
      warn(`${label}.retry`, undefined, attempt, 'of', attempts);
      await new Promise((resolve) => setTimeout(resolve, 2 ** attempt * 100));
    }
  }
  throw new Error('unreachable');
}
```

Level mapping: retries are `warn`, exhaustion is `error`, recovery is `info`. That way a dashboard
that counts `error` lines reports real failures only.

## 5. Redact before you log

```ts
const SENSITIVE = /(password|token|secret|authorization|api[-_]?key)/i;

function redact(value: unknown): unknown {
  if (value === null || typeof value !== 'object') return value;
  if (Array.isArray(value)) return value.map(redact);

  const out: Record<string, unknown> = {};
  for (const [key, entry] of Object.entries(value)) {
    out[key] = SENSITIVE.test(key) ? '[redacted]' : redact(entry);
  }
  return out;
}

warn('auth.rejected', undefined, JSON.stringify(redact(request)));
```

See [Security](../docs/security.md) for the full list of what must never reach a log line.

## 6. Log-and-throw for guards

```ts
function assertPositive(value: number, label: string): void {
  if (value <= 0) {
    const message = `${label} must be positive`;
    error('validation.failed', undefined, message);
    throw new RangeError(message);
  }
}
```

The log is for the operator, the throw is for the program. Both, not either.

## 7. Top-level safety net

```ts
process.on('unhandledRejection', (reason) => {
  error('process.unhandledRejection', undefined, describe(reason));
});

process.on('uncaughtException', (cause) => {
  error('process.uncaughtException', undefined, describe(cause));
  process.exitCode = 1;
});
```

Keep these minimal: they should report and exit, not attempt recovery.

## Anti-patterns

| Anti-pattern                               | Why it hurts                             |
| ------------------------------------------ | ---------------------------------------- |
| `catch (e) {}` with no log                 | Failures become invisible                |
| `error(String(wholeRequestObject))`        | Leaks credentials and floods the console |
| Logging the same failure in every layer    | One incident, ten log lines              |
| `error()` for expected validation failures | Trains people to ignore the red lines    |
| Logging and swallowing                     | The caller proceeds with a broken state  |

## Related

- [Troubleshooting](../docs/troubleshooting.md)
- [Security](../docs/security.md)
- [Best Practices](../docs/best-practices.md)
