# GitHub Actions — Branch Policy & How To Change It

This document explains **exactly which branches can trigger GitHub Actions** in this repository, where
each rule lives, and what to edit if you ever want a different policy.

---

## Current policy (strict main-only)

| Workflow                                    | Trigger                           | Allowed sources                         | What it does                                                                                                                  |
| ------------------------------------------- | --------------------------------- | --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `CI` (`.github/workflows/ci.yml`)           | `push`                            | **`main` only**                         | Format, lint, typecheck, doc links, unit tests with coverage (Node 22 & 24), build, examples smoke test, `npm pack --dry-run` |
| `CI`                                        | `workflow_dispatch` (manual)      | **`main` only**                         | Same as above; rejected on any other ref                                                                                      |
| `CI`                                        | `pull_request`                    | **not triggered at all**                | PRs do not start any workflow                                                                                                 |
| `Release` (`.github/workflows/release.yml`) | `push` of a tag matching `v*.*.*` | **only tags whose commit is on `main`** | Verifies the tag, runs the full gate, publishes to npm with provenance, creates the GitHub release                            |
| `Release`                                   | `workflow_dispatch` (manual)      | **`main` only**                         | Same pipeline, dry-run by default                                                                                             |

In short:

- Pushing to `feature/*`, `dev`, `v-*`, or any other branch runs **nothing**.
- Opening or updating a pull request runs **nothing**.
- A tag is accepted **only if the tagged commit is an ancestor of `origin/main`**.
- Neither workflow uploads artifacts, so no Actions storage is consumed.

---

## Where each rule lives

```
.github/workflows/ci.yml          ← branch triggers + manual-run guard for CI
.github/workflows/release.yml     ← tag triggers + "tag is on main" verification
GITHUB-ACTIONS.md                 ← this document
```

Every rule is enforced in three layers:

| Layer                                          | Where                                                                                  | What it blocks                                                                                                |
| ---------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| 1. Trigger filter                              | the `on:` block of each workflow                                                       | Pushes to branches other than `main`                                                                          |
| 2. Policy job / guard step                     | `policy` job in `ci.yml`, `Enforce the main-only release policy` step in `release.yml` | Manual runs from other branches, and tags that are not on `main`                                              |
| 3. Repository settings (optional, recommended) | GitHub → Settings → Environments / Rulesets                                            | Anything that slips past layers 1 and 2 (see [Server-side enforcement](#server-side-enforcement-recommended)) |

### Layer 1 — the `on:` block in `ci.yml`

```yaml
on:
  push:
    branches: [main]
  workflow_dispatch:
```

`branches: [main]` means the workflow is only queued for pushes to `main`. Any other branch push is
ignored by GitHub before a runner is ever allocated.

### Layer 2 — the `policy` job in `ci.yml`

```yaml
jobs:
  policy:
    name: Branch policy
    runs-on: ubuntu-latest
    steps:
      - name: Confirm this run is allowed
        run: |
          if [ "$GITHUB_EVENT_NAME" = "workflow_dispatch" ] && [ "$GITHUB_REF" != "refs/heads/main" ]; then
            echo "::error::Manual runs are restricted to refs/heads/main (got $GITHUB_REF)."
            exit 1
          fi
```

Manual runs can be started from any branch in the GitHub UI, so they are checked here. `quality`,
`test` and `build` all declare `needs: [policy]`, which means a failed policy check skips them all —
no install, no build, no tests.

### Layer 2 — the tag check in `release.yml`

GitHub **cannot** filter a tag push by the branch the tag was created on: `on.push.tags` fires for any
matching tag. That is why the workflow verifies ancestry itself, before installing or building:

```yaml
- name: Checkout repository
  uses: actions/checkout@v4
  with:
    fetch-depth: 0 # full history is required for the ancestry check

- name: Enforce the main-only release policy
  run: |
    TAG_SHA="$(git rev-list -n 1 "$GITHUB_REF_NAME")"
    if git merge-base --is-ancestor "$TAG_SHA" origin/main; then
      echo "allowed"
    else
      echo "::error::Tag $GITHUB_REF_NAME is not on main."
      exit 1
    fi
```

A tag created from a feature branch fails here and never reaches npm.

---

## Change recipes

Edit the workflow files listed above and commit to `main`. Each recipe shows the smallest safe change.

### 1. Run CI on every branch

In `ci.yml`, delete the `branches` filter:

```yaml
on:
  push:
  workflow_dispatch:
```

### 2. Run CI on a few specific branches

In `ci.yml`, extend the list:

```yaml
on:
  push:
    branches: [main, develop, 'release/**']
  workflow_dispatch:
```

Notes:

- `'release/**'` matches `release/1.2` and `release/1.2/rc`.
- `*` matches one path segment, `**` matches any number of segments.
- Patterns must be quoted whenever they contain `*`.

### 3. Re-enable pull request checks

Pull request checks are **off**. To turn them on for PRs that target `main`:

```yaml
on:
  push:
    branches: [main]
  pull_request:
    branches: [main] # the base branch — the PR must target main
  workflow_dispatch:
```

For all PRs regardless of base branch, use `pull_request:` with no `branches` key.

Two things to know before enabling this:

1. A PR run executes the workflow from the PR's merge commit, so the code that runs is the
   contributor's, even though the base branch is `main`.
2. Contributor PRs from forks receive a read-only token, which is why no workflow here needs secrets.

### 4. Allow manual runs from any branch

In `ci.yml`, remove the `policy` job and the `needs: [policy]` entries, or relax the guard:

```yaml
# allow any branch
echo "Manual run from $GITHUB_REF_NAME - allowed."
```

### 5. Allow releases (tags) from another branch

Only do this if you deliberately release from a maintenance branch such as `release/2.x`.

In `release.yml`, replace the ancestry check target:

```yaml
if git merge-base --is-ancestor "$TAG_SHA" origin/main || git merge-base --is-ancestor "$TAG_SHA" origin/release/2.x; then
```

Remember to fetch that branch too:

```yaml
git fetch --no-tags origin main:refs/remotes/origin/main release/2.x:refs/remotes/origin/release/2.x
```

To allow tags from **any** branch (not recommended), delete the whole
`Enforce the main-only release policy` step.

### 6. Change which tags trigger a release

In `release.yml`:

```yaml
on:
  push:
    tags:
      - 'v*.*.*' # current: v1.2.3
      # - 'v*.*.*-rc*'  # also match v1.2.3-rc1
      # - 'release-*'   # also match release-2026-10
```

GitHub tag filters are glob patterns, not regular expressions — character classes such as
`[0-9]` are not supported.

### 7. Rename the default branch (for example to `master`)

Two places must be updated, or CI will never run:

```yaml
# ci.yml
on:
  push:
    branches: [master]
```

```bash
# release.yml ancestry check
TAG_SHA="$(git rev-list -n 1 "$GITHUB_REF_NAME")"
if git merge-base --is-ancestor "$TAG_SHA" origin/master; then
```

The guard that restricts manual runs also compares against `refs/heads/main`; update that string to
`refs/heads/master` in both workflows.

### 8. Skip CI for documentation-only changes

```yaml
on:
  push:
    branches: [main]
    paths-ignore:
      - 'docs/**'
      - 'examples/**'
      - '**/*.md'
```

Careful: `paths-ignore` also suppresses runs for commits that mix documentation and code changes if
every changed path matches an ignore pattern. Use `paths` (an allow-list) when you want exact control.

### 9. Change the Node versions under test

In `ci.yml`, edit the matrix:

```yaml
strategy:
  matrix:
    node: [22, 24]
```

The single-version jobs (`quality`, `build`) use `node-version: 22`; change those too if your minimum
supported version moves.

### 10. Add another workflow without breaking the policy

Any new workflow should copy the pattern used here:

```yaml
on:
  push:
    branches: [main]
  workflow_dispatch:

jobs:
  policy:
    runs-on: ubuntu-latest
    steps:
      - name: Confirm this run is allowed
        run: |
          if [ "$GITHUB_EVENT_NAME" = "workflow_dispatch" ] && [ "$GITHUB_REF" != "refs/heads/main" ]; then
            echo "::error::Manual runs are restricted to refs/heads/main."
            exit 1
          fi

  your-job:
    needs: [policy]
```

---

## Server-side enforcement (recommended)

Workflow files can be edited by anyone with write access, so add the matching guard rails in GitHub
settings. These survive workflow edits:

| Setting                      | Where                                                                                        | What to configure                                                                                                                         |
| ---------------------------- | -------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Environment protection       | Settings → **Environments** → new environment `npm-publish` → _Deployment branches and tags_ | **Selected branches and tags → `main` and tags matching `v*`**. Then add `environment: npm-publish` to the `publish` job in `release.yml` |
| Rulesets / branch protection | Settings → **Rules** → _Rulesets_ → New branch ruleset → target `main`                       | Require pull requests, block force pushes, block deletion, and require the CI status checks if you re-enable PR checks                    |
| Tag protection               | Settings → **Rules** → _Rulesets_ → New tag ruleset → target `v*`                            | Restrict who can create or delete release tags                                                                                            |
| Actions permissions          | Settings → **Actions** → _General_                                                           | Limit which actions may run (for example, allow only actions authored by GitHub and pnpm)                                                 |

Adding the environment to `release.yml` is the strongest single change you can make — a publish job
that does not satisfy the environment's branch rule is blocked by GitHub itself, not by the workflow.

```yaml
publish:
  name: Publish to npm
  runs-on: ubuntu-latest
  environment: npm-publish # ← enforced by GitHub, not by this file
```

---

## Verifying the policy

### In the repository

```bash
# Is the tag I want to release on main?
git fetch origin main
git merge-base --is-ancestor "$(git rev-list -n 1 v2.1.0)" origin/main && echo "allowed" || echo "blocked"

# Which workflows exist?
ls .github/workflows
```

### From the command line (GitHub CLI)

```bash
# Trigger CI manually on main
gh workflow run ci.yml --ref main

# Trigger a release dry-run on main
gh workflow run release.yml --ref main -f dry-run=true

# Confirm the last runs and their refs
gh run list --limit 10
```

### Locally, before pushing

```bash
pnpm install
pnpm verify        # format, lint, typecheck, docs links, coverage tests, build
```

---

## Troubleshooting

| Symptom                                                        | Cause                                                             | Fix                                                                              |
| -------------------------------------------------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Workflow did not run after a push                              | The branch is not in the `on.push.branches` list                  | Add the branch (recipe 1–2), or push to `main`                                   |
| Workflow did not run for a pull request                        | PR triggers are disabled by policy                                | Re-enable with recipe 3                                                          |
| Run appears but every job is skipped                           | The `policy` job failed                                           | Check the run log; manual runs must target `main`                                |
| Tag push starts a run that fails immediately                   | The tag's commit is not on `main`                                 | Move the tag onto a `main` commit, or relax the check (recipe 5)                 |
| Release fails with "Tag … does not match package.json version" | `package.json` version and tag name disagree                      | Bump `package.json`, commit, re-tag                                              |
| Nothing runs for a new workflow                                | The workflow file only exists on a non-default branch             | Merge it into `main`; GitHub reads workflow definitions from the ref being built |
| Cancelled runs                                                 | The `concurrency` group cancels in-progress runs for the same ref | Expected: a newer push supersedes an older one                                   |

---

## Design notes

- `concurrency` in `ci.yml` cancels superseded runs on the same ref so a fast push sequence does not
  queue up redundant work.
- `permissions: contents: read` in `ci.yml` keeps the default token read-only; only `release.yml`
  requests `contents: write` and `id-token: write` for the GitHub release and npm provenance.
- No workflow uploads artifacts, so nothing accumulates against the Actions storage quota.
- The publish job uses `NPM_TOKEN` from repository secrets; with environment protection enabled, the
  secret is only readable by runs that satisfy the environment's branch rules.

---

## Related documentation

- [README.md](./README.md) — project overview and the documentation index
- [docs/project-structure.md](./docs/project-structure.md) — where every file lives
- [docs/contributing.md](./docs/contributing.md) — local workflow and the pull-request checklist
- [docs/faq.md](./docs/faq.md) — what runs in CI
