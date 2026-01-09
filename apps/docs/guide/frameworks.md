# Frameworks

Integrate Strato CSS with your favorite JavaScript framework.

## React

### Installation

```bash
pnpm add @strato-css/react
pnpm add -D @strato-css/core @strato-css/preset-base @strato-css/vite
```

### Setup

Wrap your app with the `StratoProvider`:

```tsx
// main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { StratoProvider } from '@strato-css/react';
import App from './App';
import '@strato-css/vite/client';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <StratoProvider>
      <App />
    </StratoProvider>
  </React.StrictMode>
);
```

### Hooks

#### useStrato

Generate class names from utilities:

```tsx
import { useStrato } from '@strato-css/react';

function Button({ children }) {
  const className = useStrato('px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors');

  return (
    <button className={className()}>
      {children}
    </button>
  );
}
```

#### useStratoTheme

Access theme values:

```tsx
import { useStratoTheme } from '@strato-css/react';

function ThemedComponent() {
  const theme = useStratoTheme();

  return (
    <div style={{ color: theme.colors.primary }}>
      Primary color
    </div>
  );
}
```

#### useStratoStyle

Generate inline styles:

```tsx
import { useStratoStyle } from '@strato-css/react';

function InlineStyleComponent() {
  const style = useStratoStyle('flex items-center gap-4 p-6 bg-white rounded-lg');

  return <div style={style}>Content</div>;
}
```

#### useStratoClasses

Merge and conditionally apply classes:

```tsx
import { useStratoClasses } from '@strato-css/react';

function ConditionalButton({ isActive, disabled }) {
  const className = useStratoClasses(
    'px-4 py-2 rounded-lg transition-colors',
    isActive && 'bg-blue-500 text-white',
    disabled && 'opacity-50 cursor-not-allowed'
  );

  return <button className={className}>Click me</button>;
}
```

### Complete Example

```tsx
import { useStrato, useStratoClasses } from '@strato-css/react';

function Card({ title, description, image }) {
  const cardClass = useStrato('bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden');
  const imageClass = useStrato('w-full h-48 object-cover');
  const contentClass = useStrato('p-6');
  const titleClass = useStrato('text-xl font-bold text-gray-900 dark:text-white mb-2');
  const descClass = useStrato('text-gray-600 dark:text-gray-300');
  const buttonClass = useStratoClasses(
    'mt-4 px-4 py-2 rounded-lg font-medium transition-colors',
    'bg-blue-500 text-white hover:bg-blue-600'
  );

  return (
    <div className={cardClass()}>
      {image && <img src={image} alt={title} className={imageClass()} />}
      <div className={contentClass()}>
        <h3 className={titleClass()}>{title}</h3>
        <p className={descClass()}>{description}</p>
        <button className={buttonClass()}>Learn More</button>
      </div>
    </div>
  );
}
```

## Vue

### Installation

```bash
pnpm add @strato-css/vue
pnpm add -D @strato-css/core @strato-css/preset-base @strato-css/vite
```

### Setup

Install the plugin:

```typescript
// main.ts
import { createApp } from 'vue';
import { StratoPlugin } from '@strato-css/vue';
import App from './App.vue';
import '@strato-css/vite/client';

const app = createApp(App);
app.use(StratoPlugin, {
  // Strato CSS config options
});
app.mount('#app');
```

### Directive

Use the `v-strato` directive:

```vue
<template>
  <button v-strato="'px-4 py-2 bg-blue-500 text-white rounded-lg'">
    Click me
  </button>
</template>
```

### Composables

#### useStrato

Generate reactive class names:

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { useStrato } from '@strato-css/vue';

const utilities = ref('px-4 py-2 bg-blue-500 text-white rounded-lg');
const className = useStrato(utilities);
</script>

<template>
  <button :class="className">
    Click me
  </button>
</template>
```

#### useStratoTheme

Access theme values:

```vue
<script setup lang="ts">
import { useStratoTheme } from '@strato-css/vue';

const theme = useStratoTheme();
</script>

<template>
  <div :style="{ color: theme.colors.primary }">
    Primary color
  </div>
</template>
```

### Complete Example

```vue
<script setup lang="ts">
import { ref, computed } from 'vue';
import { useStrato } from '@strato-css/vue';

const props = defineProps<{
  title: string;
  description: string;
  image?: string;
}>();

const cardClass = useStrato('bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden');
const contentClass = useStrato('p-6');
const titleClass = useStrato('text-xl font-bold text-gray-900 dark:text-white mb-2');
const descClass = useStrato('text-gray-600 dark:text-gray-300');
const buttonClass = useStrato('mt-4 px-4 py-2 rounded-lg font-medium bg-blue-500 text-white hover:bg-blue-600 transition-colors');
</script>

<template>
  <div :class="cardClass">
    <img v-if="image" :src="image" :alt="title" class="w-full h-48 object-cover" />
    <div :class="contentClass">
      <h3 :class="titleClass">{{ title }}</h3>
      <p :class="descClass">{{ description }}</p>
      <button :class="buttonClass">Learn More</button>
    </div>
  </div>
</template>
```

## Svelte

### Installation

```bash
pnpm add @strato-css/svelte
pnpm add -D @strato-css/core @strato-css/preset-base @strato-css/vite
```

### Setup

Import the action:

```svelte
<!-- App.svelte -->
<script lang="ts">
  import { strato } from '@strato-css/svelte';
  import '@strato-css/vite/client';
</script>

<button use:strato="px-4 py-2 bg-blue-500 text-white rounded-lg">
  Click me
</button>
```

### Dynamic Classes

```svelte
<script lang="ts">
  import { strato } from '@strato-css/svelte';

  let utilities = 'px-4 py-2 bg-blue-500 text-white rounded-lg';
</script>

<button use:strato={utilities}>
  Click me
</button>
```

### Complete Example

```svelte
<script lang="ts">
  import { strato } from '@strato-css/svelte';

  export let title: string;
  export let description: string;
  export let image: string | undefined = undefined;

  const cardUtilities = 'bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden';
  const contentUtilities = 'p-6';
  const titleUtilities = 'text-xl font-bold text-gray-900 dark:text-white mb-2';
  const descUtilities = 'text-gray-600 dark:text-gray-300';
  const buttonUtilities = 'mt-4 px-4 py-2 rounded-lg font-medium bg-blue-500 text-white hover:bg-blue-600 transition-colors';
</script>

<div use:strato={cardUtilities}>
  {#if image}
    <img src={image} alt={title} class="w-full h-48 object-cover" />
  {/if}
  <div use:strato={contentUtilities}>
    <h3 use:strato={titleUtilities}>{title}</h3>
    <p use:strato={descUtilities}>{description}</p>
    <button use:strato={buttonUtilities}>Learn More</button>
  </div>
</div>
```

## Solid

### Installation

```bash
pnpm add @strato-css/solid
pnpm add -D @strato-css/core @strato-css/preset-base @strato-css/vite
```

### Setup

Use the directive or hooks:

```tsx
// index.tsx
import { render } from 'solid-js/web';
import { StratoProvider } from '@strato-css/solid';
import App from './App';
import '@strato-css/vite/client';

render(() => (
  <StratoProvider>
    <App />
  </StratoProvider>
), document.getElementById('root')!);
```

### Directive

```tsx
import { strato } from '@strato-css/solid';

function Button() {
  return (
    <button use:strato="px-4 py-2 bg-blue-500 text-white rounded-lg">
      Click me
    </button>
  );
}
```

### Hooks

#### useStrato

Generate reactive class names:

```tsx
import { useStrato } from '@strato-css/solid';

function Button() {
  const className = useStrato('px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors');

  return (
    <button class={className()}>
      Click me
    </button>
  );
}
```

#### useStratoTheme

Access theme values:

```tsx
import { useStratoTheme } from '@strato-css/solid';

function ThemedComponent() {
  const theme = useStratoTheme();

  return (
    <div style={{ color: theme().colors.primary }}>
      Primary color
    </div>
  );
}
```

### Complete Example

```tsx
import { useStrato } from '@strato-css/solid';

function Card(props: { title: string; description: string; image?: string }) {
  const cardClass = useStrato('bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden');
  const contentClass = useStrato('p-6');
  const titleClass = useStrato('text-xl font-bold text-gray-900 dark:text-white mb-2');
  const descClass = useStrato('text-gray-600 dark:text-gray-300');
  const buttonClass = useStrato('mt-4 px-4 py-2 rounded-lg font-medium bg-blue-500 text-white hover:bg-blue-600 transition-colors');

  return (
    <div class={cardClass()}>
      {props.image && <img src={props.image} alt={props.title} class="w-full h-48 object-cover" />}
      <div class={contentClass()}>
        <h3 class={titleClass()}>{props.title}</h3>
        <p class={descClass()}>{props.description}</p>
        <button class={buttonClass()}>Learn More</button>
      </div>
    </div>
  );
}
```

## Choosing a Framework

| Feature | React | Vue | Svelte | Solid |
|---------|-------|-----|--------|-------|
| **Bundle Size** | ⭐️⭐️⭐️ | ⭐️⭐️⭐️⭐️ | ⭐️⭐️⭐️⭐️⭐️ | ⭐️⭐️⭐️⭐️⭐️ |
| **Performance** | ⭐️⭐️⭐️ | ⭐️⭐️⭐️⭐️ | ⭐️⭐️⭐️⭐️⭐️ | ⭐️⭐️⭐️⭐️⭐️ |
| **Ecosystem** | ⭐️⭐️⭐️⭐️⭐️ | ⭐️⭐️⭐️⭐️ | ⭐️⭐️⭐️ | ⭐️⭐️⭐️ |
| **Learning Curve** | ⭐️⭐️⭐️ | ⭐️⭐️⭐️⭐️ | ⭐️⭐️⭐️⭐️ | ⭐️⭐️⭐️ |
| **TypeScript** | ⭐️⭐️⭐️⭐️⭐️ | ⭐️⭐️⭐️⭐️ | ⭐️⭐️⭐️⭐️ | ⭐️⭐️⭐️⭐️⭐️ |

## SSR Support

All framework integrations support Server-Side Rendering:

### React (Next.js)

```tsx
import { StratoProvider } from '@strato-css/react';

export default function App({ Component, pageProps }) {
  return (
    <StratoProvider>
      <Component {...pageProps} />
    </StratoProvider>
  );
}
```

### Vue (Nuxt)

```typescript
// plugins/strato.client.ts
import { StratoPlugin } from '@strato-css/vue';

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(StratoPlugin);
});
```

### Svelte (SvelteKit)

```svelte
<!-- +layout.svelte -->
<script>
  import '@strato-css/vite/client';
</script>

<slot />
```

### Solid (SolidStart)

```tsx
// root.tsx
import { StratoProvider } from '@strato-css/solid';

export default function Root() {
  return (
    <StratoProvider>
      <Routes />
    </StratoProvider>
  );
}
```

## Best Practices

### 1. Use Framework Integrations

```tsx
// Good - framework integration
const className = useStrato('flex items-center gap-4');

// Works - but no SSR/optimization
const className = 'flex items-center gap-4';
```

### 2. Memoize Class Names

```tsx
// Good - memoized
const buttonClass = useStrato('px-4 py-2 bg-blue-500 text-white rounded-lg');
return <button className={buttonClass()}>Click</button>;

// Avoid - re-renders
return <button className={useStrato('px-4 py-2 bg-blue-500 text-white rounded-lg')()}>Click</button>;
```

### 3. Combine with Shortcuts

```tsx
// Best - use shortcuts with framework hooks
const cardClass = useStrato('card'); // Shortcut defined in config
```

## Next Steps

- [Build Tools](/guide/build-tools) - Build tool integrations
- [Configuration](/guide/configuration) - Configure your setup
- [CLI](/guide/cli) - Command-line interface

---

<Callout type="tip">
  **Pro Tip**: Each framework integration provides idiomatic APIs for that framework. Use hooks in React, composables in Vue, actions in Svelte, and reactive functions in Solid for the best developer experience.
</Callout>
