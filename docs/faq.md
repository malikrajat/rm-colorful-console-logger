# FAQ

## General

**What is rm-colorful-console-logger?**
A zero-dependency logger that gives `console.log` semantic levels, colour coding, optional prefixes,
timestamps and caller info, with a single small API.

**How is it different from `console.log`?**
Consistent levels and routing (`error` → `console.error`, `warn` → `console.warn`), colour coding,
optional metadata, format-specifier hardening, and one place to switch all logging off.

**Do I need to install anything else?**
No. There are no runtime dependencies and no peer dependencies.

**Which version should I install?**
The latest, `2.1.0` or newer. It restores the documented colour precedence
(`explicit → configured → default`) and makes `styledLog` tolerate a missing options object.

## Usage

**Why is my second argument missing from the output?**
The second positional argument is the colour. Use
`info('message', undefined, value)` or `info('message', 'lime', value)`.

**Which colours are supported?**
Any valid CSS colour for browser consoles: `'green'`, `'#16a34a'`, `'rgb(22 163 74)'`,
`'hsl(142 71% 45%)'`. Named defaults exist per level.

**Can I log objects with full structure?**
Values are stringified, so objects print as `[object Object]`. Pre-format with
`JSON.stringify(value, null, 2)`.

**Can I use several loggers with different prefixes?**
There is one global prefix. Compose a scoped helper instead — see
[Extending the Library](./extending.md#scoped-loggers).

**Is it safe in SSR, workers and edge runtimes?**
Yes. Importing has no side effects and nothing touches `console` until a log function is called.

## Behaviour

**Why do my logs have no colour in Node?**
Node's `util.format` consumes `%c` and the style argument. Colours are a browser devtools feature.
See [Runtime Support](./runtime-support.md).

**Why can't I see `debug` or `trace` in Chrome?**
Chrome hides verbose output by default. Enable the **Verbose** filter in the DevTools console.

**Does `configureLogger` replace or merge?**
It merges. `levels` and `colors` are merged key by key, everything else is overwritten.

**How do I turn logging off completely?**
`configureLogger({ enabled: false })`. Every call returns before doing any work.

**How do I restore defaults?**
`resetLoggerConfig()`.

**Does the library deduplicate repeated lines?**
No. Use your devtools settings, a wrapper, or rate limiting if you need that.

**Can logging throw?**
Logging itself does not throw. `showCallerInfo` is wrapped in `try/catch`, and sanitisation operates on
strings. Note that a `getter` on an object you log is only invoked by the runtime's own string
conversion, exactly as it would be with plain `console.log`.

## Compatibility

**Is it tree-shakable?**
Yes. `sideEffects: false`, plain named function exports, and no class state needed for the core
features.

**Does it support CommonJS?**
Yes — the build ships ESM and CJS plus type definitions.

**Which browsers are supported?**
Chrome/Edge 80+, Firefox 75+, Safari 13+, Opera 67+, Samsung Internet 12+. Internet Explorer is not
supported. Full details in [Browser Support](./browser-support.md).

**Does it work with React, Vue, Angular, Svelte, Next.js and Nuxt?**
Yes. It is framework-agnostic; there is no framework-specific integration to install.

## Development

**How are tests run?**
`pnpm test`, `pnpm test:watch`, or `pnpm test:coverage` (which enforces the 90% thresholds).

**How is the bundle built?**
`pnpm build` runs `tsup` (ESM + CJS + types + sourcemaps) and then `copy-extra-files.js`.

**What runs in CI?**
Format check, lint, typecheck, a documentation link check, coverage tests (Node 22 and 24) and a
build with an examples smoke test. It runs for `main` only — pull requests and other branches trigger
nothing — and nothing is uploaded as a workflow artifact. Releases are restricted to tags whose commit
is on `main`. See [.github/workflows/ci.yml](../.github/workflows/ci.yml) and
[GITHUB-ACTIONS.md](../GITHUB-ACTIONS.md).

**How do I contribute?**
Read [Contributing](./contributing.md).

## Next steps

- [Troubleshooting](./troubleshooting.md) — when something goes wrong
- [Examples](../examples/README.md) — copy-paste-ready snippets
