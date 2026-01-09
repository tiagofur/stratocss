# Quick Start

Get up and running with Strato CSS in minutes.

## 1. Create a New Project

### Using Vite (Recommended)

```bash
# Create Vite project
pnpm create vite my-app --template react-ts

# Navigate to project
cd my-app

# Install dependencies
pnpm install
```

### Using Next.js

```bash
# Create Next.js project
pnpm create next-app my-app --typescript

# Navigate to project
cd my-app
```

### Using Vue

```bash
# Create Vue project
pnpm create vue@latest my-app

# Navigate to project
cd my-app
```

## 2. Install Strato CSS

```bash
# Install core package
pnpm add -D @strato-css/core

# Install preset
pnpm add -D @strato-css/preset-base

# Install Vite plugin (if using Vite)
pnpm add -D @strato-css/vite

# Or install framework integration
# React
pnpm add @strato-css/react

# Vue
pnpm add @strato-css/vue

# Svelte
pnpm add @strato-css/svelte

# Solid
pnpm add @strato-css/solid
```

## 3. Configure

### Create Configuration File

Create `strato.config.js` in your project root:

```javascript
// strato.config.js
export default {
  presets: [
    require('@strato-css/preset-base')
  ],
  theme: {
    colors: {
      primary: '#3b82f6',
      secondary: '#8b5cf6'
    }
  }
};
```

### Configure Vite (if using Vite)

Update `vite.config.ts`:

```typescript
import { defineConfig } from 'vite';
import strato from '@strato-css/vite';

export default defineConfig({
  plugins: [strato()]
});
```

### Import in Entry File

```typescript
// main.tsx (React)
import '@strato-css/vite/client';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

```typescript
// main.ts (Vue)
import '@strato-css/vite/client';
import { createApp } from 'vue';
import App from './App.vue';

createApp(App).mount('#app');
```

## 4. Start Building

Replace your main component with this example:

### React

```tsx
// App.tsx
import { useStrato } from '@strato-css/react';

function App() {
  const cardClass = useStrato('max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg');
  const titleClass = useStrato('text-2xl font-bold text-gray-900 mb-4');
  const textClass = useStrato('text-gray-600 mb-6');
  const buttonClass = useStrato('px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors');

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className={cardClass}>
        <h1 className={titleClass}>Welcome to Strato CSS!</h1>
        <p className={textClass}>
          Build beautiful designs with utility classes.
        </p>
        <button className={buttonClass}>
          Get Started
        </button>
      </div>
    </div>
  );
}

export default App;
```

### Vue

```vue
<!-- App.vue -->
<script setup lang="ts">
import { useStrato } from '@strato-css/vue';

const cardClass = useStrato('max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg');
const titleClass = useStrato('text-2xl font-bold text-gray-900 mb-4');
const textClass = useStrato('text-gray-600 mb-6');
const buttonClass = useStrato('px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors');
</script>

<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center p-4">
    <div :class="cardClass">
      <h1 :class="titleClass">Welcome to Strato CSS!</h1>
      <p :class="textClass">
        Build beautiful designs with utility classes.
      </p>
      <button :class="buttonClass">
        Get Started
      </button>
    </div>
  </div>
</template>
```

### Svelte

```svelte
<!-- App.svelte -->
<script lang="ts">
  import { strato } from '@strato-css/svelte';
</script>

<div class="min-h-screen bg-gray-100 flex items-center justify-center p-4">
  <div
    use:strato="max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg"
  >
    <h1 use:strato="text-2xl font-bold text-gray-900 mb-4">
      Welcome to Strato CSS!
    </h1>
    <p use:strato="text-gray-600 mb-6">
      Build beautiful designs with utility classes.
    </p>
    <button use:strato="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
      Get Started
    </button>
  </div>
</div>
```

### Solid

```tsx
// App.tsx
import { useStrato } from '@strato-css/solid';

function App() {
  const cardClass = useStrato('max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg');
  const titleClass = useStrato('text-2xl font-bold text-gray-900 mb-4');
  const textClass = useStrato('text-gray-600 mb-6');
  const buttonClass = useStrato('px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors');

  return (
    <div class="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div class={cardClass()}>
        <h1 class={titleClass()}>Welcome to Strato CSS!</h1>
        <p class={textClass()}>
          Build beautiful designs with utility classes.
        </p>
        <button class={buttonClass()}>
          Get Started
        </button>
      </div>
    </div>
  );
}

export default App;
```

## 5. Run Development Server

```bash
pnpm dev
```

Open your browser to `http://localhost:5173` (or the port shown in terminal).

You should see a beautifully styled card component!

## Common Patterns

### Responsive Design

```html
<div class="p-4 md:p-6 lg:p-8">
  Responsive padding
</div>
```

### Dark Mode

```html
<div class="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
  Adapts to dark mode
</div>
```

### Hover States

```html
<button class="bg-blue-500 hover:bg-blue-700 transition-colors">
  Hover me
</button>
```

### Flexbox Layouts

```html
<div class="flex items-center justify-between gap-4">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>
```

### Grid Layouts

```html
<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>
```

## What's Next?

- [Configuration](/guide/configuration) - Customize your setup
- [Utility-First](/guide/utility-first) - Learn the philosophy
- [Responsive Design](/guide/responsive) - Build responsive layouts
- [Dark Mode](/guide/dark-mode) - Add dark mode support
- [States](/guide/states) - Handle hover, focus, and more

## Live Examples

Explore these interactive examples:

- [Card Component](/examples/card) - Common card pattern
- [Navbar](/examples/navbar) - Responsive navigation
- [Form](/examples/form) - Form styling
- [Modal](/examples/modal) - Modal dialog

---

<Callout type="tip">
  **Pro Tip**: Use the browser DevTools to inspect the generated CSS. You'll see exactly what utilities are being applied!
</Callout>
