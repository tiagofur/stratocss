# 🚀 Strato CSS v0.1.0 - Initial Release!

We're excited to announce the first release of Strato CSS - a modern, utility-first CSS framework built on UnoCSS.

## What is Strato CSS?

Strato CSS provides a comprehensive set of utility classes for building custom designs without leaving your HTML. Built on top of UnoCSS, it offers:

- ⚡ **Fast** - Instant compilation with ~10KB gzipped core
- 🎨 **Flexible** - Custom themes, rules, and shortcuts
- 📱 **Responsive** - Mobile-first design utilities
- 🌙 **Dark Mode** - Built-in dark mode support
- 🔧 **Tooling** - CLI, Vite, Webpack, PostCSS integrations
- 🎯 **Framework Agnostic** - React, Vue, Svelte, Solid support

## What's New in v0.1.0

### Core Framework
- 145+ base utilities (spacing, layout, colors, typography, borders, flexbox, grid)
- Default theme with design tokens
- Responsive, dark mode, and state variants
- Custom rules and shortcuts support

### Presets
- `@strato-css/preset-base` - Tailwind-compatible base preset
- `@strato-css/preset-advanced` - 350+ advanced utilities

### Integrations
- Build tools: Vite, Webpack, PostCSS
- Frameworks: React, Vue, Svelte, Solid
- CLI tool for common tasks

### Documentation
- Comprehensive documentation site
- 17 guides with 150+ examples
- Interactive playground

## Installation

\`\`\`bash
pnpm add @strato-css/core
\`\`\`

## Quick Start

\`\`\`bash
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

## Links

- **Documentation**: https://stratocss.dev
- **GitHub**: https://github.com/stratocss/stratocss
- **npm**: https://www.npmjs.com/package/@strato-css/core

## Acknowledgments

Built on [UnoCSS](https://unocss.dev/) by Anthony Fu.
Inspired by [Tailwind CSS](https://tailwindcss.com/) by Adam Wathan.

## License

MIT License - see LICENSE file for details

---

Enjoy building with Strato CSS! 🎨
