# 01 · Basic Usage

**Goal:** log at every level and know exactly what you get out of the box.

## Code

```ts
import { success, error, warn, info, debug, trace } from 'rm-colorful-console-logger';

success('Build finished'); // console.log   · green
error('Build failed'); // console.error · red
warn('Cache is stale'); // console.warn  · orange
info('Server listening'); // console.log   · blue
debug('payload size: 42'); // console.debug · gray
trace('entered function'); // console.debug · darkgray
```

## What you get

Each call emits a single styled console call:

```
console.log('%cBuild finished', 'font-weight: bold; color: green')
console.error('%cBuild failed', 'font-weight: bold; color: red')
```

In a browser devtools console the text is coloured and bold. In Node the message prints without
colour, because `%c` is a browser-only directive.

## Choosing the right level

| Level     | Use it for                                                      |
| --------- | --------------------------------------------------------------- |
| `success` | A milestone completed — deploy finished, connection established |
| `info`    | Lifecycle and state changes worth reading later                 |
| `warn`    | Recoverable problems, retries, deprecations                     |
| `error`   | Failures that affect the user or the system                     |
| `debug`   | Development detail, feature flags, payload sizes                |
| `trace`   | Step-by-step tracing inside one unit of work                    |

## Gotcha

The second positional argument is the **colour**:

```ts
success('user', undefined, 42); // → "user 42"
success('user', 42); // → "user" with colour "42" (and no 42 in the message)
```

## Related

- [Advanced Usage](./02-advanced-usage.md)
- [API Reference](../docs/api-reference.md)
