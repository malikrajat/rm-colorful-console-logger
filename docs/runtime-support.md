# Runtime Support

The library only needs a global `console`. What changes between runtimes is whether the
`%c`-based styling can actually be painted, because `%c` is a **browser console** feature that some
runtimes ignore.

| Runtime                                | Colour rendering                                              | Notes                                                                                    |
| -------------------------------------- | ------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Chrome / Edge devtools                 | Full CSS styling                                              | Reference implementation                                                                 |
| Firefox devtools                       | Full CSS styling                                              | Uses the same `%c` contract                                                              |
| Safari devtools                        | Partial CSS styling                                           | Colour and font-weight are reliable; some properties are ignored                         |
| Node.js 18+                            | **No colour**                                                 | `util.format` consumes `%c` and the style argument; the message text is printed unstyled |
| Deno                                   | Styling in terminals that support the browser formatting spec | Verify against your Deno version                                                         |
| Bun                                    | Same caveat as Deno                                           | Verify against your Bun version                                                          |
| Electron (renderer)                    | Full CSS styling                                              | Chromium devtools                                                                        |
| Electron (main)                        | No colour                                                     | Node semantics                                                                           |
| Cloudflare Workers / edge              | No styling                                                    | No console UI; logs land in the platform dashboard                                       |
| SSR (Next.js, Nuxt, Angular Universal) | Server logs unstyled, client logs styled                      | Import is safe in both phases                                                            |
| React Native / Expo                    | Limited styling                                               | Metro/dev-client consoles support a subset of CSS                                        |
| Jest / Vitest / Cypress / Playwright   | No visual styling                                             | Mock or assert on the arguments instead                                                  |

## Verified Node.js behaviour

```bash
node -e "console.log('%c' + 'hello', 'color: red')"
# → hello
```

Node prints the message and drops both the `%c` marker and the style argument. The practical effect
is that this library gives you **consistent call sites and consistent routing** everywhere, but
browser-grade colours only in browser consoles.

If you need colours in a Node terminal, pair the library with an ANSI-colour package and swap the
console methods once at startup — see [Extending the Library](./extending.md#adding-transports).

## Routing behaves identically everywhere

| Level     | Console method  |
| --------- | --------------- |
| `success` | `console.log`   |
| `info`    | `console.log`   |
| `error`   | `console.error` |
| `warn`    | `console.warn`  |
| `debug`   | `console.debug` |
| `trace`   | `console.debug` |

That matters in Node because `console.error`/`console.warn` write to `stderr` while `console.log`
writes to `stdout`, so piping and log-drain behaviour stay predictable.

## `console.debug` filtering

Chrome DevTools hides `debug`/`trace` output unless the **Verbose** level is enabled. That is a
devtools filter, not a library bug. If your team expects to see them by default, use `info` for the
messages that must always appear or enable verbose logging in the console settings.

## SSR and hydration

```ts
// Safe at module scope: nothing is logged until a function is called.
import { configureLogger, info } from 'rm-colorful-console-logger';

configureLogger({ prefix: 'web' });

export function createServer() {
  info('booting'); // runs on the server → unstyled output
  return { ready: true };
}
```

Guard against duplicated hydration logs by keeping render-phase logging off and logging inside event
handlers or effects instead.

## Runtime feature detection

If you need to know whether styling will be visible, detect the environment once:

```ts
const canStyleLogs =
  typeof window !== 'undefined' &&
  typeof navigator !== 'undefined' &&
  /Chrome|Firefox|Safari|Edg/.test(navigator.userAgent);
```

Avoid using that flag to change call sites; use it only for diagnostics, telemetry explanations or
developer hints.

## Next steps

- [Browser Support](./browser-support.md) — the browser matrix in detail
- [Troubleshooting](./troubleshooting.md) — no colour, no output, wrong caller info
