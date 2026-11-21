# Colorful Console Logger

<p align="left">
  <img src="https://img.shields.io/npm/v/rm-colorful-console-logger.svg" alt="npm version">
  <img src="https://img.shields.io/badge/Stability-production--ready-success" alt="Production ready">
  <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="license">
  <img src="https://img.shields.io/badge/Zero%20Dependencies-success" alt="Zero dependencies">
  <img src="https://img.shields.io/badge/TypeScript-strict-blue" alt="Strict TS">
  <img src="https://img.shields.io/badge/Tree--shaking-supported-success" alt="Tree-shakable">
  <img src="https://img.shields.io/badge/Side%20Effects-none-blue" alt="No side effects">
  <img src="https://img.shields.io/badge/Framework%20Agnostic-success" alt="Framework agnostic">
  <img src="https://img.shields.io/badge/Universal-success" alt="Universal JS">
  <img src="https://img.shields.io/npm/dw/rm-colorful-console-logger" alt="weekly downloads">
  <img src="https://img.shields.io/npm/dt/rm-colorful-console-logger" alt="total downloads">
  <img src="https://img.shields.io/github/stars/malikrajat/rm-colorful-console-logger" alt="GitHub stars">
</p>

**Universal colorful console logging for every JavaScript environment — Node.js, Deno, Bun, browsers, React, Vue, Angular, Svelte, Next.js, Electron, and more.**

---

## Documentation & Examples

**📚 Full handbook:** [`docs/`](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/README.md) &nbsp;·&nbsp; **🧩 Runnable examples:** [`examples/`](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/examples/README.md) &nbsp;·&nbsp; **📝 Changelog:** [`CHANGELOG.md`](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/CHANGELOG.md) &nbsp;·&nbsp; **⚙️ CI policy:** [`GITHUB-ACTIONS.md`](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/GITHUB-ACTIONS.md)

### Start here

| Document | What it covers |
| --- | --- |
| [Installation](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/installation.md) | npm, pnpm, yarn, bun, Deno, engines and bundler notes |
| [Quick Start](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/quick-start.md) | Import, log, configure in five minutes |
| [API Reference](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/api-reference.md) | Every export, option, type and behaviour guarantee |
| [Configuration](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/configuration.md) | Levels, colours, prefix, timestamps, caller info, environments |

### Core concepts

| Document | What it covers |
| --- | --- |
| [Architecture](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/architecture.md) | Internal layers, call flow, tree-shaking, build pipeline |
| [Project Structure](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/project-structure.md) | What every file and folder is for |
| [Extending the Library](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/extending.md) | Scoped loggers, transports, custom levels, typed wrappers |
| [Testing](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/testing.md) | The 90% coverage strategy and how to test logging code |

### Runtime, performance & security

| Document | What it covers |
| --- | --- |
| [Runtime Support](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/runtime-support.md) | Node, Deno, Bun, SSR, workers, edge — including where colours do and do not render |
| [Browser Support](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/browser-support.md) | Supported browser versions and console CSS quirks |
| [Performance Optimization](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/performance-optimization.md) | Cheap logging in hot paths, bundle size, log volume |
| [Security](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/security.md) | Sanitisation, XSS surfaces, redaction, log forging |

### Help & maintenance

| Document | What it covers |
| --- | --- |
| [Best Practices](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/best-practices.md) | Patterns used in production codebases |
| [Troubleshooting](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/troubleshooting.md) | Symptom → cause → fix reference |
| [FAQ](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/faq.md) | Short answers to common questions |
| [Migration Guide](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/migration-guide.md) | v1/v2 class API → named exports, and the 2.1.0 fixes |
| [Contributing](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/contributing.md) | Local setup, scripts, standards, PR checklist |
| [GitHub Actions Policy](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/GITHUB-ACTIONS.md) | Main-only CI and release policy, plus recipes to change it for other branches |

### Examples

| Example | Focus |
| --- | --- |
| [01 · Basic Usage](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/examples/01-basic-usage.md) | All six levels and their defaults |
| [02 · Advanced Usage](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/examples/02-advanced-usage.md) | Metadata, filtering and colours together |
| [03 · Custom Colors](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/examples/03-custom-colors.md) | Per-call and per-level colours |
| [04 · Level Filtering](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/examples/04-level-filtering.md) | Quiet the console per environment |
| [05 · Timestamps and Prefix](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/examples/05-timestamps-and-prefix.md) | Searchable, sortable log lines |
| [06 · Caller Info](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/examples/06-caller-info.md) | `(file:line)` capture and its limits |
| [07 · Styled Log](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/examples/07-styled-log.md) | Backgrounds, font sizes, extra CSS |
| [08 · Custom CSS](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/examples/08-custom-css.md) | Raw CSS with `customLog` |
| [09 · Configuration Lifecycle](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/examples/09-configuration-lifecycle.md) | Boot-time config, runtime overrides, test resets |
| [10 · Failure Handling](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/examples/10-failure-handling.md) | Errors, causes, retries, log-and-throw |
| [11 · Sync and Async](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/examples/11-sync-and-async.md) | Ordering, correlation ids, batching |
| [12 · Framework Integration](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/examples/12-framework-integration.md) | React, Vue, Angular, Svelte, Node |
| [13 · TypeScript Usage](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/examples/13-typescript-usage.md) | Types and a typed logger façade |
| [14 · Node CLI](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/examples/14-node-cli.md) | stdout/stderr, flags, exit codes |
| [15 · Testing Your Logs](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/examples/15-testing-your-logs.md) | Asserting on console output |
| [16 · Production Guard](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/examples/16-production-guard.md) | Silent builds, visible errors |
| [17 · Performance](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/examples/17-performance.md) | Hot paths, batching, measuring |
| [18 · Migration from console.log](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/examples/18-migration-from-console-log.md) | Replace raw console calls step by step |

> **Want to run them?** `pnpm build && pnpm examples` executes `examples/run-examples.mjs` against the built package.


## See It In Action

<div align="center">

  <img src="https://github.com/malikrajat/rm-colorful-console-logger/blob/main/assets/demo.jpg" alt="rm-colorful-console-logger Demo" width="800"/>

</div>

---

<p align="left">

A lightweight and developer-friendly logging library that allows you to print colorful messages to the console, complete with the filename and line number of the caller. This library is compatible with **Angular**, **React**, **Vue.js**, **Svelte**, **Next.js**, **Nuxt.js**, **Node.js**, **Deno**, **Bun**, **Electron**, and plain **JavaScript/TypeScript** projects.

If you like this plugin, please give it a star.

</div>

---

## Live Demo & Playground

<div align="center">

<table>
  <tr>
    <td align="center" width="50%">
      <a href="https://stackblitz.com/edit/vitejs-vite-uufslecf" target="_blank">
        <img src="https://img.shields.io/badge/StackBlitz_Demo-1976D2?style=for-the-badge&logo=stackblitz&logoColor=white" alt="StackBlitz Demo"/>
      </a>
      <br/>
      <sub><b>Interactive Playground</b></sub><br/>
      <sub>Try all features live in your browser</sub>
    </td>
    <td align="center" width="50%">
      <a href="#quick-start">
        <img src="https://img.shields.io/badge/Code_Examples-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Examples"/>
      </a>
      <br/>
      <sub><b>Complete Examples</b></sub><br/>
      <sub>Copy-paste ready code samples</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <br/>
      <a href="https://www.npmjs.com/package/rm-colorful-console-logger" target="_blank">
        <img src="https://img.shields.io/badge/npm_Package-CB3837?style=for-the-badge&logo=npm&logoColor=white" alt="npm Package"/>
      </a>
      <br/>
      <sub><b>npm Registry</b></sub><br/>
      <sub>Install and view package details</sub>
    </td>
    <td align="center" width="50%">
      <br/>
      <a href="https://github.com/malikrajat/rm-colorful-console-logger" target="_blank">
        <img src="https://img.shields.io/badge/GitHub_Repo-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repository"/>
      </a>
      <br/>
      <sub><b>Source Code</b></sub><br/>
      <sub>Star, fork, and contribute</sub>
    </td>
  </tr>
</table>

</div>

---

## Features

- Log messages in vibrant colors.
- Automatically fetches the file and line number of the caller.
- Compatible with every major JavaScript environment and framework: **Angular**, **React**, **Vue.js**, **Svelte**, **Next.js**, **Nuxt.js**, **Node.js**, **Deno**, **Bun**, **Electron**, **React Native**, **Expo**, and vanilla JavaScript/TypeScript.
- Works in browser, server (SSR/SSG), CLI tools, desktop apps, mobile apps, edge runtimes, and test environments.
- Zero dependencies. Framework-agnostic. Tree-shakable. ESM-first.
- Follows best practices for security and performance.
- Lightweight and easy to integrate.

---

## Installation

Install the package via npm:

```bash
  npm install rm-colorful-console-logger
```

Or with Yarn:

```bash
  yarn add rm-colorful-console-logger
```

---
<div id="#quick-start"></div>

## Usage

### Basic Usage

Named exports are the recommended API: they are tree-shakable and read clearly at the call site.

```javascript
import { success, error, warn, info, debug, trace } from 'rm-colorful-console-logger';

success('Hello, World!');          // console.log   · green
error('Something went wrong');     // console.error · red
warn('Cache is stale');            // console.warn  · orange
info('Server listening on :3000'); // console.log   · blue
debug('payload size: 42');         // console.debug · gray
trace('entered handleRequest');    // console.debug · darkgray
```

The legacy class API still works and is kept for backward compatibility:

```javascript
import { Log } from 'rm-colorful-console-logger';

Log.success('Hello, World!', 'green');
Log.error('This is an error message', 'red');
Log.info('This is an error message', 'blue');
```

### Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `message` | `unknown` | `Required` | The value to log. Objects are stringified, so pre-format them if you need structure. |
| `color` | `string` | Optional — `green` `red` `orange` `blue` `gray` `darkgray` per level | CSS colour override for this call (e.g. `green`, `#16a34a`, `rgb(22 163 74)`). |
| `...rest` | `unknown[]` | — | Additional values, joined with single spaces. |

> ⚠️ The second positional argument is always the **colour**. Use `undefined` to skip it:
> `info('user', undefined, userId)`.

### Advanced Usage

Configure once at startup — the settings apply to every subsequent call:

```javascript
import { configureLogger, info, success } from 'rm-colorful-console-logger';

configureLogger({
  enabled: process.env.NODE_ENV !== 'production',
  prefix: 'my-app',
  showTimestamp: true,
  levels: { debug: false, trace: false },
  colors: { success: 'lime', warn: 'gold' },
});

info('server.start', undefined, 'port=3000');
success('deploy.done', undefined, 'duration=1.2s');
```

### Full control per call

```javascript
import { styledLog, customLog } from 'rm-colorful-console-logger';

styledLog('Deployed', { color: 'white', background: 'rebeccapurple', fontSize: '16px' });
customLog('Urgent', 'color: red; background: yellow; font-weight: bold;');
```

### Where to go next

- 📖 [Quick Start](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/quick-start.md) — the five-minute tour
- ⚙️ [Configuration](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/configuration.md) — levels, colours, prefix, timestamps, caller info
- 📚 [API Reference](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/api-reference.md) — every export in detail
- 🧩 [Examples](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/examples/README.md) — 18 copy-paste-ready examples
- 🛠️ [Troubleshooting](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/troubleshooting.md) — no colour? no output? start here

> **Colour note:** the `%c` console styling directive is rendered by browser devtools. In Node.js,
> Deno, Bun, test runners and edge runtimes the message prints without colour. See
> [Runtime Support](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/runtime-support.md).

## Changelog

See [CHANGELOG.md](CHANGELOG.md)  for release history and updates.

---

### Latest Release

Check the [releases page](https://github.com/malikrajat/rm-colorful-console-logger/releases) for the most recent version and updates.

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

**TL;DR:** You can use this library freely in commercial and personal projects.

### MIT License Summary

**You can:**
- Use commercially
- Modify the code
- Distribute
- Use privately

**You must:**
- Include the license and copyright notice

**You cannot:**
- Hold the author liable

---

## Compatibility

### Supported Frameworks & Runtimes

| Framework / Runtime | Support Level | Notes |
|---------------------|---------------|-------|
| Angular | Full Support | Works in components, services, and standalone apps |
| React | Full Support | Works in components, hooks, and SSR/SSG |
| Vue.js | Full Support | Works in components, composables, and Nuxt |
| Svelte / SvelteKit | Full Support | Works in components and server modules |
| Next.js | Full Support | Works in client, server, and edge runtimes |
| Nuxt.js | Full Support | Works in nitro server and client |
| Remix | Full Support | Works in loaders, actions, and components |
| Astro | Full Support | Works in islands and server |
| Node.js 18+ | Full Support | CLI tools, scripts, backends |
| Deno | Full Support | Native ESM support |
| Bun | Full Support | Native ESM support |
| Electron | Full Support | Main and renderer processes |
| React Native / Expo | Full Support | Works in app logic |
| Cloudflare Workers | Full Support | Edge runtime compatible |
| Vite / Webpack / Rollup | Full Support | Works in bundled apps |
| Jest / Mocha / Cypress / Playwright | Full Support | Test environments |
| Storybook | Full Support | Works in stories and addons |
| Service Workers / PWA | Full Support | Works in offline contexts |

### Browser Support

| Browser | Version | Support Level | Notes |
|---------|---------|---------------|-------|
| Chrome | 80+ | Full Support | Recommended browser |
| Firefox | 75+ | Full Support | Works perfectly |
| Safari | 13+ | Full Support | iOS and macOS |
| Edge | 80+ | Full Support | Chromium-based |
| Opera | 67+ | Full Support | Works well |
| Samsung Internet | 12+ | Full Support | Mobile support |

### Mobile Support

- iOS Safari 13+
- Chrome for Android 80+
- Samsung Internet
- All mobile browsers with modern JavaScript support

### Download Behavior by Platform

| Platform | Behavior |
|----------|----------|
| Desktop Chrome/Firefox/Edge | Direct download to Downloads folder |
| Desktop Safari | May prompt for download location |
| iOS Safari | Opens download manager |
| Android Chrome | Downloads to Downloads folder |
| Mobile Safari | Shows share sheet with save option |

### Not Supported

- Internet Explorer (all old versions)
- Very old mobile browsers (pre-2019)


---

## FAQ

### What is rm-colorful-console-logger?

rm-colorful-console-logger is a lightweight, developer-friendly logging library that allows you to print colorful, structured messages to the browser console. It automatically captures the filename and line number of the caller, making debugging faster and more intuitive.

### How is this different from console.log()?

Unlike plain `console.log()`, this library provides:
- Predefined log methods (`Log.success()`, `Log.error()`, `Log.info()`) with semantic color coding
- Automatic file name and line number detection for each log call
- Consistent formatting across your entire application
- Better readability during debugging sessions

### Which frameworks and environments are supported?

This library works with **Angular**, **React**, **Vue.js**, **Svelte**, **SvelteKit**, **Next.js**, **Nuxt.js**, **Remix**, **Astro**, **Node.js**, **Deno**, **Bun**, **Electron**, **React Native**, **Expo**, **Cloudflare Workers**, and plain **JavaScript/TypeScript**. It has zero dependencies and is fully framework-agnostic, so it works in any JS runtime or framework.

### Is this compatible with server-side rendering (SSR)?

Yes, the library is fully compatible with SSR frameworks like Angular Universal and Next.js. It safely handles environments where `console` may not be fully available.

### Does the library support TypeScript?

Yes, it includes full TypeScript type definitions out of the box with strict type checking support.

### What colors are available?

The library supports standard color names: `green`, `red`, `blue`, `yellow`, `cyan`, `magenta`, `white`, `gray`, and more. Each log method (`success`, `error`, `info`) has its own default color.

### Can I use custom colors?

Yes, you can pass any valid CSS color name or hex code as the second parameter to any log method.

### Is this library tree-shakable?

Yes, the library is fully tree-shakable. Unused methods and code are automatically removed during the build process, resulting in smaller bundle sizes.

### Are there any dependencies?

No, the library has **zero external dependencies**. It is completely standalone and self-contained.

### How do I report a bug or request a feature?

Visit the [GitHub Issues page](https://github.com/malikrajat/rm-colorful-console-logger/issues) to report bugs or request new features. You can also use the [Discussions](https://github.com/malikrajat/rm-colorful-console-logger/discussions) page for general questions.

### What is the bundle size?

The library is extremely lightweight with a minimal footprint. Check the badges at the top of this README for the latest minzipped size.

### Is this library maintained?

Yes, the library is actively maintained with regular updates, bug fixes, and feature improvements.

---

## Statistics

[![npm downloads](https://img.shields.io/npm/dt/rm-colorful-console-logger.svg)](https://www.npmjs.com/package/rm-colorful-console-logger)
[![npm version](https://img.shields.io/npm/v/rm-colorful-console-logger.svg)](https://www.npmjs.com/package/rm-colorful-console-logger)
[![GitHub issues](https://img.shields.io/github/issues/malikrajat/rm-colorful-console-logger.svg)](https://github.com/malikrajat/rm-colorful-console-logger/issues)
[![GitHub stars](https://img.shields.io/github/stars/malikrajat/rm-colorful-console-logger.svg?style=social)](https://github.com/malikrajat/rm-colorful-console-logger/stargazers)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/LICENSE)


---

## Support This Project

If **rm-colorful-console-logger** has helped you build better  applications, please consider:

If this library has saved you development time and helped create amazing image sliders in your projects, **please consider giving it a star!** 

 **Why star this repo?**
- Help other developers discover this lightweight, optimized solution
- Support continued development and improvements
- Show appreciation for free, quality tools
- Boost visibility in the community
- Increases visibility in the community
- Supports ongoing development and maintenance
- Encourages more open-source contributions
- Helps other developers find quality tools

###  **Want More Quality Libraries?**

This is just one of several useful libraries I've created. **[Explore my other Angular/ React / Vue.js & web development libraries](https://github.com/malikrajat?tab=repositories)** that might solve your next challenge:

-  **Utility libraries** for common development tasks
-  **UI components** for better user experiences  
-  **Performance tools** for optimization
-  **Mobile-friendly solutions** for responsive apps

**Found them helpful?** A star on each repo you find useful helps tremendously! It takes just one click but means the world to open-source maintainers.

[![GitHub](https://img.shields.io/badge/View_All_Repositories-181717?logo=github)](https://github.com/malikrajat?tab=repositories)
[![GitHub followers](https://img.shields.io/github/followers/malikrajat?style=social)](https://github.com/malikrajat)
[![GitHub stars](https://img.shields.io/github/stars/malikrajat/rm-colorful-console-logger?style=social)](https://github.com/malikrajat/rm-colorful-console-logger/stargazers)

---


## Support and Community

### Getting Help

Need assistance? We're here to help!

| Support Channel | Link | Best For |
|----------------|------|----------|
| Bug Reports | [Report Bug](https://github.com/malikrajat/rm-colorful-console-logger/issues/new?template=bug_report.md) | Technical issues |
| Feature Requests | [Request Feature](https://github.com/malikrajat/rm-colorful-console-logger/issues/new?template=feature_request.md) | New features |
| Discussions | [Join Discussion](https://github.com/malikrajat/rm-colorful-console-logger/discussions) | General questions |
| Email | [mr.rajatmalik@gmail.com](mailto:mr.rajatmalik@gmail.com?subject=rm-colorful-console-logger%20Support) | Direct support |

### Documentation

- [GitHub Repository](https://github.com/malikrajat/rm-colorful-console-logger)
- [npm Package](https://www.npmjs.com/package/rm-colorful-console-logger)
- [Live Demo](https://stackblitz.com/edit/vitejs-vite-uufslecf)
- [Documentation Home](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/README.md)
- [Examples Home](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/examples/README.md)
- [API Reference](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/api-reference.md)
- [Troubleshooting](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/docs/troubleshooting.md)
- [Changelog](https://github.com/malikrajat/rm-colorful-console-logger/blob/main/CHANGELOG.md)

### Community

- Star the repository to show support
- Watch for updates and new releases
- Share your use cases and feedback
- Contribute code or documentation

### Stay Updated

- Follow the project on [GitHub](https://github.com/malikrajat/rm-colorful-console-logger)
- Star the repository for updates
- Watch for new releases


---

## Acknowledgments

This library was created to provide a simple, lightweight solution for your applications. Special thanks to the  community for their feedback and contributions.

Special thanks to:
- **Contributors** - Thank you for making this library better
- **Community** - For feedback and feature requests


---


## Other Libraries

### UI Components

| Library                            | Description                                                                                     | npm Link                                                                                                                          |
| ---------------------------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| **@codewithrajat/rm-ng-drop**      | Angular 22 file drop, file preview and searchable dropdown with signals and zone-less rendering | [![npm](https://img.shields.io/npm/v/@codewithrajat/rm-ng-drop.svg)](https://www.npmjs.com/package/@codewithrajat/rm-ng-drop)     |
| **rm-range-slider**                | Lightweight two-thumb range slider with tooltips and color customization                        | [![npm](https://img.shields.io/npm/v/rm-range-slider.svg)](https://www.npmjs.com/package/rm-range-slider)                         |
| **rm-ng-range-slider**             | Angular-specific version of the dual range slider                                               | [![npm](https://img.shields.io/npm/v/rm-ng-range-slider.svg)](https://www.npmjs.com/package/rm-ng-range-slider)                   |
| **rm-carousel**                    | Simple, responsive carousel component                                                           | [![npm](https://img.shields.io/npm/v/rm-carousel.svg)](https://www.npmjs.com/package/rm-carousel)                                 |
| **rm-image-slider**                | Minimal image slider with smooth transitions                                                    | [![npm](https://img.shields.io/npm/v/rm-image-slider.svg)](https://www.npmjs.com/package/rm-image-slider)                         |
| **rm-ng-star-rating**              | Configurable Angular star rating component with readonly mode                                   | [![npm](https://img.shields.io/npm/v/rm-ng-star-rating.svg)](https://www.npmjs.com/package/rm-ng-star-rating)                     |
| **@codewithrajat/rm-ng-typeahead** | Angular autocomplete/typeahead component with search suggestions and keyboard navigation        | [![npm](https://img.shields.io/npm/v/@codewithrajat/rm-ng-typeahead.svg)](https://www.npmjs.com/package/@codewithrajat/rm-ng-typeahead) |
| **@codewithrajat/rm-ng-editor**    | Rich text editor component for Angular applications with customizable toolbar support           | [![npm](https://img.shields.io/npm/v/@codewithrajat/rm-ng-editor.svg)](https://www.npmjs.com/package/@codewithrajat/rm-ng-editor) |
| **@codewithrajat/universal-document-viewer**    | Rich text editor component for Angular applications with customizable toolbar support           | [![npm](https://img.shields.io/npm/v/@codewithrajat/universal-document-viewer.svg)](https://www.npmjs.com/package/@codewithrajat/universal-document-viewer) |
| **@codewithrajat/universal-player** | Framework-agnostic universal media player for video, audio, images and embeds. One headless TypeScript core, one `<universal-player>` web component and adapters for React, Vue, Angular, Svelte 4 and Svelte 5. Automatic engine selection across native, HLS, DASH, YouTube, Vimeo, generic embed and chunked playback. **Zero runtime dependencies, tree-shakeable, ESM-only** — built-in captions, quality, chapters, playlists, surveys, theming, i18n, keyboard shortcuts and WCAG 2.2 AA-oriented markup. |  [![npm](https://img.shields.io/badge/npm-1.0.0-blue?logo=npm)](https://www.npmjs.com/package/@codewithrajat/universal-player) |

---

### Monitoring & Diagnostics

| Library                        | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Link                                                                                                                            |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| **@codewithrajat/rm-logvault** | Offline-first browser error tracking, logging and one-file diagnostics export. Redacts PII before writing, stores in IndexedDB, uploads only to your own endpoint. **Zero dependencies, tree-shakeable, framework-agnostic** — React, Vue, Angular, axios and TanStack Query adapters included.| [![npm](https://img.shields.io/npm/v/@codewithrajat/rm-logvault.svg)](https://www.npmjs.com/package/@codewithrajat/rm-logvault) |
| **@codewithrajat/tracepulse**  | Zero-dependency API request monitoring, timing and performance observability. Instruments `fetch()` and XHR automatically, measures queue, time-to-response, response-body and UI-render phases, classifies warning/critical thresholds and prints colour-coded console reports or self-contained HTML/JSON exports — no backend, agent or account. **Zero dependencies, tree-shakeable, framework-agnostic** — React, Angular, Vue, Svelte, Node and edge-runtime recipes included. | [![npm](https://img.shields.io/badge/npm-1.0.0-blue?logo=npm)](https://www.npmjs.com/package/@codewithrajat/tracepulse)         |
| **@codewithrajat/runtime-debug-panel** | Framework-independent runtime diagnostics overlay for browser JavaScript. A Lit/Web Components floating panel in Shadow DOM with an Overview tab (this tab's JavaScript heap, event-loop-derived CPU estimate, origin storage, fourteen-day local trends) and a TracePulse tab listing live request timings from the optional `@codewithrajat/tracepulse` peer. Powered by a headless runtime core: lifecycle controller, strictly serial sampling engine, collector registry, bounded frozen snapshot store and capability detection. **Explicit ESM subpath exports, tree-shakeable, no backend, agent or account.** | [![npm](https://img.shields.io/npm/v/@codewithrajat/runtime-debug-panel.svg)](https://www.npmjs.com/package/@codewithrajat/runtime-debug-panel) |

---

### PDF & Export Libraries

| Library                                | Description                                                                        | npm Link                                                                                                                                        |
| -------------------------------------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| **rm-ng-export-to-csv**                | Export JSON data to CSV with zero dependencies                                     | [![npm](https://img.shields.io/npm/v/rm-ng-export-to-csv.svg)](https://www.npmjs.com/package/rm-ng-export-to-csv)                               |
| **@codewithrajat/rm-ng-pdf-export**    | Image-based PDF export tool for Angular applications                               | [![npm](https://img.shields.io/npm/v/@codewithrajat/rm-ng-pdf-export.svg)](https://www.npmjs.com/package/@codewithrajat/rm-ng-pdf-export)       |
| **@codewithrajat/rm-ng-structure-pdf** | Generate structured PDFs for reports, invoices, or documents                       | [![npm](https://img.shields.io/npm/v/@codewithrajat/rm-ng-structure-pdf.svg)](https://www.npmjs.com/package/@codewithrajat/rm-ng-structure-pdf) |
| **@codewithrajat/rm-ng-pdf-viewer**    | Angular PDF viewer component with zoom, navigation, and document rendering support | [![npm](https://img.shields.io/npm/v/@codewithrajat/rm-ng-pdf-viewer.svg)](https://www.npmjs.com/package/@codewithrajat/rm-ng-pdf-viewer)       |

---

### Chrome Extension

| Library                | Description                                                          | Link                                                                                                                                    |
| ---------------------- | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| **quickocr**           | Chrome extension that extracts text from images using OCR technology | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/malikrajat/quickocr/releases)           |
| **readLoude**          | Chrome extension that reads web pages aloud, e.g. articles           | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/malikrajat/readLoude/releases)          |
| **ai-assistant-reply** | AI Chrome extension to auto-generate replies on LinkedIn posts       | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/malikrajat/ai-assistant-reply/releases) |

---

### VS Code Extension

| Library                   | Description                                                                                         | Link                                                                                                                                                                                                                                                                                                                                     |
| ------------------------- | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **dead-css-cleaner**      | VS Code extension for identifying and cleaning unused CSS styles                                    | [![Install](https://img.shields.io/badge/Install-VS_Code-007ACC?logo=visualstudiocode&logoColor=white)](https://marketplace.visualstudio.com/items?itemName=RajatMalik.dead-css-cleaner) [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/malikrajat/dead-css-cleaner/releases)           |
| **file-coverage-insight** | VS Code extension for automatically generated component file coverage on open                       | [![Install](https://img.shields.io/badge/Install-VS_Code-007ACC?logo=visualstudiocode&logoColor=white)](https://marketplace.visualstudio.com/items?itemName=RajatMalik.file-coverage-insight) [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/malikrajat/file-coverage-insight/releases) |
| **npmDepScript**          | Run npm scripts and review outdated, deprecated and vulnerable dependencies without leaving VS Code | [![Install](https://img.shields.io/badge/Install-VS_Code-007ACC?logo=visualstudiocode&logoColor=white)](https://marketplace.visualstudio.com/items?itemName=RajatMalik.npm-dep-script) [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/malikrajat/npmDepScript)                          |
| **CommitWriter** | Generate AI commit messages from your staged Git diff in VS Code — OpenAI, Claude, Gemini, DeepSeek, OpenRouter, Ollama, LM Studio, llama.cpp, vLLM or OpenCode. Keys stay in the OS keychain. Never commits. | [![Install](https://img.shields.io/badge/Install-VS_Code-007ACC?logo=visualstudiocode&logoColor=white)](https://marketplace.visualstudio.com/items?itemName=RajatMalik.commitwriter) [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/malikrajat/CommitWriter) | 
---

### Desktop Applications - All Platforms

| Library       | Description                                                                       | Link                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **deepwork**  | Cross-platform productivity application for focus sessions and deep work tracking | [![Website](https://img.shields.io/badge/Website-deepwork.rajatmalik.dev-blue?logo=googlechrome&logoColor=white)](https://deepwork.rajatmalik.dev/) [![Web App](https://img.shields.io/badge/Web_App-app.deepwork.rajatmalik.dev-success?logo=googlechrome&logoColor=white)](https://app.deepwork.rajatmalik.dev/) [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/malikrajat/deepwork/releases) |
| **JsSandbox** | Cross-platform JavaScript playground and code execution environment               | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/malikrajat/JsSandbox/releases) |
| **HabitPilot** | Local-first health and habit tracking with consent-gated AI — Tauri v2 desktop app + React/PWA, on-device webcam chew counting, deterministic analytics, and a Fastify AI gateway | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/malikrajat/HabitPilot-main/releases) |
---

### Device Detection

| Library                    | Description                                    | npm Link                                                                                                                |
| -------------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| **rm-ng-device-detection** | Detect device type, OS, and browser in Angular | [![npm](https://img.shields.io/npm/v/rm-ng-device-detection.svg)](https://www.npmjs.com/package/rm-ng-device-detection) |

---

### Notifications

| Library                                  | Description                                                                                      | npm Link                                                                                                                                            |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| **rm-pushnotify**                        | Lightweight push-style toast notification utility                                                | [![npm](https://img.shields.io/npm/v/rm-pushnotify.svg)](https://www.npmjs.com/package/rm-pushnotify)                                               |
| **@codewithrajat/rm-toast-notification** | Cross-platform toast and desktop notification library for web, Angular, and desktop applications | [![npm](https://img.shields.io/npm/v/@codewithrajat/rm-toast-notification.svg)](https://www.npmjs.com/package/@codewithrajat/rm-toast-notification) |

---

### Layout & Dynamic Rendering

| Library                  | Description                                                                                 | Link                                                                                                                             |
| ------------------------ | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| **@codewithrajat/rm-ng-dynamic-layout** | Dynamic layout rendering engine for Angular applications using JSON-driven UI configuration | [![npm](https://img.shields.io/npm/v/@codewithrajat/rm-ng-dynamic-layout.svg)](https://www.npmjs.com/package/@codewithrajat/rm-ng-dynamic-layout) |

---

### Developer Tools & Extensions

| Library                        | Description                                                     | npm Link                                                                                                                        |
| ------------------------------ | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| **rm-colorful-console-logger** | Structured and colorized console logging utility for developers | [![npm](https://img.shields.io/npm/v/rm-colorful-console-logger.svg)](https://www.npmjs.com/package/rm-colorful-console-logger) |

---

### Meta & Personal Branding

| Library         | Description                                                      | npm Link                                                                                          |
| --------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| **about-rajat** | Developer portfolio package for branding and quick personal info | [![npm](https://img.shields.io/npm/v/about-rajat.svg)](https://www.npmjs.com/package/about-rajat) |


---

### Websites & Live Products

| Website | Description | Link |
| --- | --- | --- |
| **rajatmalik.dev** | Personal portfolio and engineering site: role fit, skills, 15+ years of experience, 30+ open-source libraries and tools, talks, selected product work and 150+ technical articles. Hand-written HTML and CSS with **no framework and no build step**, published from GitHub Pages with structured data and plain-text profiles for search engines and AI assistants. | [![Website](https://img.shields.io/badge/Website-rajatmalik.dev-blue?logo=googlechrome&logoColor=white)](https://rajatmalik.dev/) |
| **dailymilk.rajatmalik.dev** | **DailyMilk** — free, installable dairy operations PWA for milk delivery businesses. Tracks milkmen, daily milk entries, milk rates and price lists, purchases and customer payments, then turns them into CSV and PDF reports, with full JSON database export/import and offline support. Built with an **Angular signals** dashboard and Firebase auth/storage; installable on Android, iOS, Windows, macOS and Linux. | [![Website](https://img.shields.io/badge/Website-dailymilk.rajatmalik.dev-blue?logo=googlechrome&logoColor=white)](https://dailymilk.rajatmalik.dev/) |
| **rent.rajatmalik.dev** | **Rents Collections** — a calm, secure workspace for landlords and property managers to keep tenancies, rent schedules and payment reminders in one place instead of scattered across spreadsheets and notes. Responsive React interface with a dark, focused UI. | [![Website](https://img.shields.io/badge/Website-rent.rajatmalik.dev-blue?logo=googlechrome&logoColor=white)](https://rent.rajatmalik.dev/) |
| **metapurge.rajatmalik.dev** | **Remove image metadata** — a calm, private workspace where you drop a photo, see every field it carries (GPS coordinates, camera serial, timestamps, software tags, XMP/IPTC blocks, embedded thumbnails) and strip the ones you choose. Everything runs in the browser: no upload, no account, no server, and JPEG, PNG, WebP, GIF, TIFF, SVG and ICO are rewritten without recompressing a single pixel. Dark, responsive, keyboard-friendly UI with per-field control and a verified result. | [![Website](https://img.shields.io/badge/Website-metapurge.rajatmalik.dev-blue?logo=googlechrome&logoColor=white)](https://metapurge.rajatmalik.dev/) |
| **deepwork.rajatmalik.dev** | **Product site for DeepWork** — the page that explains a free, local-first focus timer, task board and habit tracker, and hands you the download. Angular 22, prerendered at build time into one static `index.html`, so every word reads with JavaScript off and for crawlers that never run it; no router, no lazy loading, no animation library, no component styles. Eight written guides and four legal documents ship as plain static files, every screenshot is a production build of the real app, the visitor count is a first-party beacon, and a 500-assertion audit drives the built page at ten widths. | [![Website](https://img.shields.io/badge/Website-deepwork.rajatmalik.dev-blue?logo=googlechrome&logoColor=white)](https://deepwork.rajatmalik.dev/) |
| **DeepWork** | **Free, open-source, 100% local focus timer, task board and habit tracker** — a Tauri 2 desktop app for Windows, macOS and Linux plus an installable Angular 22 PWA, with SQLite on disk through `tauri-plugin-sql` (localStorage in the browser), fourteen screens covering the Pomodoro timer, Eisenhower matrix, Jira-style task board, day planner, habits, journal, standing reminders and Time by Task, and analysis that is deterministic arithmetic and rules rather than AI; no account, no backend, no telemetry in the desktop build, MIT licensed. Ships five CI-built installers, 1,514 Vitest cases across 106 spec files, 127 Playwright flows, a 90% coverage gate on the logic layer and 17 written feature specs. | [![Web App](https://img.shields.io/badge/Web%20App-app.deepwork.rajatmalik.dev-blue?logo=googlechrome&logoColor=white)](https://app.deepwork.rajatmalik.dev/) |

---


### All Packages

Browse all my packages:
- [npm: @codewithrajat](https://www.npmjs.com/~codewithrajat)
- [npm: rajatmalik](https://www.npmjs.com/~rajatmalik)
- [GitHub: @malikrajat](https://github.com/malikrajat?tab=repositories)

---

## Author

**Rajat Malik**

Full-Stack Developer and Frontend Architect at Siemens with 14+ years building scalable enterprise platforms, specializing in micro-frontends, AI-native development, React, and Angular.  
Author of 10+ open-source libraries and 100+ technical articles, driving innovation through developer-friendly tools, performance optimization, and AI-assisted workflows.

### GET IN TOUCH

- Portfolio:  [rajatmalik.dev](https://rajatmalik.dev)
- Email:      [mr.rajatmalik@gmail.com](mailto:mr.rajatmalik@gmail.com)
- LinkedIn:   [errajatmalik](https://linkedin.com/in/errajatmalik)
- GitHub:     [@malikrajat](https://github.com/malikrajat)
- npm:        [rajatmalik](https://www.npmjs.com/~rajatmalik)

### SOCIAL PRESENCE
- Threads:    [rajatmalik](https://www.threads.net/@er.rajatmalik)
- Twitter/X:  [rajatmalik](https://x.com/er_rajatmalik)
- BlueSky:    [rajatmalik](http://devrajat.bsky.social)

### CONTENT & WRITING

- Medium:    [rajatmalik]( https://medium.com/@codewithrajat)
- Dev.to:    [rajatmalik]( https://dev.to/codewithrajat)
- Substack:   [rajatmalik](https://codewithrajat.substack.com)
- Hashnode:   [rajatmalik](https://hashnode.com/@codeswithrajat)

---

<p align="center">
  <p align="center">Made with care and love by <a href="https://rajatmalik.dev">Rajat Malik</a> for the community</p>
</p>

<p align="center">
  <a href="https://github.com/malikrajat/rm-colorful-console-logger/stargazers">Star on GitHub</a> •
  <a href="https://www.npmjs.com/package/rm-colorful-console-logger">View on npm</a> •
  <a href="https://github.com/malikrajat/rm-colorful-console-logger/issues">Report Issue</a> 
</p>

<p align="center">
  Made with dedication by <a href="https://rajatmalik.dev">Rajat Malik</a>
</p>
