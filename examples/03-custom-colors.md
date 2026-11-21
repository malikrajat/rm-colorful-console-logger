# 03 · Custom Colors

**Goal:** control colour per call, per level, and understand the precedence rules.

## Per-call colour

```ts
import { success, error, info } from 'rm-colorful-console-logger';

success('Saved', 'lime');
error('Failed', '#dc2626');
info('Deployed', 'rgb(13 148 136)');
```

Any valid CSS colour works in browser consoles: names, `#rrggbb`, `rgb()`, `hsl()`.

## Per-level colour

```ts
import { configureLogger } from 'rm-colorful-console-logger';

configureLogger({
  colors: {
    success: 'lime',
    error: 'crimson',
    warn: 'gold',
    info: 'teal',
    debug: 'silver',
    trace: 'gray',
  },
});
```

## Precedence

```
explicit argument  →  configured colour  →  built-in default
```

```ts
configureLogger({ colors: { success: 'lime' } });

success('a'); // lime      (configured)
success('b', 'navy'); // navy      (explicit wins)
```

## Changing colours at runtime

Configuration is global and read at call time, so this works immediately:

```ts
function useDarkTerminalTheme() {
  configureLogger({ colors: { success: 'gold', info: 'skyblue' } });
}
```

## Gotcha

Colour values are sanitised before they reach the console: `;`, `:`, `<`, `>` and `{`/`}` are
stripped. Passing user input as a colour is therefore not a CSS-injection vector, but it is still a
bug — validate colours against a whitelist.

## Related

- [Styled Log](./07-styled-log.md)
- [Security](../docs/security.md)
