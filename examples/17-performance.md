# 17 · Performance

**Goal:** keep logging cheap in hot paths and keep the published bundle small.

## What actually costs time

| Cost                              | When it applies                                              |
| --------------------------------- | ------------------------------------------------------------ |
| Argument evaluation               | Always — arguments are built before the call                 |
| `sanitiseMessage` / `sanitiseCSS` | Once per logged value                                        |
| `Error().stack`                   | Only with `showCallerInfo: true` — by far the most expensive |
| `new Date().toISOString()`        | Only with `showTimestamp: true`                              |
| The `console.*` call itself       | Always, unless the level is disabled                         |

The switch itself is irrelevant next to these. Optimise the four rows, not the function call.

## 1. Do not build expensive arguments for nothing

This is the single biggest win, because the argument runs before the logger sees it:

```ts
import { debug, getLoggerConfig } from 'rm-colorful-console-logger';

// buildReport() runs even when debug is off.
debug('report', undefined, buildReport());
```

Guard the work, not the logging:

```ts
export function isLevelEnabled(level: 'debug' | 'trace' | 'info'): boolean {
  const config = getLoggerConfig();
  return config.enabled && config.levels?.[level] !== false;
}

if (isLevelEnabled('debug')) {
  debug('report', undefined, buildReport());
}
```

## 2. Prefer a build-time flag in shipped code

```ts
if (import.meta.env.DEV) {
  debug('report', undefined, buildReport());
}
```

The bundler removes the block entirely, so neither `buildReport()` nor the log call ships.

## 3. Turn off caller info outside development

`getCallerInfo()` constructs an `Error` and parses its stack on every call. That is fine for a
handful of development logs and expensive in a loop.

```ts
configureLogger({ showCallerInfo: process.env.NODE_ENV === 'development' });
```

## 4. Aggregate inside loops

```ts
import { debug, info } from 'rm-colorful-console-logger';

for (const [index, item] of items.entries()) {
  process(item);

  if (index % 500 === 0) debug('loop.progress', undefined, index);
}

info('loop.done', undefined, items.length);
```

Logging 10,000 lines costs far more in terminal I/O than in the library. Batch them.

## 5. Keep messages simple

```ts
// Cheap: the parts are values, joined by the logger.
info('user.loaded', undefined, userId, ms, 'ms');

// More work before the call: template literal, JSON.stringify, map/filter.
info(`user ${userId} loaded in ${ms}ms after ${steps.map((s) => s.name).join(', ')}`);
```

When a value is genuinely expensive to serialise, guard it:

```ts
if (isLevelEnabled('debug')) {
  debug('payload', undefined, JSON.stringify(payload));
}
```

## 6. Disable in production instead of removing the logger

```ts
configureLogger({ enabled: process.env.NODE_ENV !== 'production' });
```

Disabled levels return before building the style string or calling the console, which is the
cheapest possible path for the calls you keep.

## 7. Bundle size

| Practice                                        | Effect                                |
| ----------------------------------------------- | ------------------------------------- |
| Import only the helpers you use                 | Tree-shaking drops the rest           |
| Avoid `import * as logger from ...`             | Namespace imports defeat tree-shaking |
| Skip the legacy `Log` class in new code         | One less class in the graph           |
| Keep `customLog`/`styledLog` out of hot modules | Smaller module graph per entry        |

```ts
// Good — only `success` and `error` are kept.
import { error, success } from 'rm-colorful-console-logger';
```

```ts
// Bad — pulls the whole namespace.
import * as logger from 'rm-colorful-console-logger';
```

The package declares `"sideEffects": false`, so importing it never forces your bundler to keep
unused code.

## 8. Measure

```ts
const start = performance.now();

for (let i = 0; i < 100_000; i += 1) {
  debug('tick', undefined, i);
}

console.log(`${(performance.now() - start).toFixed(1)} ms`);
```

Run it twice: once with `levels: { debug: false }` and once with debug enabled and the console
spied out, to separate library cost from terminal cost.

## Checklist

- [ ] No expensive argument evaluation behind a disabled level
- [ ] `showCallerInfo` is development-only
- [ ] Loops log every N items, plus a summary
- [ ] `import.meta.env.DEV` (or the bundler equivalent) guards shipped debug calls
- [ ] Named imports only
- [ ] Production keeps `warn`/`error` and drops the rest

## Related

- [Production Guard](./16-production-guard.md)
- [Performance Optimization](../docs/performance-optimization.md)
- [Best Practices](../docs/best-practices.md)
