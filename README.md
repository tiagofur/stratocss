# Strato CSS

![Strato CSS](https://img.shields.io/badge/strato--css-0.0.1-blue)
![License](https://img.shields.io/badge/license-MIT-green)

> Professional CSS framework built on UnoCSS with modern developer experience

Strato CSS is a utility-first CSS framework that provides a complete set of tools for building modern web applications. It offers:

- 🚀 **Fast** - Built on UnoCSS for instant compilation and tiny bundles
- 🎨 **Flexible** - Fully customizable theme system with design tokens
- 📦 **Type-Safe** - Written in TypeScript with full type definitions
- 🔌 **Framework Agnostic** - Works with React, Vue, Svelte, Solid, and vanilla JS
- 🛠️ **Developer Friendly** - CLI tool, ESLint plugin, and interactive playground

## Quick Start

### Installation

```bash
# With pnpm (recommended)
pnpm add @strato-css/vite

# With npm
npm install @strato-css/vite

# With yarn
yarn add @strato-css/vite
```

### Setup (Vite)

```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import strato from '@strato-css/vite';

export default defineConfig({
  plugins: [strato()]
});
```

### Usage

```html
<div class="flex items-center justify-center bg-primary text-white p-4 rounded-lg">
  Hello, Strato CSS!
</div>
```

## Features

### Core Engine

- ⚡ Instant compilation with UnoCSS
- 🎨 Design tokens for colors, spacing, typography
- 🔄 Variants for responsive, dark mode, and states
- 🎯 Shortcuts for component composition

### Presets

- **preset-base** - Tailwind-compatible utilities
- **preset-advanced** - Animation, backdrop filters, transforms

### Integrations

- **Vite** - Vite plugin with HMR
- **Webpack** - Webpack loader
- **PostCSS** - PostCSS plugin
- **CLI** - Command-line tool

### Framework Support

- ⚛️ React
- 💚 Vue
- 🔥 Svelte
- 💎 Solid.js

### Documentation

- 📚 Comprehensive documentation site
- 🎮 Interactive playground
- 💡 Live code examples
- 🔍 Full utility reference

## Packages

```
@strato-css/core           # Core engine
@strato-css/preset-base    # Base preset
@strato-css/preset-advanced # Advanced preset
@strato-css/vite           # Vite integration
@strato-css/webpack        # Webpack integration
@strato-css/postcss        # PostCSS plugin
@strato-css/cli            # CLI tool
@strato-css/react          # React integration
@strato-css/vue            # Vue integration
@strato-css/svelte         # Svelte integration
@strato-css/solid          # Solid.js integration
@strato-css/config         # Shared configurations
@strato-css/eslint-config  # ESLint plugin
```

## Documentation

Full documentation is available at [https://stratocss.dev](https://stratocss.dev)

## Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details.

## License

MIT © [Strato CSS Contributors](LICENSE)

## Acknowledgments

Built with ❤️ using:

- [UnoCSS](https://unocss.dev) - The core engine
- [Vite](https://vitejs.dev) - Build tool
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Vitest](https://vitest.dev/) - Testing framework
- [Turborepo](https://turbo.build/repo) - Monorepo management

---

Made with ❤️ by the Strato CSS team
