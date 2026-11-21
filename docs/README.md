# rm-colorful-console-logger — Documentation

Welcome to the official documentation for **rm-colorful-console-logger**, a lightweight,
zero-dependency logger that turns plain `console.log` calls into readable, colour-coded output.

This page is the map for everything in `/docs` and `/examples`. If you are brand new, start with
[Installation](./installation.md) and [Quick Start](./quick-start.md), then come back here when you
need a specific topic.

---

## Start here

| Document | What you will learn |
| --- | --- |
| [Installation](./installation.md) | Install with npm, yarn, pnpm, bun or Deno, plus engine requirements |
| [Quick Start](./quick-start.md) | The five-minute tour: import, log, configure |
| [API Reference](./api-reference.md) | Every export, every parameter, every return value |
| [Configuration](./configuration.md) | Global config, level filtering, prefixes, timestamps, colour overrides |

## Core concepts

| Document | What you will learn |
| --- | --- |
| [Architecture](./architecture.md) | How the library is structured internally and why it is tree-shakable |
| [Project Structure](./project-structure.md) | What every file and folder in the repository is for |
| [Extending the Library](./extending.md) | Wrap it, compose it, and add your own scoped loggers |
| [Testing](./testing.md) | How the test suite works and how to test code that logs |

## Runtime & compatibility

| Document | What you will learn |
| --- | --- |
| [Runtime Support](./runtime-support.md) | Node, Deno, Bun, browsers, SSR, workers and edge runtimes |
| [Browser Support](./browser-support.md) | Which browsers render colours, and what the CSS support matrix looks like |
| [Performance Optimization](./performance-optimization.md) | Keep logging cheap in hot paths and keep bundles small |
| [Security](./security.md) | Sanitisation, XSS surfaces, and rules for untrusted input |

## Help & maintenance

| Document | What you will learn |
| --- | --- |
| [Best Practices](./best-practices.md) | Patterns used by production teams |
| [Troubleshooting](./troubleshooting.md) | Fixes for the most common problems, with a symptom to cause table |
| [FAQ](./faq.md) | Short answers to the questions we get most often |
| [Migration Guide](./migration-guide.md) | Move from v1/v2 class-only usage to the modern named exports |
| [Contributing](./contributing.md) | Local setup, coding standards, and the pull-request checklist |
| [GitHub Actions Policy](../GITHUB-ACTIONS.md) | Which branches can run CI and releases, and how to change that |

---

## Runnable examples

Every example lives in [`examples/`](../examples/README.md) as a self-contained markdown file with
copy-paste-ready code. Highlights:

| Example | Focus |
| --- | --- |
| [Basic Usage](../examples/01-basic-usage.md) | Log at every level and understand the defaults |
| [Advanced Usage](../examples/02-advanced-usage.md) | Prefixes, timestamps, caller info, filtering |
| [Filtering Levels](../examples/04-level-filtering.md) | Turn noisy levels off per environment |
| [Failure Handling](../examples/10-failure-handling.md) | Logging errors and stack traces safely |
| [Configuration Lifecycle](../examples/09-configuration-lifecycle.md) | Configure once at boot, reset between tests |
| [Production Guard](../examples/16-production-guard.md) | Keep the console clean in shipped builds |

There is also a runnable script that exercises the whole API:

```bash
pnpm build     # examples import the built output
pnpm examples  # runs examples/run-examples.mjs
```

---

## Quick links

- [Root README](../README.md) — project overview, badges and full feature list
- [CHANGELOG](../CHANGELOG.md) — release history
- [GitHub Issues](https://github.com/malikrajat/rm-colorful-console-logger/issues) — bugs and feature requests
- [GitHub Discussions](https://github.com/malikrajat/rm-colorful-console-logger/discussions) — questions and ideas
- [npm package](https://www.npmjs.com/package/rm-colorful-console-logger) — published builds
