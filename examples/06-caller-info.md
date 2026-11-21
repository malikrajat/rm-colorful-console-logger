# 06 · Caller Info

**Goal:** see where a log came from without adding breadcrumbs by hand.

## Code

```ts
import { configureLogger, debug } from 'rm-colorful-console-logger';

configureLogger({ showCallerInfo: true });

function loadUser(id: string) {
  debug('loadUser', undefined, id); // ← this line reports its own file and line
}

loadUser('u_123');
// %c(src/users.ts:6) loadUser u_123
```

## How it works

The library reads `new Error().stack`, skips every frame that belongs to its own bundle (the helper,
the core `log()` function and the public wrapper you called), then extracts `file:line` from the
first frame that is left. The whole operation is wrapped in `try/catch`: if the stack is unavailable
(strict CSP, some workers, exotic runtimes) the caller info is simply omitted.

## Recommended configuration

```ts
const isProduction = process.env.NODE_ENV === 'production';
configureLogger({ showCallerInfo: !isProduction });
```

## Limits

| Environment                    | Result                                                     |
| ------------------------------ | ---------------------------------------------------------- |
| Node.js with source files      | Accurate `file:line`                                       |
| Bundled/minified browser build | Chunk file and post-minification line                      |
| Workers / strict CSP           | Often omitted entirely                                     |
| Test runners                   | Points into the test file, which is usually what you want  |
| Your own wrapper helpers       | Points at the wrapper, the first frame outside the library |

## Gotcha

Building and parsing a stack on every call is the most expensive feature in the library. Never leave
it enabled in high-frequency loops.

## Related

- [Timestamps and Prefix](./05-timestamps-and-prefix.md)
- [Troubleshooting: caller info](../docs/troubleshooting.md#caller-info-is-missing-or-wrong)
