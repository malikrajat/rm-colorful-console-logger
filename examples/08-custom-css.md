# 08 · Custom CSS

**Goal:** pass a complete style string and control every CSS declaration yourself.

## Code

```ts
import { customLog } from 'rm-colorful-console-logger';

customLog('Urgent', 'color: #fff; background: #b91c1c; padding: 2px 6px; font-weight: bold;');

customLog(
  'DEPRECATED',
  'color: #78350f; background: #fde68a; border-radius: 3px; padding: 1px 4px;',
  'use fetchUser() instead',
);

// Extra values are appended to the message, exactly like the level helpers.
customLog('Slow query', 'color: #7c3aed; font-style: italic;', 'took', 1420, 'ms');
```

## Difference from `styledLog`

|                     | `styledLog`                                                 | `customLog`             |
| ------------------- | ----------------------------------------------------------- | ----------------------- |
| Input               | Options object (`color`, `background`, `fontSize`, `extra`) | One raw CSS string      |
| `font-weight: bold` | Always applied                                              | Only if you write it    |
| Level filtering     | Follows the `info` level                                    | Not applied             |
| `enabled: false`    | Silences output                                             | **Still prints**        |
| Best for            | Everyday badges and banners                                 | Rare, hand-tuned styles |

## Sanitisation rules

`customLog` strips anything outside this character set before the style reaches the console:

```
a–z A–Z 0–9 space # . , % - _ ( ) / [ ] ' " ; : !
```

Consequences worth knowing:

- `url(...)` survives, but the characters needed for a script payload do not.
- A declaration containing `{`, `}`, `<`, `>` or `@` is removed, so complex at-rules are not
  possible.
- Unbalanced quotes are stripped, which can silently truncate an over-clever style string.

Keep style strings short and authored by you — never build them from user input. See
[Security](../docs/security.md).

## Guard behaviour

`customLog` writes straight to `console.log` and bypasses the global guards:

```ts
configureLogger({ enabled: false, levels: { info: false } });

success('hidden'); // nothing
customLog('visible'); // still printed
```

If you need `customLog` to respect production silencing, wrap it yourself:

```ts
import { customLog, getLoggerConfig } from 'rm-colorful-console-logger';

export function guardedCustomLog(msg: unknown, css: string, ...rest: unknown[]) {
  if (!getLoggerConfig().enabled) return;
  customLog(msg, css, ...rest);
}
```

## Recipes

| Purpose            | Style string                                                 |
| ------------------ | ------------------------------------------------------------ |
| Red banner         | `'color: #fff; background: #b91c1c; padding: 2px 6px;'`      |
| Amber badge        | `'color: #78350f; background: #fde68a; border-radius: 3px;'` |
| Monospace detail   | `'color: #334155; font-family: monospace;'`                  |
| Underlined heading | `'color: #0f172a; text-decoration: underline;'`              |

## Notes

- The `%c` directive is browser-only; Node prints the plain text plus the style argument.
- `customLog` is not affected by `levels`, so it cannot be switched off per level.
- Because the style is a single string, one typo can silently drop the whole declaration list.

## Related

- [Styled Log](./07-styled-log.md)
- [Production Guard](./16-production-guard.md)
- [Security](../docs/security.md)
