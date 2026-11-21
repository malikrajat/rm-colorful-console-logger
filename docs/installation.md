# Installation

## Requirements

| Requirement   | Version     | Notes                                      |
| ------------- | ----------- | ------------------------------------------ |
| Node.js       | `>= 18.0.0` | Declared in `package.json` under `engines` |
| npm           | `>= 8.0.0`  | Or any modern package manager              |
| TypeScript    | `>= 4.5`    | Optional — types ship with the package     |
| Module format | ESM or CJS  | Both builds are published                  |

The runtime has **no third-party dependencies**. There is no peer dependency to install, and nothing
is required at runtime beyond a global `console` object, which every JavaScript runtime provides.

## Install

```bash
# npm
npm install rm-colorful-console-logger

# pnpm
pnpm add rm-colorful-console-logger

# yarn
yarn add rm-colorful-console-logger

# bun
bun add rm-colorful-console-logger

# Deno (npm specifier)
deno add npm:rm-colorful-console-logger
```

## Verify the install

```ts
import { success, configureLogger } from 'rm-colorful-console-logger';

configureLogger({ prefix: 'setup' });
success('rm-colorful-console-logger is installed');
```

You should see `[setup] rm-colorful-console-logger is installed` in the console, rendered in colour
inside a browser devtools console.

## Zero-install usage

You can try the library without touching your project dependencies:

```bash
# Deno
deno eval "import { success } from 'npm:rm-colorful-console-logger'; success('hello')"

# Node (ESM)
node --input-type=module -e "import('rm-colorful-console-logger').then(m => m.success('hello'))"
```

## What gets installed

```
node_modules/rm-colorful-console-logger/
├── dist/
│   ├── index.js       # ESM build
│   ├── index.cjs      # CommonJS build
│   ├── index.d.ts     # TypeScript types
│   └── *.map          # Source maps
├── README.md
├── CHANGELOG.md
└── LICENSE
```

## Bundler notes

- **Vite / Rollup / esbuild / webpack** — nothing to configure. `sideEffects: false` is declared, so
  unused exports are tree-shaken away.
- **TypeScript `moduleResolution`** — use `node16`, `nodenext` or `bundler` to pick up the ESM entry
  and the bundled type definitions.
- **Jest / Vitest** — install normally; the package is ESM-first but ships a CommonJS build for
  legacy setups.
- **Server-side rendering** — safe to import at module scope; the library only touches `console`
  inside a log call.

## Uninstall

```bash
npm uninstall rm-colorful-console-logger
```

## Next steps

- [Quick Start](./quick-start.md) — write your first log lines
- [Configuration](./configuration.md) — tailor defaults for your app
- [Troubleshooting](./troubleshooting.md) — nothing appearing in the console?
