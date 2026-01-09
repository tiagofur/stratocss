# Installation

Get Strato CSS installed in your project with just a few steps.

## Prerequisites

- **Node.js** 18.0 or higher
- **pnpm** 8.0 or higher (recommended) or npm/yarn

## Install Core Package

```bash
# Using pnpm (recommended)
pnpm add -D @strato-css/core

# Using npm
npm install -D @strato-css/core

# Using yarn
yarn add -D @strato-css/core
```

## Integration Options

Strato CSS supports multiple build tools and frameworks. Choose the one that matches your setup:

### Vite

Install the Vite plugin:

```bash
pnpm add -D @strato-css/vite
```

Create or update `vite.config.ts`:

```typescript
import { defineConfig } from 'vite';
import strato from '@strato-css/vite';

export default defineConfig({
  plugins: [
    strato({
      // Options (optional)
      theme: {
        colors: {
          primary: '#3b82f6'
        }
      }
    })
  ]
});
```

Import Strato CSS in your main entry file:

```typescript
// main.ts or main.jsx
import '@strato-css/vite/client';
```

### Webpack

Install the Webpack plugin:

```bash
pnpm add -D @strato-css/webpack
```

Add to your webpack config:

```javascript
const StratoCSSWebpackPlugin = require('@strato-css/webpack').default;

module.exports = {
  plugins: [
    new StratoCSSWebpackPlugin({
      // Options (optional)
      theme: {
        colors: {
          primary: '#3b82f6'
        }
      }
    })
  ]
};
```

Import in your entry file:

```javascript
import '@strato-css/webpack/client';
```

### PostCSS

Install the PostCSS plugin:

```bash
pnpm add -D @strato-css/postcss
```

Create or update `postcss.config.js`:

```javascript
module.exports = {
  plugins: {
    '@strato-css/postcss': {
      // Options (optional)
      theme: {
        colors: {
          primary: '#3b82f6'
        }
      }
    }
  }
};
```

Import in your CSS:

```css
/* main.css */
@strato-css;
```

## Framework Integrations

### React

Install the React integration:

```bash
pnpm add @strato-css/react
```

Wrap your app with the provider:

```tsx
// App.tsx
import { StratoProvider } from '@strato-css/react';

function App() {
  return (
    <StratoProvider>
      {/* Your app */}
    </StratoProvider>
  );
}
```

Use React hooks:

```tsx
import { useStrato } from '@strato-css/react';

function Button({ children }) {
  const className = useStrato('px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600');
  return <button className={className}>{children}</button>;
}
```

### Vue

Install the Vue integration:

```bash
pnpm add @strato-css/vue
```

Install the plugin:

```typescript
// main.ts
import { createApp } from 'vue';
import { StratoPlugin } from '@strato-css/vue';
import App from './App.vue';

const app = createApp(App);
app.use(StratoPlugin);
app.mount('#app');
```

Use the directive or composable:

```vue
<template>
  <!-- Using directive -->
  <button v-strato="'px-4 py-2 bg-blue-500 text-white rounded'">
    Click me
  </button>

  <!-- Using composable -->
  <button :class="className">
    Click me
  </button>
</template>

<script setup lang="ts">
import { useStrato } from '@strato-css/vue';

const className = useStrato('px-4 py-2 bg-blue-500 text-white rounded');
</script>
```

### Svelte

Install the Svelte integration:

```bash
pnpm add @strato-css/svelte
```

Use the action:

```svelte
<script>
  import { strato } from '@strato-css/svelte';

  let utilities = 'px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600';
</script>

<button use:strato={utilities}>
  Click me
</button>
```

### Solid

Install the Solid integration:

```bash
pnpm add @strato-css/solid
```

Use the directive or hooks:

```tsx
import { strato, useStrato } from '@strato-css/solid';

function Button() {
  const className = useStrato('px-4 py-2 bg-blue-500 text-white rounded');

  return (
    <button use:strato={className}>
      Click me
    </button>
  );
}
```

## CLI Installation

Install the CLI globally or locally:

```bash
# Global installation
pnpm add -g @strato-css/cli

# Local installation
pnpm add -D @strato-css/cli
```

Run CLI commands:

```bash
# Initialize a new project
strato init

# Build CSS
strato build

# Inspect utilities
strato inspect "flex items-center gap-4"

# Check version
strato version
```

## Presets

Strato CSS includes official presets for common use cases:

### Base Preset

The base preset includes Tailwind-compatible utilities:

```bash
pnpm add -D @strato-css/preset-base
```

```typescript
// strato.config.js
export default {
  presets: [
    require('@strato-css/preset-base')
  ]
};
```

### Advanced Preset

The advanced preset includes additional utilities:

```bash
pnpm add -D @strato-css/preset-advanced
```

```typescript
// strato.config.js
export default {
  presets: [
    require('@strato-css/preset-base'),
    require('@strato-css/preset-advanced')
  ]
};
```

## Configuration File

Create a `strato.config.js` file in your project root:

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
    },
    spacing: {
      '128': '32rem'
    }
  },
  shortcuts: {
    'btn': 'px-4 py-2 rounded font-medium transition-colors',
    'btn-primary': 'bg-primary text-white hover:bg-primary/90'
  }
};
```

## TypeScript Support

Strato CSS is built with TypeScript and includes type definitions.

```typescript
// strato.config.ts
import { defineConfig } from '@strato-css/core';

export default defineConfig({
  presets: [
    require('@strato-css/preset-base')
  ],
  theme: {
    colors: {
      primary: '#3b82f6'
    }
  }
});
```

## Verify Installation

Create a test HTML file:

```html
<div class="p-6 bg-blue-500 text-white rounded-lg">
  Strato CSS is working!
</div>
```

Run your dev server:

```bash
pnpm dev
```

If you see the styled content, Strato CSS is installed correctly!

## Next Steps

- [Quick Start](/guide/quick-start) - Build your first project
- [Configuration](/guide/configuration) - Customize your setup
- [Utilities](/utilities/spacing) - Explore all utilities

## Troubleshooting

### Utilities not working?

1. Check that you've imported the client entry file
2. Verify your build tool configuration
3. Check browser console for errors

### TypeScript errors?

```bash
# Install types
pnpm add -D @types/node
```

### Build errors?

```bash
# Clear cache and rebuild
rm -rf node_modules .cache
pnpm install
pnpm build
```

---

<Callout type="info">
  **Need help?** Join our [GitHub Discussions](https://github.com/stratocss/stratocss/discussions) for community support.
</Callout>
