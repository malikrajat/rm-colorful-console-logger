# Troubleshooting

## Symptom to cause table

| Symptom                                           | Likely cause                                                                   | Fix                                                                                      |
| ------------------------------------------------- | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| Nothing appears in the console                    | `enabled: false`, or the level is disabled, or the devtools filter hides it    | Check `getLoggerConfig()`                                                                |
| `debug`/`trace` are invisible in Chrome           | DevTools hides verbose output by default                                       | Enable the **Verbose** level in the console filter                                       |
| Message appears without colour                    | You are in Node, Deno, a worker, a test runner, or another non-browser console | Colours require a browser devtools console — see [Runtime Support](./runtime-support.md) |
| `%c` shows up literally in the output             | The runtime does not implement the `%c` directive                              | Expected outside browsers; the message text is still correct                             |
| A value is missing from the output                | It was passed as the second argument, which is the **colour**                  | `info('msg', undefined, value)`                                                          |
| Objects render as `[object Object]`               | Values are stringified by design                                               | Pre-format with `JSON.stringify`                                                         |
| `configureLogger({ colors })` seems ignored       | Fixed in 2.1.0 — older builds always substituted the default colour            | Upgrade to 2.1.0 or later                                                                |
| Caller info is missing or shows a chunk name      | `Error.stack` is unavailable, minified, or rewritten by bundling               | Expected in production builds                                                            |
| Every message is logged twice                     | `configureLogger` runs in two modules, or the console method was wrapped twice | Centralise configuration in one module                                                   |
| `Cannot find module 'rm-colorful-console-logger'` | The package is not installed, or types cannot resolve                          | Install it, then use `moduleResolution: node16/nodenext/bundler`                         |
| `require() of ES Module … not supported`          | A CommonJS file is loading the ESM build                                       | Import from ESM, or let the bundler pick the CJS build                                   |
| Tests print a wall of logs                        | Logging is enabled in the test environment                                     | `configureLogger({ enabled: false })` in `beforeAll`                                     |

---

## Nothing appears in the console

`rm-colorful-console-logger` has three independent guards. Check them in order:

```ts
import { getLoggerConfig } from 'rm-colorful-console-logger';

console.table(getLoggerConfig());
```

1. **Master switch** — `enabled` must be `true`.
2. **Level switch** — `levels.debug` must not be `false` for the level you are calling.
3. **Runtime filter** — Chrome DevTools hides `debug`/`trace` unless Verbose is enabled, and some
   terminal dashboards drop `stdout` but keep `stderr`.

```ts
import { configureLogger, resetLoggerConfig } from 'rm-colorful-console-logger';

resetLoggerConfig(); // back to defaults: everything on
configureLogger({ levels: { debug: true } }); // re-enable explicitly
```

## The message prints but has no colour

Colour comes from the `%c` console directive, which only browser devtools render. In Node, `%c` and
the style argument are consumed and discarded, so the text is printed unstyled. This is expected
behaviour, not a bug.

Quick check:

```bash
node -e "console.log('%c' + 'styled?', 'color: red')"
# → styled?
```

If you need colour in a terminal, wrap the console methods with an ANSI colour library. See
[Extending the Library](./extending.md#adding-transports).

## Caller info is missing or wrong

`showCallerInfo` parses `new Error().stack` and returns the first frame that does not belong to the
library bundle, so the internal `log()` call and the public wrapper are skipped automatically. Things
that still break it:

- **Minification/bundling** — frames become `chunk-abc123.js:1:4821`.
- **CSP or worker environments** — the stack may be empty.
- **Source maps** — Node and browsers do not rewrite stacks automatically; tools like
  `source-map-support` do.
- **Wrapper functions** — extra frames shift the index, so you may see your wrapper instead of the
  call site.

```ts
configureLogger({ showCallerInfo: !import.meta.env.PROD });
```

Keep it on during development and off in production builds.

## The second argument disappears

It was interpreted as the colour:

```ts
info('user', userId); // userId → CSS colour, message loses it
info('user', undefined, userId); // correct
info('user', 'lime', userId); // correct, with an explicit colour
```

## Configuration seems to leak between tests

The configuration is module-level state, which is exactly what makes the library tree-shakable. Reset
it between specs:

```ts
import { afterEach } from 'vitest';
import { resetLoggerConfig } from 'rm-colorful-console-logger';

afterEach(() => resetLoggerConfig());
```

## TypeScript cannot find the types

Older `moduleResolution` settings cannot see the `exports` map. Use a modern mode:

```json
{
  "compilerOptions": {
    "moduleResolution": "bundler",
    "module": "ESNext",
    "target": "ES2020"
  }
}
```

Then confirm the import resolves:

```ts
import type { LogLevel } from 'rm-colorful-console-logger';
```

## Build or install problems in this repository

```bash
node --version          # must be >= 18
pnpm install            # installs dev tooling: tsup, vitest, eslint, prettier
pnpm verify             # format:check + lint + typecheck + tests + build
```

If `pnpm` itself hangs on a locked-down network, allow registry access or run the equivalent scripts
with `npx`.

## Still stuck?

- Reproduce it in the [StackBlitz playground](https://stackblitz.com/edit/vitejs-vite-uufslecf).
- Search [existing issues](https://github.com/malikrajat/rm-colorful-console-logger/issues).
- Open a [new issue](https://github.com/malikrajat/rm-colorful-console-logger/issues/new) with the
  runtime, version, and the exact call site.

## Next steps

- [FAQ](./faq.md) — quick answers
- [Runtime Support](./runtime-support.md) — the colour matrix per runtime
