# Performance Optimization

Logging should be free when it is disabled and cheap when it is enabled. Here is what the library
already does, and what you should do on top of it.

## What the library does for you

| Optimisation                           | Effect                                                |
| -------------------------------------- | ----------------------------------------------------- |
| Early guard on `enabled`               | A silenced call returns after two boolean checks      |
| Per-level guard before any string work | Disabled levels cost nothing beyond a lookup          |
| No `console` access at import time     | Safe in SSR, workers and strict CSP environments      |
| `sideEffects: false` + named exports   | Bundlers drop the levels and helpers you never import |
| No dependencies                        | Nothing extra to parse, bundle or audit               |

## Guard expensive work yourself

The library cannot know that building the message is expensive. Check the configuration first:

```ts
import { debug, getLoggerConfig } from 'rm-colorful-console-logger';

function onMessage(payload: unknown) {
  if (getLoggerConfig().enabled && getLoggerConfig().levels?.debug !== false) {
    debug('payload', undefined, JSON.stringify(payload));
  }
  process(payload);
}
```

Without that guard, `JSON.stringify(payload)` runs even when the log is discarded.

## Avoid the expensive options in hot paths

| Option           | Cost                                             | Advice                                       |
| ---------------- | ------------------------------------------------ | -------------------------------------------- |
| `showCallerInfo` | Builds and parses an `Error` stack on every call | Leave it off in loops and per-request paths  |
| `showTimestamp`  | One `Date` allocation per call                   | Cheap, but pointless in high-frequency loops |
| `styledLog`      | Extra object allocation per call                 | Prefer the plain level helpers               |
| `customLog`      | Regex sanitisation of the CSS string             | Precompute the CSS string as a constant      |

```ts
// Precompute constants instead of rebuilding them per call.
const URGENT_CSS = 'color: #fff; background: #b91c1c; padding: 2px 6px;';
customLog('Outage', URGENT_CSS);
```

## Silence production builds

```ts
import { configureLogger } from 'rm-colorful-console-logger';

configureLogger({ enabled: process.env.NODE_ENV !== 'production' });
```

Because the guard is the first check in the core function, this is the cheapest option available: no
string concatenation, no arrays, no console calls.

## Keep bundles small

```ts
// Good: only the level you use is bundled.
import { error } from 'rm-colorful-console-logger';

// Bad: imports the class wrapper and defeats tree-shaking.
import { Log } from 'rm-colorful-console-logger';
```

If you need several levels, import them individually — the bundler keeps only those functions plus
the shared core.

## Avoid logging inside render loops

In React, Vue, Angular or Svelte, keep logs out of render functions and computed getters. Even a
discarded call allocates an argument array, and a rate-limited log is usually what you actually want:

```ts
let lastLogged = 0;

export function rateLimitedWarn(msg: unknown) {
  const now = Date.now();
  if (now - lastLogged < 1000) return;
  lastLogged = now;
  warn(msg);
}
```

## Log volume over micro-optimisation

The dominant cost of logging is almost never the formatter — it is the volume, the I/O and the log
storage bill. Reduce volume first:

1. Disable `debug`/`trace` outside development.
2. Log aggregates (`processed 1200 items`) instead of per-item lines.
3. Use sampling for high-frequency events.
4. Keep errors and warnings, which are naturally low volume.

## Measuring

```ts
import { performance } from 'node:perf_hooks';
import { configureLogger, debug } from 'rm-colorful-console-logger';

configureLogger({ enabled: false });
console.log = () => undefined; // silence the sink so you measure the library

const start = performance.now();
for (let i = 0; i < 1_000_000; i++) debug('tick', undefined, i);
console.log(`disabled: ${(performance.now() - start).toFixed(1)}ms`);
```

## Next steps

- [Configuration](./configuration.md) — the guards referenced above
- [Best Practices](./best-practices.md) — log volume and structure
