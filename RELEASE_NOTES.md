# [0.1.0] - 2026-01-09

### Added

#### Core Framework
- 🎉 Initial release of Strato CSS - Utility-first CSS framework built on UnoCSS
- ✨ Core engine with JIT compilation
- 🎨 145+ base utilities (spacing, layout, colors, typography, borders, flexbox, grid)
- 🌈 Default theme with design tokens (colors, spacing, typography, breakpoints)
- 🔧 Responsive variants (sm, md, lg, xl, 2xl)
- 🌙 Dark mode support (class and media strategies)
- ⚡ State variants (hover, focus, active, disabled, group-hover, peer-checked)
- 📦 Shortcuts system for component abstractions
- 🔌 Custom rules support with regex matchers
- 🎭 Variant system for extending functionality

#### Presets
- `@strato-css/preset-base` - Tailwind-compatible base preset
- `@strato-css/preset-advanced` - Advanced utilities preset
  - 150+ animation utilities (spin, pulse, bounce, fade, slide, scale, shake, wiggle, heartbeat, flip)
  - 100+ transform utilities (scale, rotate, translate, skew)
  - 50+ backdrop filter utilities (blur, brightness, contrast, grayscale, invert, saturate, sepia)
  - 50+ table utilities (layout, borders, captions)

#### Build Tool Integrations
- `@strato-css/vite` - Vite plugin with HMR support
- `@strato-css/webpack` - Webpack plugin with watch mode
- `@strato-css/postcss` - PostCSS plugin

#### Framework Integrations
- `@strato-css/react` - React integration with hooks (useStrato, useStratoTheme, useStratoStyle, useStratoClasses, StratoProvider)
- `@strato-css/vue` - Vue integration with plugin and composable (StratoPlugin, v-strato directive, useStrato, useStratoTheme)
- `@strato-css/svelte` - Svelte integration with action (strato action)
- `@strato-css/solid` - Solid.js integration with hooks and directive (useStrato, useStratoTheme, strato directive)

#### CLI
- `@strato-css/cli` - Command-line interface
  - `strato build` - Compile CSS to file
  - `strato inspect` - Inspect utilities and see generated CSS
  - `strato init` - Initialize new Strato CSS project
  - `strato version` - Show version information

#### Documentation
- VitePress documentation site
- 17 comprehensive guides
  - Getting Started (introduction, installation, quick-start, configuration)
  - Core Concepts (utility-first, responsive, dark-mode, states)
  - Customization (theme, rules, shortcuts, presets)
  - Integrations (build-tools, frameworks, CLI)
- Utilities reference documentation
- Presets documentation
- CLI reference
- 150+ code examples

#### Playground
- Interactive playground with CodeMirror 6
- Live preview with isolated iframe
- URL state sharing
- Dark mode support
- Responsive split-pane layout
- Export functionality

#### Developer Experience
- TypeScript strict mode throughout
- ESLint configurations
- Prettier formatting
- Vitest testing framework
- Turbo for build orchestration
- Changesets for versioning
- Husky + lint-staged for pre-commit hooks

#### Quality & Tooling
- 8 quality check scripts
- Test coverage verification
- Bundle size analysis
- Linting, formatting, typechecking
- Documentation validation
- Accessibility audit
- Performance benchmarks

### Features

#### Utility-First Approach
- Build custom designs without leaving HTML
- No context switching between HTML and CSS
- No naming things
- Responsive design built-in
- Pseudo-class variants
- Consistent design system

#### Performance
- On-demand compilation - only generates CSS you use
- Tiny bundle size - core engine is ~10KB gzipped
- Instant HMR in Vite
- Fast builds with Turborepo

#### Developer Experience
- CLI tool for common tasks
- Framework integrations with idiomatic APIs
- Comprehensive documentation
- Interactive playground
- TypeScript support with autocomplete

### Architecture

#### Monorepo Structure
- pnpm workspace with Turborepo
- 12 packages
- TypeScript project references
- Shared configurations via @strato-css/config

#### Packages
- `@strato-css/core` - Core engine
- `@strato-css/preset-base` - Base preset
- `@strato-css/preset-advanced` - Advanced preset
- `@strato-css/vite` - Vite integration
- `@strato-css/webpack` - Webpack integration
- `@strato-css/postcss` - PostCSS plugin
- `@strato-css/cli` - CLI tool
- `@strato-css/react` - React integration
- `@strato-css/vue` - Vue integration
- `@strato-css/svelte` - Svelte integration
- `@strato-css/solid` - Solid.js integration
- `@strato-css/docs` - Documentation site
- `@strato-css/playground` - Playground app

### Technical Details

- **Build**: pnpm workspace + Turborepo
- **Core**: UnoCSS engine
- **Language**: TypeScript 5.3+
- **Testing**: Vitest with 80%+ coverage goal
- **Docs**: VitePress
- **Bundler**: tsup (esbuild-based)
- **Versioning**: Changesets

### Compatibility

- **Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Node.js**: 18.0+
- **pnpm**: 8.0+
- **Frameworks**: React, Vue, Svelte, Solid
- **Build Tools**: Vite, Webpack, PostCSS

### Documentation

- [Getting Started](https://stratocss.dev/guide/introduction)
- [Installation](https://stratocss.dev/guide/installation)
- [Configuration](https://stratocss.dev/guide/configuration)
- [Utilities](https://stratocss.dev/utilities/spacing)
- [Presets](https://stratocss.dev/presets/preset-base)
- [CLI](https://stratocss.dev/cli/overview)

### Acknowledgments

Built on top of [UnoCSS](https://unocss.dev/) by Anthony Fu.
Inspired by [Tailwind CSS](https://tailwindcss.com/) by Adam Wathan.

### License

MIT License - see LICENSE file for details

---

## Links

- **Documentation**: https://stratocss.dev
- **GitHub**: https://github.com/stratocss/stratocss
- **npm**: https://www.npmjs.com/package/@strato-css/core

## Quick Start

\`\`\`bash
# Install
pnpm add @strato-css/core

# Initialize
strato init

# Build CSS
strato build
\`\`\`

## Example

\`\`\`html
<div class="flex items-center justify-center min-h-screen bg-gray-100">
  <div class="bg-white rounded-lg shadow-lg p-8 max-w-md">
    <h1 class="text-3xl font-bold text-gray-900 mb-4">
      Hello, Strato CSS!
    </h1>
    <p class="text-gray-600 mb-6">
      Build beautiful designs with utility classes.
    </p>
    <button class="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
      Get Started
    </button>
  </div>
</div>
\`\`\`

## What's Next?

We're actively working on:
- More presets and utilities
- Additional framework integrations
- Performance optimizations
- Enhanced documentation
- Community examples

Join us in building the future of utility-first CSS! 🚀
