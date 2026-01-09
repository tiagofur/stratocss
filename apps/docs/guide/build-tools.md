# Build Tools

Integrate Strato CSS with your preferred build tool.

## Vite

### Installation

```bash
pnpm add -D @strato-css/vite
```

### Configuration

```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import strato from '@strato-css/vite';

export default defineConfig({
  plugins: [
    strato({
      // Options
      configPath: './strato.config.js',
      include: [/\.vue$/, /\.vue\?vue/, /\.jsx$/, /\.tsx$/, /\.mdx$/],
      exclude: ['node_modules', 'dist'],
    })
  ]
});
```

### Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `configPath` | `string` | `'./strato.config.js'` | Path to config file |
| `include` | `RegExp[]` | `[/\.(vue|jsx|tsx|mdx)$/i]` | Files to scan |
| `exclude` | `string[]` | `['node_modules', 'dist']` | Files to ignore |

### Usage

```typescript
// main.ts or main.jsx
import '@strato-css/vite/client';
```

### Features

- **HMR Support**: Styles update instantly when you save
- **Fast Build**: On-demand compilation for dev speed
- **Optimized Production**: Minified CSS output for production
- **Virtual Module**: Automatic CSS injection via virtual module

## Webpack

### Installation

```bash
pnpm add -D @strato-css/webpack
```

### Configuration

```javascript
// webpack.config.js
const StratoCSSWebpackPlugin = require('@strato-css/webpack').default;

module.exports = {
  plugins: [
    new StratoCSSWebpackPlugin({
      // Options
      configPath: './strato.config.js',
      include: [/\.vue$/, /\.jsx$/, /\.tsx$/, /\.mdx$/],
      exclude: ['node_modules', 'dist'],
    })
  ]
};
```

### Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `configPath` | `string` | `'./strato.config.js'` | Path to config file |
| `include` | `RegExp[]` | `[/\.(vue|jsx|tsx|mdx)$/i]` | Files to scan |
| `exclude` | `string[]` | `['node_modules', 'dist']` | Files to ignore |

### Usage

```javascript
// main entry file
import '@strato-css/webpack/client';
```

### React with Webpack

```javascript
// webpack.config.js
module.exports = {
  module: {
    rules: [
      {
        test: /\.(js|jsx|ts|tsx)$/,
        exclude: /node_modules/,
        use: 'babel-loader',
      }
    ]
  },
  plugins: [
    new StratoCSSWebpackPlugin()
  ]
};
```

### Vue with Webpack

```javascript
// webpack.config.js
const { VueLoaderPlugin } = require('vue-loader');

module.exports = {
  module: {
    rules: [
      {
        test: /\.vue$/,
        loader: 'vue-loader',
      },
      {
        test: /\.js$/,
        loader: 'babel-loader',
      }
    ]
  },
  plugins: [
    new VueLoaderPlugin(),
    new StratoCSSWebpackPlugin()
  ]
};
```

## PostCSS

### Installation

```bash
pnpm add -D @strato-css/postcss
```

### Configuration

```javascript
// postcss.config.js
module.exports = {
  plugins: {
    '@strato-css/postcss': {
      // Options
      configPath: './strato.config.js',
      include: [/\.vue$/, /\.jsx$/, /\.tsx$/, /\.mdx$/],
      exclude: ['node_modules', 'dist'],
    }
  }
};
```

### Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `configPath` | `string` | `'./strato.config.js'` | Path to config file |
| `include` | `RegExp[]` | `[/\.(vue|jsx|tsx|mdx)$/i]` | Files to scan |
| `exclude` | `string[]` | `['node_modules', 'dist']` | Files to ignore |

### Usage

```css
/* main.css */
@strato-css;

/* Or with options */
@strato-css {
  config: './strato.config.js';
}
```

### With Other PostCSS Plugins

```javascript
// postcss.config.js
module.exports = {
  plugins: {
    '@strato-css/postcss': {},
    'autoprefixer': {},
    'cssnano': process.env.NODE_ENV === 'production' ? {} : false,
  }
};
```

## Next.js

### Installation

```bash
pnpm add -D @strato-css/core @strato-css/preset-base @strato-css/postcss
pnpm add @strato-css/react
```

### Configuration

```javascript
// next.config.js
module.exports = {
  reactStrictMode: true,
}
```

```javascript
// strato.config.js
export default {
  presets: [
    require('@strato-css/preset-base')
  ]
};
```

```javascript
// postcss.config.js
module.exports = {
  plugins: {
    '@strato-css/postcss': {}
  }
};
```

### Usage

```javascript
// pages/_app.js or app/layout.js
import '@strato-css/postcss/client';
import { StratoProvider } from '@strato-css/react';

export default function App({ Component, pageProps }) {
  return (
    <StratoProvider>
      <Component {...pageProps} />
    </StratoProvider>
  );
}
```

## Nuxt

### Installation

```bash
pnpm add -D @strato-css/core @strato-css/preset-base @strato-css/vite
pnpm add @strato-css/vue
```

### Configuration

```javascript
// nuxt.config.ts
export default defineNuxtConfig({
  modules: [],
  css: ['@strato-css/vite/client'],
  vite: {
    plugins: [
      stratoVite({
        // options
      })
    ]
  }
});
```

### Create Plugin

```javascript
// plugins/strato.client.js
import { StratoPlugin } from '@strato-css/vue';

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(StratoPlugin, {
    // config options
  });
});
```

## SvelteKit

### Installation

```bash
pnpm add -D @strato-css/core @strato-css/preset-base @strato-css/vite
pnpm add @strato-css/svelte
```

### Configuration

```javascript
// svelte.config.js
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import strato from '@strato-css/vite';

export default {
  preprocess: vitePreprocess(),
  kit: {
    adapter: '@sveltejs/adapter-auto',
  },
  // Add Vite plugin
  vitePlugin: {
    plugins: [strato()]
  }
};
```

### Usage

```javascript
// src/routes/+layout.js
import '@strato-css/vite/client';
```

```svelte
<!-- App.svelte -->
<script>
  import { strato } from '@strato-css/svelte';
</script>

<button use:strato="px-4 py-2 bg-blue-500 text-white rounded">
  Click me
</button>
```

## Astro

### Installation

```bash
pnpm add -D @strato-css/core @strato-css/preset-base
```

### Configuration

```javascript
// astro.config.mjs
import strato from '@strato-css/vite';

export default defineConfig({
  integrations: [],
  vite: {
    plugins: [
      strato({
        // options
      })
    ]
  }
});
```

### Usage

```javascript
// src/layouts/Layout.astro
---
import '@strato-css/vite/client';
---

<html>
  <head>
    <title>My Site</title>
  </head>
  <body>
    <slot />
  </body>
</html>
```

## Gatsby

### Installation

```bash
pnpm add -D @strato-css/core @strato-css/preset-base gatsby-plugin-postcss
pnpm add @strato-css/react
```

### Configuration

```javascript
// gatsby-config.js
module.exports = {
  plugins: [
    {
      resolve: `gatsby-plugin-postcss`,
      options: {
        postCssPlugins: [
          require('@strato-css/postcss')({
            // options
          })
        ],
      },
    },
  ],
};
```

```javascript
// postcss.config.js
module.exports = {
  plugins: [
    require('@strato-css/postcss')
  ]
};
```

### Usage

```javascript
// gatsby-browser.js & gatsby-ssr.js
import '@strato-css/postcss/client';
import { wrapRootElement } from '@strato-css/react';

export const wrapRootElement = wrapRootElement;
```

## Comparison

| Build Tool | Speed | HMR | Popularity | Recommendation |
|-----------|-------|-----|------------|----------------|
| **Vite** | ⚡️⚡️⚡️ | ⚡️⚡️⚡️ | ⭐️⭐️⭐️⭐️⭐️ | **Best** for new projects |
| **Webpack** | ⚡️ | ⚡️⚡️ | ⭐️⭐️⭐️⭐️ | Good for legacy projects |
| **PostCSS** | ⚡️⚡️ | ⚡️ | ⭐️⭐️⭐️ | Framework-agnostic |
| **Next.js** | ⚡️⚡️ | ⚡️⚡️ | ⭐️⭐️⭐️⭐️⭐️ | Best for React SSR |
| **Nuxt** | ⚡️⚡️ | ⚡️⚡️ | ⭐️⭐️⭐️⭐️ | Best for Vue SSR |
| **SvelteKit** | ⚡️⚡️⚡️ | ⚡️⚡️⚡️ | ⭐️⭐️⭐️ | Best for Svelte |
| **Astro** | ⚡️⚡️⚡️ | ⚡️⚡️⚡️ | ⭐️⭐️⭐️ | Best for content sites |
| **Gatsby** | ⚡️ | ⚡️ | ⭐️⭐️⭐️ | Best for data-driven sites |

## Best Practices

### 1. Choose the Right Tool

```bash
# New project? Use Vite
pnpm create vite my-app --template react-ts

# SSR needed? Use Next.js/Nuxt
pnpm create next-app my-app

# Content site? Use Astro
pnpm create astro my-app
```

### 2. Configure for Production

```javascript
// vite.config.ts
export default defineConfig({
  plugins: [
    strato({
      // Production optimization
      minify: true,
      // Scan all relevant files
      include: [/\.vue$/, /\.jsx$/, /\.tsx$/],
    })
  ]
});
```

### 3. Use Framework Integration

```javascript
// Best - use framework integration
import { useStrato } from '@strato-css/react';

// Works - but less DX
const className = 'flex items-center gap-4';
```

## Troubleshooting

### Styles Not Applying

1. Check you've imported the client file
2. Verify build tool configuration
3. Check browser console for errors

### HMR Not Working

```javascript
// Ensure HMR is enabled for dev
export default defineConfig({
  server: {
    hmr: true,
  },
  plugins: [strato()]
});
```

### Build Errors

```bash
# Clear cache and rebuild
rm -rf node_modules .cache dist
pnpm install
pnpm build
```

## Next Steps

- [Frameworks](/guide/frameworks) - Framework-specific integrations
- [CLI](/guide/cli) - Command-line interface
- [Configuration](/guide/configuration) - Configure your setup

---

<Callout type="tip">
  **Pro Tip**: Vite offers the best developer experience with Strato CSS. Its instant HMR and fast build times are perfect for utility-first CSS development.
</Callout>
