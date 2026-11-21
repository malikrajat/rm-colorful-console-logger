# 07 · Styled Log

**Goal:** reach beyond colours with backgrounds, font sizes and extra CSS, using one options
object instead of a raw style string.

## Code

```ts
import { styledLog } from 'rm-colorful-console-logger';

// 1. No options — inherits the `info` defaults (bold blue).
styledLog('Deployed');

// 2. Foreground colour only.
styledLog('Deployed', { color: 'white' });

// 3. A badge: background plus a comfortable padding.
styledLog('PASS', { color: 'white', background: 'green', extra: 'padding: 2px 6px' });

// 4. Headline: larger text for a section banner.
styledLog('Release 2.0.0', { color: 'rebeccapurple', fontSize: '18px' });

// 5. Extra values still work — the options object is the second argument.
styledLog('Request finished', { color: 'teal' }, 'GET', '/health', 200);
```

## What you get

`styledLog` always emits through `console.log` with a style string assembled in a fixed order:

```
font-weight: bold; color: <color>; background: <background>; font-size: <fontSize>; <extra>
```

So example 3 produces:

```
console.log('%cPASS', 'font-weight: bold; color: white; background: green; padding: 2px 6px')
```

## The options object

| Option       | Type     | Effect                                                 |
| ------------ | -------- | ------------------------------------------------------ |
| `color`      | `string` | Text colour (CSS value)                                |
| `background` | `string` | Background colour (CSS value)                          |
| `fontSize`   | `string` | Font size, including units — `'14px'`, `'1.2em'`       |
| `extra`      | `string` | Appended verbatim, so it can hold several declarations |

`font-weight: bold` is always applied first and cannot be removed through this API. Use
[`customLog`](./08-custom-css.md) when you need complete control.

## Colour values you can pass

Any CSS colour works: named colours (`'tomato'`), hex (`'#dc2626'`), `rgb()`/`hsl()`, and CSS
variables (`'var(--brand)'`).

```ts
styledLog('brand', { color: 'var(--brand-fg)', background: 'var(--brand-bg)' });
```

## Sanitisation

Both `color` and `background` are sanitised before they reach the console, so a value such as
`'red; background: url(javascript:alert(1))'` cannot inject extra declarations. Keep passing
trusted, developer-authored values — see [Security](../docs/security.md).

## When to use `styledLog` vs a level helper

| Need                                 | Use                                                       |
| ------------------------------------ | --------------------------------------------------------- |
| Normal level logging                 | `success` / `error` / `warn` / `info` / `debug` / `trace` |
| Colour override on one line          | `info('msg', 'teal')`                                     |
| Background, font size or padding     | `styledLog`                                               |
| A complete hand-written style string | `customLog`                                               |

## Gotcha

`styledLog` routes through the `info` level, so `levels: { info: false }` silences it too:

```ts
configureLogger({ levels: { info: false } });
styledLog('never printed');
```

## Related

- [Custom CSS](./08-custom-css.md)
- [Configuration](../docs/configuration.md)
- [API Reference](../docs/api-reference.md)
