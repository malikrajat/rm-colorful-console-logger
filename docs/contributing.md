# Contributing

Thanks for taking the time to contribute. This project is small, so the process is deliberately
short.

## Local setup

```bash
git clone https://github.com/malikrajat/rm-colorful-console-logger.git
cd rm-colorful-console-logger
pnpm install
```

Requirements: Node.js 22.12+ or 24+ and pnpm 10+ (npm, yarn and bun also work if you adjust the
commands). Vitest 5 and ESLint 10 require those versions, so the development toolchain no longer
runs on Node 18 or 20 — the published library itself still supports Node 18+ at runtime.

## Scripts

| Command              | What it does                                                     |
| -------------------- | ---------------------------------------------------------------- |
| `pnpm dev`           | `tsup --watch` rebuilds on change                                |
| `pnpm build`         | Bundles ESM + CJS + types, then copies docs/license into `dist/` |
| `pnpm typecheck`     | `tsc --noEmit` over `src/` and `tests/`                          |
| `pnpm lint`          | ESLint over the repository                                       |
| `pnpm lint:fix`      | ESLint with `--fix`                                              |
| `pnpm format`        | Prettier write                                                   |
| `pnpm format:check`  | Prettier check (used in CI)                                      |
| `pnpm test`          | Vitest single run                                                |
| `pnpm test:watch`    | Vitest in watch mode                                             |
| `pnpm test:coverage` | Vitest with the 90% coverage gate                                |
| `pnpm examples`      | Runs `examples/run-examples.mjs` against `dist/`                 |
| `pnpm verify`        | format:check + lint + typecheck + test:coverage + build          |

Run `pnpm verify` before opening a pull request.

> **Actions policy:** CI and Release run for `main` only — pull requests and other branches do not
> trigger any workflow, so the local `pnpm verify` run above is the check that matters before you
> push. Tags are only released when their commit is on `main`. Every rule, and how to change it, is
> documented in [GITHUB-ACTIONS.md](../GITHUB-ACTIONS.md).

## Coding standards

- **TypeScript only, strict mode.** No `any` in `src/`; prefer `unknown` at boundaries.
- **Prettier owns formatting.** 100 columns, single quotes, trailing commas. Do not hand-align code.
- **ESLint owns correctness.** `prefer-const`, `eqeqeq`, no unused variables.
- **Single file, no cycles.** The library lives in `src/index.ts`; keep it that way unless there is a
  strong reason.
- **No runtime dependencies.** This is a hard rule.
- **No side effects on import.** Never call `console` at module scope.
- **JSDoc on every export.** Keep examples in the docblocks runnable.

## Adding a feature

1. Update `src/index.ts` (types, defaults, implementation, `Log` wrapper).
2. Add tests to `tests/index.test.ts` — happy path, guard paths and edge cases.
3. Keep coverage above 90% for statements, branches, functions and lines.
4. Document the feature in `docs/` and link it from `docs/README.md`.
5. Add a runnable example in `examples/` and link it from `examples/README.md`.
6. Add an entry to `CHANGELOG.md` under an `Unreleased` heading.

## Documentation standards

- One topic per file in `docs/`, one task per file in `examples/`.
- Start with a one-sentence summary, then use tables for reference material.
- Use fenced code blocks with the correct language tag.
- Prefer British/American consistency within a file; the codebase uses “colour” in prose and
  `color` in identifiers.
- Cross-link related documents so navigation always has a next step.

## Tests

```bash
pnpm test:coverage
```

Coverage thresholds live in `vitest.config.ts`. A drop below 90% fails the run. When testing console
output, spy on `console.log`/`error`/`warn`/`debug` and assert the format string and the style
argument separately.

## Commit messages

The repository follows Conventional Commits:

```
feat(core): add fatal level
fix(config): honour configured colours for named levels
docs(readme): add documentation index
test(coverage): cover caller-info fallbacks
chore(ci): add release workflow
```

## Pull request checklist

- [ ] `pnpm verify` passes locally
- [ ] Branch policy respected: PRs target `main` and no other branch is expected to run Actions
- [ ] New behaviour is covered by tests
- [ ] Coverage stays ≥90% on every metric
- [ ] `docs/` and `examples/` are updated and linked from their indexes
- [ ] `CHANGELOG.md` has an entry
- [ ] No new runtime dependencies
- [ ] Public API changes are reflected in the API reference

## Release process (maintainers)

1. Merge all changes into `main`.
2. Bump the version in `package.json` and add the changelog entry.
3. Commit as `chore(release): vX.Y.Z`.
4. Tag and push: `git tag vX.Y.Z && git push origin vX.Y.Z`.
5. The `release.yml` workflow builds, verifies and publishes to npm with provenance.

## Code of conduct

Be respectful, assume good faith, and keep discussions focused on the code. Harassment or
discriminatory behaviour is not tolerated.

## Next steps

- [Architecture](./architecture.md) — understand the internals first
- [Testing](./testing.md) — the coverage strategy
