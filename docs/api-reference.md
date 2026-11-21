# API Reference

All functionality is available as named exports. The `Log` class is a thin, deprecated wrapper around
the same functions and is kept for backward compatibility.

```ts
import {
  success,
  error,
  warn,
  info,
  debug,
  trace,
  styledLog,
  customLog,
  configureLogger,
  resetLoggerConfig,
  getLoggerConfig,
  Log, // deprecated class wrapper (also the default export)
  type LogColor,
  type LogLevel,
  type LogStyleOptions,
  type LoggerConfig,
} from 'rm-colorful-console-logger';
```

---

## Logging functions

### `success(msg, color?, ...rest)`

Logs through `console.log` at the `success` level (default colour `green`).

| Parameter | Type        | Default | Description                        |
| --------- | ----------- | ------- | ---------------------------------- |
| `msg`     | `unknown`   | —       | Primary value to log. Required.    |
| `color`   | `string`    | `green` | CSS colour override for this call. |
| `...rest` | `unknown[]` | —       | Extra values, joined with spaces.  |

### `error(msg, color?, ...rest)`

Same contract as `success()`, but routes to `console.error` and defaults to `red`.

### `warn(msg, color?, ...rest)`

Routes to `console.warn`, default colour `orange`.

### `info(msg, color?, ...rest)`

Routes to `console.log`, default colour `blue`.

### `debug(msg, color?, ...rest)`

Routes to `console.debug`, default colour `gray`.

### `trace(msg, color?, ...rest)`

Routes to `console.debug`, default colour `darkgray`.

### `styledLog(msg, options?, ...rest)`

Logs at the `info` level with full CSS control.

| Option       | Type     | Description                                                               |
| ------------ | -------- | ------------------------------------------------------------------------- |
| `color`      | `string` | Text colour. Falls back to the configured or default colour when omitted. |
| `background` | `string` | Background colour.                                                        |
| `fontSize`   | `string` | Any CSS font-size value, for example `'14px'`.                            |
| `extra`      | `string` | Raw CSS appended verbatim — do **not** pass user input.                   |

```ts
styledLog('Deploy complete', { color: 'white', background: '#0f766e', fontSize: '15px' });
```

### `customLog(msg, rawCss, ...rest)`

Logs through `console.log` with a hand-written CSS string. Characters that could break out of the CSS
context (`<`, `>`, `{`, `}`) are stripped.

```ts
customLog('Danger', 'color: #fff; background: #b91c1c; padding: 2px 6px;');
```

---

## Configuration functions

### `configureLogger(config)`

Merges a partial configuration into the global state. `levels` and `colors` are merged key by key, so
you can configure one level at a time without wiping the rest.

| Field            | Type                                 | Default     | Description                                       |
| ---------------- | ------------------------------------ | ----------- | ------------------------------------------------- |
| `enabled`        | `boolean`                            | `true`      | Master switch. `false` silences every call.       |
| `showTimestamp`  | `boolean`                            | `false`     | Prefix each message with an ISO-8601 timestamp.   |
| `showCallerInfo` | `boolean`                            | `false`     | Prefix `(file:line)` derived from the call stack. |
| `prefix`         | `string`                             | `undefined` | Static label rendered as `[prefix]`.              |
| `levels`         | `Partial<Record<LogLevel, boolean>>` | `{}`        | Set a level to `false` to silence it.             |
| `colors`         | `Partial<Record<LogLevel, string>>`  | `{}`        | Per-level colour overrides.                       |

### `resetLoggerConfig()`

Restores factory defaults. Ideal in the `afterEach()` block of a test suite.

### `getLoggerConfig()`

Returns a copy of the current configuration (`Readonly<LoggerConfig>`). Mutating the returned object
does not affect the logger.

---

## Class API (deprecated)

```ts
import { Log } from 'rm-colorful-console-logger';

Log.success('Saved');
Log.configure({ prefix: 'app' });
Log.getConfig();
Log.resetConfig();
```

Every static method mirrors a named export. The class exists so v1/v2 code keeps working; new code
should use the named exports for better tree-shaking. See [Migration Guide](./migration-guide.md).

---

## Types

### `LogLevel`

`'success' | 'error' | 'warn' | 'info' | 'debug' | 'trace'`

### `LogColor`

A union of common colour names (`'red'`, `'green'`, `'orange'`, …) intersected with `string`, so any
valid CSS colour, including `#rrggbb`, `rgb()` and `hsl()`, is accepted while editors still
autocomplete the common names.

### `LogStyleOptions`

`{ color?: string; background?: string; fontSize?: string; extra?: string }`

### `LoggerConfig`

The full shape accepted by `configureLogger`.

---

## Behaviour guarantees

- **Single styled call:** every log emits exactly one `console.*` call of the form
  `console.x('%c' + message, css)`.
- **Value stringification:** values are converted with `String()`, so objects render as
  `[object Object]`. Pretty-printing objects is out of scope — see
  [Best Practices](./best-practices.md).
- **Format-specifier safety:** `%s`, `%d`, `%i`, `%f`, `%o`, `%O` and `%c` inside messages are
  escaped so user input cannot hijack formatting.
- **No side effects on import:** importing the module never writes to the console.

## Next steps

- [Configuration](./configuration.md) — deeper configuration recipes
- [Examples](../examples/README.md) — runnable usage for each function
