# Changelog

All notable changes to this project will be documented in this file.

## [2.1.0] - 2026-09-27

### Added
- `docs/` — a 17-document handbook (plus its own index) covering installation, quick start, API
  reference, configuration, architecture, project structure, extending, testing, runtime support,
  browser support, performance optimization, security, best practices, troubleshooting, FAQ,
  migration, and contributing
- `examples/` — 18 task-focused examples plus `examples/run-examples.mjs`, runnable with
  `pnpm examples` against the built output
- Unit test suite (`tests/index.test.ts`) with 42 specs and enforced 90% coverage thresholds for
  statements, branches, functions and lines (currently ~99% statements / ~94% branches)
- ESLint flat config (`eslint.config.js`) with `typescript-eslint`, `globals` and Prettier
  integration
- Prettier configuration (`.prettierrc.json`, `.prettierignore`) and `.editorconfig`
- GitHub Actions: `ci.yml` (format, lint, typecheck, doc link check, coverage on Node 22 and 24,
  build, examples smoke test, tarball inspection) and `release.yml` (tag verification, quality
  gate, provenance publish, GitHub release with generated notes). Neither workflow uploads
  build/test artifacts, so no Actions storage is consumed.
- `GITHUB-ACTIONS.md` — root-level handover document describing the main-only Actions policy and
  every recipe for changing it (other branches, pull requests, release branches, tag patterns,
  environments, and troubleshooting)
- `package.json` scripts: `typecheck`, `lint`, `lint:fix`, `format`, `format:check`, `test`,
  `test:watch`, `test:coverage`, `examples`, `verify`, `prepublishOnly`
- Documentation and example indexes linked from the README table of contents

### Changed
- GitHub Actions now runs for the `main` branch only. The `push` trigger no longer matches the
  legacy `v-*` branches, the `pull_request` trigger was removed, and a `policy` job rejects manual
  dispatches that do not target `main`; every other CI job now declares `needs: [policy]`.
- Releases are accepted only for tags whose commit is an ancestor of `origin/main`. GitHub cannot
  filter tag events by source branch, so `release.yml` checks ancestry with
  `git merge-base --is-ancestor` before it installs, builds or publishes.

### Fixed
- `configureLogger({ colors })` is now honoured by `success`, `error`, `warn`, `info`, `debug` and
  `trace`. Previously every named export substituted the built-in default colour before the core
  logger could read the configured colour, so per-level colour overrides never applied. The
  documented precedence `explicit argument → configured colour → built-in default` now holds for
  every level.
- `styledLog(msg)` no longer throws when the options object is omitted; it now defaults to `{}` and
  falls back to the configured/default `info` colour.
- `customLog` now normalises messages through the same `sanitiseMessage` helper as the rest of the
  API, so `null` renders as `null`, `undefined` as `undefined`, and console format specifiers are
  escaped consistently.
- `showCallerInfo` now skips the library's own frames (the helper, the core `log()` call and the
  public wrapper) instead of reading a fixed stack index. Before the fix it pointed at
  `src/index.ts`/`dist/index.js` rather than the caller's file; now it reports the first frame
  outside the library, which is the real call site.
- `copy-extra-files.js` no longer imports the undeclared `fs-extra` package. It uses `node:fs`
  (`copyFileSync`/`cpSync`), so `pnpm build` works from a clean install with no extra dependency.

## [2.0.0] - 2026-07-28

### Added
- `Log.success(msg, clr)` - Log success messages with customizable color (default: green)
- `Log.error(msg, clr)` - Log error messages with customizable color (default: red)
- `Log.info(msg, clr)` - Log info messages with customizable color (default: blue)
- Customizable color parameter for all log methods

### Changed
- Migrated from functional `colorfulLog` to class-based `Log` API
- Improved log message formatting with bold font-weight

### Package
- Updated TypeScript to ^6.0.3
- Updated tsup to ^8.5.1
- Added `dev` and `prepare` scripts
- Added `engines` field requiring Node.js >=18.0.0
- Added `publishConfig` for public npm access
- Enhanced description with API details
- Expanded keywords for better npm discoverability (log, colour, colorize, colorful, debugging, console.log, output, terminal-log, pretty-print, stylish, styled-logs, console-colors, node, javascript, typescript)
- Added `contributors` field

## [1.0.0] - 2024-01-15

### Added
- Initial release with `Log` class API for colorful console logging
- Three log levels: success (green), error (red), and info (blue)
- ESM module support for modern JavaScript environments
- TypeScript declarations for type safety
- tsup bundler configuration for optimized builds

### Features
- Bold font-weight styling for all log messages
- Zero external runtime dependencies
- Compatible with Angular 8+, React 16.8+, and Node.js 14+

### Package
- Initial TypeScript configuration with ES2020 target
- Source files in `src/` directory
- Distribution output to `dist/` directory
