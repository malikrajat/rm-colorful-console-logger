# 13 · TypeScript Usage

**Goal:** use the exported types to make log calls safe at the edges of your system.

## Exported types

```ts
import type { LogColor, LogLevel, LogStyleOptions, LoggerConfig } from 'rm-colorful-console-logger';
```

| Type              | Shape                                                                         | Use it for                    |
| ----------------- | ----------------------------------------------------------------------------- | ----------------------------- |
| `LogLevel`        | `'success' \| 'error' \| 'warn' \| 'info' \| 'debug' \| 'trace'`              | Loop keys, level flags        |
| `LogColor`        | The named palette plus any `string`                                           | Documenting the known colours |
| `LogStyleOptions` | `{ color?, background?, fontSize?, extra? }`                                  | `styledLog` options           |
| `LoggerConfig`    | `enabled`, `showTimestamp`, `showCallerInfo`, `prefix?`, `levels?`, `colors?` | `configureLogger` payloads    |

`LogColor` ends with `(string & {})`, so it autocompletes the named palette while still accepting
`'#dc2626'`. No cast is needed:

```ts
const brand: LogColor = '#0ea5e9';
success('ready', brand);
```

## Typed configuration objects

`configureLogger` takes a `Partial<LoggerConfig>`, so a reusable config object is checked:

```ts
import { configureLogger, type LoggerConfig } from 'rm-colorful-console-logger';

const development: Partial<LoggerConfig> = {
  enabled: true,
  prefix: 'app',
  showTimestamp: true,
  showCallerInfo: true,
  levels: { debug: true, trace: true },
  colors: { info: 'teal' },
};

const production: Partial<LoggerConfig> = {
  enabled: true,
  prefix: 'app',
  showTimestamp: true,
  levels: { debug: false, trace: false },
};

configureLogger(process.env.NODE_ENV === 'production' ? production : development);
```

A typo such as `showTimestamps` is a compile error rather than a silently ignored option.

## Iterating levels safely

```ts
import { configureLogger, type LogLevel } from 'rm-colorful-console-logger';

const LEVELS: readonly LogLevel[] = ['success', 'error', 'warn', 'info', 'debug', 'trace'];

function silence(list: readonly LogLevel[]) {
  configureLogger({ levels: Object.fromEntries(list.map((level) => [level, false])) });
}

silence(['debug', 'trace']);
console.log(LEVELS.length);
```

## Building a typed façade

The public helpers accept `unknown`, which is right for a logger but loose inside a domain layer.
Wrap them once and keep the rest of the app strictly typed:

```ts
import { debug, error, info, success, warn } from 'rm-colorful-console-logger';

export type LogContext = Record<string, string | number | boolean | undefined>;

function suffix(context?: LogContext): unknown[] {
  if (!context) return [];
  return [
    Object.entries(context)
      .map(([key, value]) => `${key}=${value}`)
      .join(' '),
  ];
}

export const log = {
  success: (event: string, context?: LogContext) => success(event, undefined, ...suffix(context)),
  info: (event: string, context?: LogContext) => info(event, undefined, ...suffix(context)),
  warn: (event: string, context?: LogContext) => warn(event, undefined, ...suffix(context)),
  error: (event: string, context?: LogContext) => error(event, undefined, ...suffix(context)),
  debug: (event: string, context?: LogContext) => debug(event, undefined, ...suffix(context)),
};

log.info('cart.validated', { cartId: 'c_9f2', items: 3 });
```

## Typing a message boundary

```ts
type Loggable = string | number | boolean | null | undefined | Error;

export function toMessage(value: Loggable): string {
  if (value instanceof Error) return `${value.name}: ${value.message}`;
  return String(value);
}
```

This is the pattern the library uses internally: accept `unknown` at the boundary, convert before
use.

## Narrowing caught values

```ts
try {
  await run();
} catch (cause: unknown) {
  error('run.failed', undefined, cause instanceof Error ? cause.message : String(cause));
}
```

With `strict` mode, `catch` variables are `unknown`. Never `catch (e: any)` — narrow instead.

## Checking the configuration type

```ts
import { getLoggerConfig } from 'rm-colorful-console-logger';

const config = getLoggerConfig(); // Readonly<LoggerConfig>
const level = config.levels?.debug; // boolean | undefined
```

`getLoggerConfig` returns a `Readonly<LoggerConfig>`, so reassigning a field is a compile error.
Use `configureLogger` to change anything.

## `tsconfig` settings that pair well

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true
  }
}
```

The library is written against strict mode and ships its own declarations, so nothing else is
required.

## Related

- [API Reference](../docs/api-reference.md)
- [Extending the Library](../docs/extending.md)
- [Framework Integration](./12-framework-integration.md)
