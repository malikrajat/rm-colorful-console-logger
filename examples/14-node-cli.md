# 14 · Node CLI Logging

**Goal:** use the logger in a command-line tool where output is piped, redirected and read by
humans and machines at the same time.

## Know what Node does with `%c`

In Node, `console.log('%cHello', 'color: green')` prints the literal text `%cHello` followed by the
style string. Node has no CSS engine, so colour comes only from the browser console.

That means the library is a good fit for CLIs when you want:

- consistent level routing (`error` → `stderr`, the rest → `stdout`),
- timestamps, prefixes and level silencing,
- the same code producing coloured output when a browser reads the stream.

If you need ANSI colour in a terminal, keep the library for routing and metadata, and add ANSI
escape codes yourself:

```ts
const green = (text: string) => `\u001b[32m${text}\u001b[0m`;

console.log(green('✔ build finished'));
```

## Level routing matters more in a CLI

```ts
import { error, info, success, warn } from 'rm-colorful-console-logger';

success('✔ 42 files formatted'); // stdout
info('→ uploading artifacts'); // stdout
warn('! running with a fallback cache'); // stderr
error('✖ 3 files failed'); // stderr
```

| Stream                                  | Levels                            |
| --------------------------------------- | --------------------------------- |
| `stdout` (console.log)                  | `success`, `info`, styled, custom |
| `stderr` (console.error / console.warn) | `error`, `warn`                   |
| `stdout` (console.debug)                | `debug`, `trace`                  |

Because `debug` and `trace` go to `stdout`, a CI pipe that captures only `stdout` still receives
them. Silence them in the pipeline with a level flag rather than by redirecting streams.

## A quiet-by-default CLI

```ts
// bin/main.ts
import { configureLogger, debug, info } from 'rm-colorful-console-logger';

const verbose = process.argv.includes('--verbose');
const quiet = process.argv.includes('--quiet');

configureLogger({
  prefix: 'cli',
  showTimestamp: verbose,
  levels: {
    debug: verbose,
    trace: verbose,
    info: !quiet,
  },
});

debug('args', undefined, process.argv.slice(2));
info('starting');
```

This gives you three modes — default, `--verbose` and `--quiet` — from one configuration call.

## Progress without flooding

```ts
import { info } from 'rm-colorful-console-logger';

const total = files.length;
let done = 0;

for (const file of files) {
  await process(file);
  done += 1;

  if (done % 25 === 0 || done === total) {
    info('progress', undefined, `${done}/${total}`);
  }
}
```

Log on a fixed interval, plus always at the end. A real progress bar fights with the logger for
the same line; pick one.

## Machine-readable output

Keep human logs on `stderr` and the payload on `stdout` so `tool --json | jq` keeps working:

```ts
import { error, info } from 'rm-colorful-console-logger';

const result = await run();

info('run.complete', undefined, `${result.items} items`); // stderr would be ideal, see below
process.stdout.write(`${JSON.stringify(result)}\n`);
```

The library routes `info` to `console.log` (`stdout`), so for strict JSON tooling either:

1. silence the logger when `--json` is present, or
2. keep the library for `warn`/`error` only, and write the payload with
   `process.stdout.write`.

```ts
const json = process.argv.includes('--json');
configureLogger({ enabled: !json });
```

## Exit codes

```ts
import { error, success } from 'rm-colorful-console-logger';

try {
  await run();
  success('done');
  process.exitCode = 0;
} catch (cause) {
  error('fatal', undefined, cause instanceof Error ? cause.message : cause);
  process.exitCode = 1;
}
```

Set `process.exitCode` and let the process end naturally. Calling `process.exit()` immediately can
truncate buffered writes when output is piped.

## Reading the environment

```ts
configureLogger({
  prefix: process.env.APP_NAME ?? 'cli',
  showTimestamp: process.env.CI !== 'true',
  levels: { debug: process.env.DEBUG === '1' },
});
```

Timestamps are noisy on a local terminal and essential in a CI log; `CI` is already set by most
pipelines.

## Checklist

- [ ] Configure once, at the top of the entry file
- [ ] Route failures through `error` so they land on `stderr`
- [ ] Offer `--verbose` and `--quiet`
- [ ] Aggregate progress instead of printing per item
- [ ] Keep `stdout` clean when a `--json` flag is set
- [ ] Use `process.exitCode`, not `process.exit()`

## Related

- [Failure Handling](./10-failure-handling.md)
- [Performance](./17-performance.md)
- [Runtime Support](../docs/runtime-support.md)
