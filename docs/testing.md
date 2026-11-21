# Testing

The project ships with a Vitest suite that covers every export, guard and sanitisation path.

```bash
pnpm test           # single run
pnpm test:watch     # watch mode
pnpm test:coverage  # run with the 90% thresholds enforced
```

## What the suite covers

| Area              | Examples                                                                                                                |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Level routing     | `success`/`info` → `console.log`, `error` → `console.error`, `warn` → `console.warn`, `debug`/`trace` → `console.debug` |
| Colour resolution | explicit colour wins, configured colour next, built-in default last                                                     |
| Guards            | master `enabled` switch, per-level flags                                                                                |
| Message handling  | multiple arguments, `null`/`undefined`, numbers, arrays, format-specifier escaping                                      |
| Prefix block      | `prefix`, ISO timestamps, caller info, and the combination of all three                                                 |
| Caller info       | modern stack frames, bare `at file:line:col` frames, unparsable frames, missing stacks, throwing `Error`                |
| Styling           | `styledLog` with and without options, `customLog` sanitisation                                                          |
| Class API         | every static method, plus configuration helpers                                                                         |

## Coverage policy

`vitest.config.ts` enforces the thresholds for you:

```ts
coverage: {
  provider: 'v8',
  include: ['src/**/*.ts'],
  thresholds: { statements: 90, branches: 90, functions: 90, lines: 90 },
}
```

A run below 90% fails with a non-zero exit code, which fails CI. The current suite sits at
approximately 99% statements, 94% branches, 100% functions and 100% lines.

## Testing code that logs

Mock the console, never the library:

```ts
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { resetLoggerConfig, success } from 'rm-colorful-console-logger';

beforeEach(() => {
  vi.spyOn(console, 'log').mockImplementation(() => undefined);
});

afterEach(() => {
  vi.restoreAllMocks();
  resetLoggerConfig();
});

it('logs a confirmation', () => {
  success('saved');

  expect(console.log).toHaveBeenCalledWith('%csaved', 'font-weight: bold; color: green');
});
```

Two habits keep such tests stable:

- Assert on the format string and the style separately, as above.
- Always call `resetLoggerConfig()` after each test so configuration cannot leak between specs.

## Silencing logs in application tests

```ts
import { afterAll, beforeAll } from 'vitest';
import { configureLogger, resetLoggerConfig } from 'rm-colorful-console-logger';

beforeAll(() => configureLogger({ enabled: false }));
afterAll(() => resetLoggerConfig());
```

## Testing the caller-info output

`getCallerInfo()` reads `new Error().stack`, so the test suite swaps the global `Error` for a fake
whose `stack` it controls:

```ts
class FakeError {
  stack =
    'Error\n    at a (src/index.ts:1:1)\n    at b (src/index.ts:2:2)\n    at run (app.ts:7:3)';
}
vi.stubGlobal('Error', FakeError);
configureLogger({ showCallerInfo: true });
```

That keeps assertions deterministic across Node versions and test runners.

## Mutation testing (optional)

The suite is small enough that mutation testing is cheap. If you add Stryker, start with:

```bash
npx stryker run --mutate "src/index.ts"
```

Focus on the sanitisation helpers and the colour-resolution chain; those are the places where a
mutation is most likely to slip through behavioural tests.

## Next steps

- [Contributing](./contributing.md) — how to run the full quality gate locally
- [Security](./security.md) — why the sanitisation paths are tested
