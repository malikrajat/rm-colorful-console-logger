# 04 · Level Filtering

**Goal:** keep the signals you need and drop the noise, per environment.

## Code

```ts
import { configureLogger, debug, trace, info, error } from 'rm-colorful-console-logger';

const isDevelopment = process.env.NODE_ENV !== 'production';
const isVerbose = process.env.LOG_LEVEL === 'verbose';

configureLogger({
  levels: {
    debug: isDevelopment || isVerbose,
    trace: isVerbose,
    info: isDevelopment,
  },
});

debug('will be dropped in production');
trace('only with LOG_LEVEL=verbose');
info('dropped in production');
error('always logged');
```

## Presets

```ts
const presets = {
  development: { enabled: true, levels: { trace: false } },
  verbose: { enabled: true, levels: { trace: true } },
  staging: { enabled: true, levels: { trace: false, debug: false } },
  production: { enabled: true, levels: { trace: false, debug: false, info: false } },
  silent: { enabled: false },
} as const;

function applyPreset(name: keyof typeof presets) {
  configureLogger(presets[name]);
}
```

## Filters merge

Calling `configureLogger` twice does not reset the first call:

```ts
configureLogger({ levels: { debug: false } });
configureLogger({ levels: { trace: false } });
// → { debug: false, trace: false }
```

## Re-enabling a level

```ts
configureLogger({ levels: { debug: true } });
```

Only the keys you pass change; everything else keeps its previous value.

## Gotcha

A disabled level returns before any string work, which is why it is safe to leave log calls in hot
paths — but the function call and the argument array still happen. Guard expensive message building
yourself; see [Performance](./17-performance.md).

## Related

- [Production Guard](./16-production-guard.md)
- [Configuration](../docs/configuration.md)
