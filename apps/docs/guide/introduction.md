# Introduction

**Strato CSS** is a utility-first CSS framework built on top of [UnoCSS](https://unocss.dev/), designed to be fast, lightweight, and highly customizable.

## What is Strato CSS?

Strato CSS provides a comprehensive set of utility classes that you can use to build any design directly in your HTML. Unlike traditional CSS frameworks, it doesn't include pre-built components. Instead, it gives you low-level utility classes that let you build completely custom designs without ever leaving your HTML.

## Why Strato CSS?

### ⚡️ Lightning Fast

Built on UnoCSS, Strato CSS generates only the CSS you actually use. No unused styles, no massive framework downloads - just the CSS you need, when you need it.

- **On-demand compilation**: Only generates utilities you use
- **Instant hot reloading**: See changes immediately
- **Tiny bundle**: Core engine is ~10KB gzipped

### 🎨 Highly Customizable

Configure every aspect of your design system:

- **Custom themes**: Define your own colors, spacing, typography
- **Custom rules**: Extend with your own utilities
- **Shortcuts**: Create component-like abstractions
- **Variants**: Responsive, dark mode, and state variants

### 📱 Responsive & Modern

Build responsive designs with mobile-first utilities:

- **Responsive modifiers**: `sm:`, `md:`, `lg:`, `xl:` breakpoints
- **Dark mode**: Built-in `dark:` variant
- **State variants**: `hover:`, `focus:`, `active:`, `disabled:`
- **Modern CSS**: Flexbox, Grid, transforms, animations

### 🔧 Developer Experience

Tools and integrations for modern development:

- **CLI**: Build, inspect, and initialize projects
- **Framework integrations**: React, Vue, Svelte, Solid
- **Build tools**: Vite, Webpack, PostCSS
- **TypeScript**: Full type safety and autocomplete
- **IDE support**: IntelliSense for utility classes

## How It Works

Strato CSS uses a just-in-time (JIT) compiler:

1. **Scan**: Scans your files for utility classes
2. **Match**: Matches classes against utility rules
3. **Generate**: Generates CSS only for matched utilities
4. **Output**: Outputs optimized CSS

```html
<!-- Your HTML -->
<div class="flex items-center gap-4 p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow">
  <img src="avatar.jpg" class="w-12 h-12 rounded-full" />
  <div>
    <h3 class="text-lg font-semibold text-gray-900">John Doe</h3>
    <p class="text-sm text-gray-600">Developer</p>
  </div>
</div>
```

```css
/* Generated CSS */
.flex { display: flex; }
.items-center { align-items: center; }
.gap-4 { gap: 1rem; }
.p-6 { padding: 1.5rem; }
.bg-white { background-color: #ffffff; }
.rounded-lg { border-radius: 0.5rem; }
.shadow-md { box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
.hover\:shadow-xl:hover { box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1); }
.transition-shadow { transition: box-shadow 150ms; }
.w-12 { width: 3rem; }
.h-12 { height: 3rem; }
.rounded-full { border-radius: 9999px; }
.text-lg { font-size: 1.125rem; line-height: 1.75rem; }
.font-semibold { font-weight: 600; }
.text-gray-900 { color: #111827; }
.text-sm { font-size: 0.875rem; line-height: 1.25rem; }
.text-gray-600 { color: #4b5563; }
```

## Comparison

### vs Tailwind CSS

Strato CSS is heavily inspired by Tailwind CSS but built on UnoCSS:

| Feature | Strato CSS | Tailwind CSS |
|---------|-----------|--------------|
| **Engine** | UnoCSS (~10KB) | PostCSS (~3MB) |
| **Compilation** | Instant JIT | JIT (v3+) |
| **Config** | Similar to Tailwind | Tailwind config |
| **Ecosystem** | Growing | Mature |
| **Performance** | Faster builds | Slower builds |

### vs Pure UnoCSS

Strato CSS extends UnoCSS with:

- **Default theme**: Pre-configured design tokens
- **Presets**: Ready-to-use utility collections
- **Framework integrations**: React, Vue, Svelte, Solid hooks
- **CLI tool**: Command-line interface for common tasks
- **Documentation**: Comprehensive guides and examples

## Philosophy

Strato CSS follows these principles:

### Utility-First
Everything is a utility class. Compose them to build any design.

### Constraint-Based
Work within predefined constraints for consistent, maintainable designs.

### Mobile-First
Start with mobile, add responsive breakpoints as needed.

### Component-Friendly
Use utilities directly in components or extract to component classes.

### Developer Experience
Fast, intuitive, with excellent tooling and documentation.

## What's Next?

- [Installation](/guide/installation) - Get Strato CSS installed
- [Quick Start](/guide/quick-start) - Build your first project
- [Configuration](/guide/configuration) - Customize your setup
- [Utilities](/utilities/spacing) - Explore utility classes
- [Presets](/presets/preset-base) - Use official presets

---

<style>
.info-box {
  border-left: 4px solid #3b82f6;
  padding: 1rem;
  background: linear-gradient(90deg, rgba(59, 130, 246, 0.1) 0%, transparent 100%);
  border-radius: 0.5rem;
  margin: 1.5rem 0;
}
</style>
