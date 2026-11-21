# Architecture

The library is deliberately small: one source file, one module-level state object, and a handful of
pure helpers. Understanding the flow makes the rest of the documentation obvious.

## Layers

```
┌──────────────────────────────────────────────────────────────┐
│ Public API                                                   │
│   success · error · warn · info · debug · trace              │
│   styledLog · customLog                                      │
│   configureLogger · resetLoggerConfig · getLoggerConfig      │
│   Log (deprecated class wrapper) · default export            │
└───────────────────────────┬──────────────────────────────────┘
                            │ every level delegates to
┌───────────────────────────▼──────────────────────────────────┐
│ Core: log(level, color, messages, options?)                  │
│   guards · colour resolution · prefix assembly · routing     │
└───────────────────────────┬──────────────────────────────────┘
                            │ uses
┌───────────────────────────▼──────────────────────────────────┐
│ Helpers                                                      │
│   buildStyle()      CSS string assembly                       │
│   sanitiseCSS()     strip CSS-breaking characters             │
│   sanitiseMessage() escape console format specifiers          │
│   getCallerInfo()   parse new Error().stack                   │
└───────────────────────────┬──────────────────────────────────┘
                            │ reads
┌───────────────────────────▼──────────────────────────────────┐
│ State: globalConfig (enabled, prefix, levels, colors, …)      │
└──────────────────────────────────────────────────────────────┘
```

## Call flow

1. A public function is called, for example `error('timeout', 'crimson', payload)`.
2. It delegates to the private `log()` with `level = 'error'`, the explicit colour, and the message
   array.
3. `log()` applies the guards (`enabled`, per-level flag, empty message list).
4. The colour is resolved with the precedence documented in [Configuration](./configuration.md).
5. The prefix block is built from `prefix`, `showTimestamp` and `showCallerInfo`.
6. `buildStyle()` produces the CSS string, with every value passed through `sanitiseCSS()`.
7. Messages are normalised with `sanitiseMessage()`, joined with spaces, and prefixed with `%c`.
8. A single `console.*` call is emitted, chosen by the level.

## Why a single styled call?

The browser console only accepts one `%c` placeholder per styled segment. Building one string and one
style keeps rendering predictable in Chrome, Firefox, Safari and Edge, and it keeps the call cheap in
Node, where the style argument is simply discarded.

The trade-off is that objects lose their interactive tree view, because they are stringified before
being passed to the console. That is intentional and documented in
[Best Practices](./best-practices.md).

## Global state

```ts
let globalConfig: LoggerConfig = { ...DEFAULT_CONFIG };
```

There is no per-instance state. This is what makes the module tree-shakable: `sideEffects: false`
plus plain function exports means a bundler can drop everything you do not import. A factory-based
design would require classes and instances to be retained.

`configureLogger()` merges into the existing object instead of replacing it, and `levels`/`colors`
are merged key by key so partial updates compose.

## Safety helpers

| Helper            | Purpose                                                                                          | Notes                                                                            |
| ----------------- | ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| `sanitiseCSS`     | Removes characters that could terminate a declaration (`;`, `:`, `<`, `>`, `{`, `}`)             | Values keep readable letters, so it is a hardening measure, not a full sanitiser |
| `sanitiseMessage` | Escapes `%s`, `%d`, `%i`, `%f`, `%o`, `%O`, `%c` so logged data cannot consume a format argument | Keeps user data inert                                                            |
| `getCallerInfo`   | Parses `new Error().stack` for a `file:line` pair                                                | Wrapped in `try/catch`; returns `null` when unavailable                          |

## Build pipeline

`tsup` produces the distributables from a single entry point:

```ts
// tsup.config.ts
export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  sourcemap: true,
});
```

`copy-extra-files.js` then copies `README.md`, `CHANGELOG.md`, `LICENSE`, `.npmignore`, `.gitignore`
and `assets/` into `dist/` so the published package is self-contained.

## Quality gates

| Gate                    | Tool                                    | Command              |
| ----------------------- | --------------------------------------- | -------------------- |
| Type safety             | `tsc --noEmit`                          | `pnpm typecheck`     |
| Linting                 | ESLint (flat config, typescript-eslint) | `pnpm lint`          |
| Formatting              | Prettier                                | `pnpm format:check`  |
| Tests + coverage (≥90%) | Vitest + v8 coverage                    | `pnpm test:coverage` |
| Bundle build            | tsup                                    | `pnpm build`         |
| All of the above        | npm script                              | `pnpm verify`        |

All six gates run in CI; see [Contributing](./contributing.md).

## Next steps

- [Project Structure](./project-structure.md) — where each file lives
- [Extending the Library](./extending.md) — building on top of the core
