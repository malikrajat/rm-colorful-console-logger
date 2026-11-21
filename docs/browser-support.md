# Browser Support

## Matrix

| Browser            | Minimum version | Support level | Notes                                                          |
| ------------------ | --------------- | ------------- | -------------------------------------------------------------- |
| Chrome             | 80+             | Full          | Reference implementation for console styling                   |
| Edge               | 80+             | Full          | Chromium-based                                                 |
| Firefox            | 75+             | Full          | Supports the same `%c` contract                                |
| Safari             | 13+             | Partial       | Colour and font-weight render; some CSS properties are ignored |
| Opera              | 67+             | Full          | Chromium-based                                                 |
| Samsung Internet   | 12+             | Full          | Mobile Chromium                                                |
| Chrome for Android | 80+             | Full          | Remote debugging required to see the console                   |
| iOS Safari         | 13+             | Partial       | Same constraints as desktop Safari                             |
| Internet Explorer  | any             | Not supported | No modern JS or console styling                                |

## What the library relies on

| Feature                               | Used for                              | Baseline                                       |
| ------------------------------------- | ------------------------------------- | ---------------------------------------------- |
| `%c` console directive                | Applying CSS to console output        | Chrome 27+, Firefox 31+, Safari 10+            |
| `console.debug`                       | `debug` and `trace` levels            | Universal in supported browsers                |
| `Error.prototype.stack`               | `showCallerInfo`                      | Universal in supported browsers, format varies |
| `String.prototype.replace`            | Sanitisation                          | ES3+                                           |
| `Date.prototype.toISOString`          | `showTimestamp`                       | ES5+                                           |
| ES2020 syntax in the published bundle | Optional chaining, nullish coalescing | Covered by the minimum versions above          |

No polyfills are required for any supported browser.

## Safari specifics

Safari's console accepts a subset of CSS. In practice:

- `color`, `background`, `font-weight` and `font-size` behave predictably.
- Exotic properties (`text-shadow`, transforms, gradients) may be ignored.
- Logs always remain readable even when a property is dropped, because colour is treated as
  progressive enhancement.

Design log output so it degrades gracefully: never encode meaning in colour alone.

## Mobile browsers

Mobile browsers render console styling exactly like their desktop counterparts, but you need remote
debugging to see it:

- **Chrome for Android** — `chrome://inspect` from desktop Chrome.
- **iOS Safari** — Safari → Develop → your device.

For shipped mobile builds you will rarely see the console at all, so
`configureLogger({ enabled: false })` in production is the pragmatic choice.

## Accessibility

Console output is a developer tool, but it is still read by humans who may not distinguish colours:

| Default colour | Level     | Suggested fallback signal |
| -------------- | --------- | ------------------------- |
| green          | `success` | `OK` in the message       |
| red            | `error`   | `ERR` in the message      |
| orange         | `warn`    | `WARN` in the message     |
| blue           | `info`    | `INFO` in the message     |
| gray           | `debug`   | `-` in the message        |
| darkgray       | `trace`   | `..` in the message       |

```ts
success('OK', undefined, 'build', 'finished');
error('ERR', undefined, 'build', 'failed');
```

## Testing styling

Console styling cannot be asserted automatically. Assert on the arguments instead:

```ts
expect(console.log).toHaveBeenCalledWith('%cOK build finished', 'font-weight: bold; color: green');
```

See [Testing](./testing.md) for the full pattern.

## Next steps

- [Runtime Support](./runtime-support.md) — Node, Deno, Bun and edge runtimes
- [Troubleshooting](./troubleshooting.md) — when colours do not appear
