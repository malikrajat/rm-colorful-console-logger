# Project Structure

```
rm-colorful-console-logger/
├── src/
│   └── index.ts                 # Entire library: types, core, public API, class wrapper
├── tests/
│   └── index.test.ts            # Vitest unit suite (42 specs, ≥90% coverage thresholds)
├── docs/                        # Long-form documentation (this folder)
│   ├── README.md                # Documentation index
│   ├── api-reference.md
│   ├── architecture.md
│   ├── best-practices.md
│   ├── browser-support.md
│   ├── configuration.md
│   ├── contributing.md
│   ├── extending.md
│   ├── faq.md
│   ├── installation.md
│   ├── migration-guide.md
│   ├── performance-optimization.md
│   ├── project-structure.md
│   ├── quick-start.md
│   ├── runtime-support.md
│   ├── security.md
│   ├── testing.md
│   └── troubleshooting.md
├── examples/                    # Task-focused examples, one markdown file each
│   ├── README.md                # Example index
│   ├── 01-basic-usage.md … 18-*.md
│   └── run-examples.mjs         # Executable demo of the whole API (`pnpm examples`)
├── .github/
│   └── workflows/
│       ├── ci.yml               # Format, lint, typecheck, coverage, build (no artifact uploads)
│       └── release.yml          # Publish to npm on a version tag (no binary attachments)
├── assets/
│   └── demo.jpg                 # README screenshot
├── dist/                        # Build output (generated, git-ignored)
├── coverage/                    # Coverage reports (generated, git-ignored)
├── eslint.config.js             # ESLint flat config (typescript-eslint + prettier)
├── vitest.config.ts             # Test + coverage configuration and thresholds
├── scripts/
│   └── check-docs-links.mjs     # Verifies every relative markdown link (`pnpm docs:check`)
├── .prettierrc.json             # Prettier options
├── .prettierignore              # Files Prettier must not touch
├── .editorconfig                # Shared editor whitespace rules
├── tsup.config.ts               # Bundler entry, formats, d.ts, sourcemaps
├── tsconfig.json                # Strict TypeScript configuration
├── copy-extra-files.js          # Copies README/LICENSE/etc. into dist/ at build time
├── package.json                 # Metadata, scripts, engines, publish config
├── pnpm-lock.yaml               # Dependency lockfile
├── pnpm-workspace.yaml          # Workspace/store settings
├── README.md                    # Landing page with the documentation index
├── GITHUB-ACTIONS.md            # Actions branch policy and how to change it
├── CHANGELOG.md                 # Release history
└── LICENSE                      # MIT
```

## Key files explained

| File                           | Why it matters                                                                             |
| ------------------------------ | ------------------------------------------------------------------------------------------ |
| `src/index.ts`                 | The library is intentionally a single module: one import graph, no barrel files, no cycles |
| `tests/index.test.ts`          | Table-driven suite covering every export, guard, branch and sanitisation path              |
| `tsup.config.ts`               | Emits ESM + CJS + type definitions + source maps in one pass                               |
| `copy-extra-files.js`          | Keeps documentation and license files inside the published tarball                         |
| `vitest.config.ts`             | Enforces the 90% statement/branch/function/line thresholds                                 |
| `eslint.config.js`             | Flat config; Prettier integration is applied last so formatting rules never fight          |
| `.prettierignore`              | Excludes hand-crafted markup (`README.md`, badges, assets) from reformatting               |
| `GITHUB-ACTIONS.md`            | Documents the main-only Actions policy and every recipe for changing it                    |
| `scripts/check-docs-links.mjs` | Fails the run when a relative documentation link points at a missing file                  |

## Published package contents

Only what `package.json → files` allows is published:

```json
"files": ["dist/**/*", "README.md"]
```

The `dist/` folder itself carries the changelog, license, assets and ignore files copied by the build
step, which is why the tarball is small but still complete. `docs/` and `examples/` intentionally
stay in the repository so the npm payload remains lean.

## Where to add things

| You want to…                      | Put it in…                                                                            |
| --------------------------------- | ------------------------------------------------------------------------------------- |
| Add a new log level               | `src/index.ts` (`LogLevel`, `DEFAULT_COLORS`, a new exported function, `Log`) + tests |
| Document a new behaviour          | `docs/` and link it from `docs/README.md`                                             |
| Show a usage pattern              | `examples/` and link it from `examples/README.md`                                     |
| Change release automation         | `.github/workflows/release.yml` (and read `GITHUB-ACTIONS.md` first)                  |
| Change which branches run Actions | `.github/workflows/ci.yml` `on:` block — full recipes in `GITHUB-ACTIONS.md`          |
| Change quality gates              | `package.json` scripts plus `vitest.config.ts` / `eslint.config.js`                   |

## Next steps

- [Architecture](./architecture.md) — the internal design
- [Contributing](./contributing.md) — the workflow for changes
- [GITHUB-ACTIONS.md](../GITHUB-ACTIONS.md) — branch policy for CI and releases
