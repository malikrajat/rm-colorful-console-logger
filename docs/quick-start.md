# Quick Start

## 1. Import

```ts
import { success, error, warn, info, debug, trace } from 'rm-colorful-console-logger';
```

Prefer the named exports over the legacy `Log` class: they are smaller after tree-shaking and are
friendlier to editors and linters.

## 2. Log something

```ts
success('Build finished'); // green
error('Request failed'); // red
warn('Cache is stale'); // orange
info('Server listening'); // blue
debug('payload size: 42'); // gray
trace('entered function'); // dark gray
```

Each call routes to a matching console method:

| Function    | Console method  | Default colour |
| ----------- | --------------- | -------------- |
| `success()` | `console.log`   | `green`        |
| `info()`    | `console.log`   | `blue`         |
| `error()`   | `console.error` | `red`          |
| `warn()`    | `console.warn`  | `orange`       |
| `debug()`   | `console.debug` | `gray`         |
| `trace()`   | `console.debug` | `darkgray`     |

## 3. Pass extra values

> **Careful:** the second positional argument is always the **colour**, not a second message.

```ts
success('user', undefined, userId, role); // correct: colour omitted on purpose
success('user', 'lime', userId, role); // correct: colour supplied
success('user', userId, role); // WRONG: userId is treated as a CSS colour
```

All values are stringified and joined with single spaces.

## 4. Configure once at startup

```ts
import { configureLogger } from 'rm-colorful-console-logger';

configureLogger({
  prefix: 'my-app',
  showTimestamp: true,
  levels: { debug: false, trace: false },
  colors: { success: 'lime', warn: 'gold' },
});
```

`configureLogger` merges into the previous configuration, so repeated calls are safe. See
[Configuration](./configuration.md) for the full option list.

## 5. Style a single call

```ts
import { styledLog, customLog } from 'rm-colorful-console-logger';

styledLog('Deployed', {
  color: 'white',
  background: 'rebeccapurple',
  fontSize: '16px',
});

customLog('Urgent', 'color: red; background: yellow; font-weight: bold;');
```

## 6. Silence everything in production

```ts
configureLogger({ enabled: process.env.NODE_ENV !== 'production' });
```

That single line is the cheapest way to keep shipped builds quiet, because every guarded call
returns before touching `console`.

## Runnable version

```bash
pnpm build
pnpm examples
```

## Next steps

- [API Reference](./api-reference.md) — every export in detail
- [Examples](../examples/README.md) — 18 focused, copy-paste-ready examples
- [Best Practices](./best-practices.md) — patterns for real applications
