# Security

Logging is an output channel, and output channels are an attack surface. This page explains what the
library sanitises, what it deliberately does not, and how to use it safely.

## Threat model

| Threat                              | Where it comes from                            | Mitigation                                                                           |
| ----------------------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------ |
| CSS injection through colour values | User input passed as a colour argument         | `sanitiseCSS` strips `;`, `:`, `{`, `}`, `<`, `>` and other control characters       |
| Console format-specifier injection  | Messages containing `%s`, `%d`, `%c`, `%o`, …  | `sanitiseMessage` escapes the specifier so it cannot consume a format argument       |
| Raw CSS injection                   | `styledLog({ extra })` and `customLog(rawCss)` | Documented as trusted-input-only; `customLog` additionally strips `<`, `>`, `{`, `}` |
| Log forging / newline injection     | Untrusted strings containing `\n`              | **Not** stripped — sanitise at your boundary if you forward logs to a central store  |
| Secret leakage                      | Logging tokens, cookies, PII                   | Not a library concern — apply redaction before calling the logger                    |

## What is sanitised

```ts
success('Safe', 'red; background:url("javascript:alert(1)")');
// style argument becomes:
// font-weight: bold; color: red backgroundurl("javascriptalert(1)")
```

The dangerous `;` and `:` are removed, so the injected text cannot start a new declaration. The
letters survive, which is why the value looks odd rather than disappearing — this is intentional:
the library never silently drops the caller's data.

Messages are hardened against format-specifier injection:

```ts
info('%s leaked %d');
// console receives: '%c%%%s leaked %%%d'
```

The user's text can no longer consume arguments from the console call.

## What is not sanitised

### Newlines and control characters

Nothing stops a message from containing `\n`. If you forward logs to a central collector, a crafted
message can forge extra log lines:

```ts
const safe = (value: string) => value.replace(/[\r\n\u0000-\u001f\u007f]/g, ' ');
error('login failed', undefined, safe(userSupplied));
```

### `extra` and `rawCss`

```ts
styledLog('x', { extra: 'background: url(https://attacker.example/pixel.png)' });
customLog('x', 'color: red; transform: rotate(2deg);');
```

Both are escape hatches for trusted, developer-authored CSS. Never interpolate user input into them.
If you must, whitelist the exact property list you allow.

### Message content

The library never redacts. Cookies, bearer tokens, passwords, emails and other personal data will be
printed verbatim if you pass them in.

## Redaction helpers

```ts
const REDACTED = '«redacted»';

export function redact(text: string, secrets: string[]): string {
  return secrets.reduce((acc, secret) => acc.replaceAll(secret, REDACTED), text);
}

export function safeContext(ctx: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(ctx).map(([key, value]) =>
      /token|secret|password|authorization|cookie/i.test(key) ? [key, REDACTED] : [key, value],
    ),
  );
}
```

## Content Security Policy

The library does not use `eval`, `new Function`, `innerHTML` or dynamic imports. It only reads
`Error.prototype.stack` when `showCallerInfo` is enabled, inside a `try/catch`; if CSP or a worker
denies the stack, caller info is simply omitted and logging continues.

## SSR and injection hygiene

Because the library stringifies values before they reach the console, it never creates DOM nodes and
cannot trigger DOM XSS. The residual risk is presentation-only (console styling) unless you copy the
logged text into the page yourself — do not do that.

## Auditing

```bash
pnpm audit --prod          # no runtime dependencies to audit, but keep the habit
pnpm outdated              # check development tooling
```

The package publishes with `"private": false` and `"publishConfig": { "access": "public" }`; release
automation uses an npm token stored as a repository secret. See
[.github/workflows/release.yml](../.github/workflows/release.yml).

## Reporting a vulnerability

Please do not open a public issue for a security problem. Email
[mr.rajatmalik@gmail.com](mailto:mr.rajatmalik@gmail.com) with reproduction steps, and include the
affected version. You will get an acknowledgement as soon as possible.

## Next steps

- [Best Practices](./best-practices.md) — what to log and what to avoid
- [Extending the Library](./extending.md) — wrapping logs safely for transports
