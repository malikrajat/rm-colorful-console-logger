# 12 · Framework Integration

**Goal:** drop the logger into a real app without fighting the framework.

The library has no framework-specific code, no context provider and no plugin. Import it and call
it. The only decision is _where_ the one-time configuration lives.

## React

```ts
// src/logger.ts — configuration lives outside the component tree.
import { configureLogger } from 'rm-colorful-console-logger';

configureLogger({
  prefix: 'web',
  showTimestamp: import.meta.env.DEV,
  levels: { debug: import.meta.env.DEV, trace: false },
});
```

```tsx
// src/App.tsx
import { useEffect } from 'react';
import { error, success } from 'rm-colorful-console-logger';

export function App() {
  useEffect(() => {
    // Log inside an effect, never during render.
    success('app.mounted');
    return () => success('app.unmounted');
  }, []);

  return <button onClick={() => error('demo.failed', undefined, 'boom')}>Try it</button>;
}
```

Keep `console` calls out of the render body: React may render the same component more than once,
which multiplies your log lines.

## Next.js

```tsx
'use client';

import { debug } from 'rm-colorful-console-logger';

export function ClientWidget() {
  return <button onClick={() => debug('widget.clicked')}>Click</button>;
}
```

Server components and route handlers can import the same helpers — the library has no browser
globals at module scope:

```ts
// app/api/health/route.ts
import { info } from 'rm-colorful-console-logger';

export async function GET() {
  info('health.check');
  return Response.json({ ok: true });
}
```

Configure once per runtime (server entry and client entry) because a Next.js app runs in both.

## Vue 3

```vue
<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';
import { success, warn } from 'rm-colorful-console-logger';

onMounted(() => success('component.mounted'));
onUnmounted(() => warn('component.unmounted'));

function notify() {
  warn('demo.warning');
}
</script>

<template>
  <button @click="notify">Warn</button>
</template>
```

For Nuxt, configure in a client-only plugin (`plugins/logger.client.ts`).

## Angular

```ts
// src/app/logger.service.ts
import { Injectable } from '@angular/core';
import { debug, error, info, success, warn } from 'rm-colorful-console-logger';

@Injectable({ providedIn: 'root' })
export class LoggerService {
  public success(msg: string, ...rest: unknown[]): void {
    success(msg, undefined, ...rest);
  }

  public error(msg: string, ...rest: unknown[]): void {
    error(msg, undefined, ...rest);
  }

  public warn(msg: string, ...rest: unknown[]): void {
    warn(msg, undefined, ...rest);
  }

  public info(msg: string, ...rest: unknown[]): void {
    info(msg, undefined, ...rest);
  }

  public debug(msg: string, ...rest: unknown[]): void {
    debug(msg, undefined, ...rest);
  }
}
```

```ts
// main.ts — configure before bootstrap
import { configureLogger } from 'rm-colorful-console-logger';
import { environment } from './environments/environment';

configureLogger({
  prefix: 'ng',
  enabled: true,
  levels: { debug: !environment.production, trace: false },
});
```

Wrapping in an injectable service keeps components testable: swap the service in TestBed instead of
spying on `console`.

## Svelte / SvelteKit

```svelte
<script lang="ts">
  import { onMount } from 'svelte';
  import { debug } from 'rm-colorful-console-logger';

  onMount(() => debug('component.mounted'));
</script>

<button on:click={() => debug('button.clicked')}>Click</button>
```

Guard browser-only calls with `browser` from `$app/environment` if you configure inside a component.

## Node, Express and Fastify

```ts
// server.ts — configure at the very top, before anything can log.
import { configureLogger, error, info } from 'rm-colorful-console-logger';

configureLogger({
  prefix: 'api',
  showTimestamp: true,
  levels: { debug: process.env.LOG_LEVEL === 'debug', trace: false },
});

app.use((req, _res, next) => {
  info('http.request', undefined, req.method, req.url);
  next();
});

process.on('unhandledRejection', (reason) => {
  error('process.unhandledRejection', undefined, String(reason));
});
```

## Universal pattern

Wherever the framework puts its entry point, the shape is the same:

```
1. configure once, at the entry point
2. import the helpers directly in the modules that log
3. keep console calls out of render/reactive bodies
4. reset configuration between tests
```

## Related

- [Configuration Lifecycle](./09-configuration-lifecycle.md)
- [TypeScript Usage](./13-typescript-usage.md)
- [Runtime Support](../docs/runtime-support.md)
