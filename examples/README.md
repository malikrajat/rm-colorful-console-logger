# Examples

Every example is a small, self-contained file that focuses on one task. Copy the snippet you need —
there is no framework setup and nothing to install beyond the library itself.

```bash
pnpm add rm-colorful-console-logger
```

## Index

| # | Example | What it shows |
| --- | --- | --- |
| 01 | [Basic Usage](./01-basic-usage.md) | All six levels and their defaults |
| 02 | [Advanced Usage](./02-advanced-usage.md) | Prefix, timestamp, caller info and filtering together |
| 03 | [Custom Colors](./03-custom-colors.md) | Per-call and per-level colours |
| 04 | [Level Filtering](./04-level-filtering.md) | Silencing noisy levels per environment |
| 05 | [Timestamps and Prefix](./05-timestamps-and-prefix.md) | Metadata that makes logs searchable |
| 06 | [Caller Info](./06-caller-info.md) | `(file:line)` capture and its limits |
| 07 | [Styled Log](./07-styled-log.md) | Backgrounds, font sizes and extra CSS |
| 08 | [Custom CSS](./08-custom-css.md) | Raw CSS with `customLog` |
| 09 | [Configuration Lifecycle](./09-configuration-lifecycle.md) | Boot-time configuration and test resets |
| 10 | [Failure Handling](./10-failure-handling.md) | Logging errors, causes and retries |
| 11 | [Sync and Async Logging](./11-sync-and-async.md) | Ordering, batching and log-and-throw patterns |
| 12 | [Framework Integration](./12-framework-integration.md) | React, Vue, Angular, Svelte, Node |
| 13 | [TypeScript Usage](./13-typescript-usage.md) | Types, generics and a typed logger façade |
| 14 | [Node CLI Logging](./14-node-cli.md) | CLI tools, stdout/stderr and progress output |
| 15 | [Testing Your Logs](./15-testing-your-logs.md) | Asserting on console output in unit tests |
| 16 | [Production Guard](./16-production-guard.md) | Silent production builds, visible errors |
| 17 | [Performance](./17-performance.md) | Cheap logging in hot paths |
| 18 | [Migration from console.log](./18-migration-from-console-log.md) | Replacing raw console calls step by step |

## Runnable demo

`run-examples.mjs` exercises the whole API against the built output:

```bash
pnpm build      # examples import dist/index.js
pnpm examples
```

The output is unstyled in a terminal (Node drops `%c`) and colourful when the script runs in a
browser-like runtime. See [Runtime Support](../docs/runtime-support.md).

## Conventions used in these examples

- Named exports are preferred over the `Log` class.
- The second positional argument is **always** the colour:
  `info('message', undefined, value)`.
- Configuration happens once per process, usually in `logger.ts`.

## Related documentation

- [Quick Start](../docs/quick-start.md)
- [API Reference](../docs/api-reference.md)
- [Best Practices](../docs/best-practices.md)
- [Troubleshooting](../docs/troubleshooting.md)
