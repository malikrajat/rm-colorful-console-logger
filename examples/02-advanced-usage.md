# 02 · Advanced Usage

**Goal:** combine metadata, filtering and styling into one startup configuration.

## Code

```ts
import {
  configureLogger,
  success,
  error,
  warn,
  info,
  debug,
  getLoggerConfig,
} from 'rm-colorful-console-logger';

const isProduction = process.env.NODE_ENV === 'production';

configureLogger({
  enabled: !isProduction,
  prefix: 'checkout',
  showTimestamp: !isProduction,
  showCallerInfo: !isProduction,
  levels: { debug: !isProduction, trace: false },
  colors: { success: 'lime', warn: 'gold', error: 'crimson' },
});

success('cart.validated', undefined, cartId, `items=${items.length}`);
warn('payment.retry', undefined, attempt, 'of', 3);
error('payment.failed', undefined, reason);
debug('payload', undefined, JSON.stringify({ cartId, items: items.length }));

console.log(getLoggerConfig()); // inspect what is active
```

## Rendered shape

```
[checkout] 2026-09-27T10:15:32.104Z (src/cart.ts:42) cart.validated c_9f2 items=3
```

The parts appear in this order: `[prefix]`, ISO timestamp, `(file:line)`, then the message and any
extra values.

## Why this order works

1. **Prefix** identifies the subsystem at a glance.
2. **Timestamp** makes logs sortable when several services write to one terminal.
3. **Caller info** removes the "where is this coming from?" step during development.
4. **Level colours** let your eye skip noise instead of reading every line.

## Turn metadata off in production

`showCallerInfo` is the most expensive option (it reads an `Error` stack on every call) and the least
useful in a minified build. Keep it development-only.

## Related

- [Level Filtering](./04-level-filtering.md)
- [Configuration](../docs/configuration.md)
