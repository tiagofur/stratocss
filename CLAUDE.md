# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

StratoCSS is a monorepo-based utility-first CSS framework built on UnoCSS. The project uses **pnpm workspaces** and **Turborepo** for efficient package management and builds.

### Monorepo Structure

```
packages/
  core/              # Core engine with generator, rules, variants, themes
  preset-base/       # Tailwind-compatible utilities (default preset)
  preset-advanced/   # Advanced CSS features (animations, transforms)
  vite/              # Vite plugin (virtual:strato.css module)
  webpack/           # Webpack loader
  postcss/           # PostCSS plugin
  cli/               # Command-line tool
  react/             # React integration (hooks, context)
  vue/               # Vue integration
  svelte/            # Svelte integration
  solid/             # Solid.js integration
  config/            # Shared TypeScript, ESLint, Prettier configs
apps/
  docs/              # VitePress documentation site
  playground/        # Interactive playground with CodeMirror
  test-astro/        # Astro integration test app
  strato-demo/       # Astro demo app showcasing StratoCSS
tools/
  scripts/           # Build, release, and quality scripts
```

## Common Commands

### Development
```bash
# Install dependencies (must use pnpm)
pnpm install

# Run all packages in dev mode with parallel execution
pnpm dev

# Build all packages
pnpm build

# Clean all dist and node_modules
pnpm clean
```

### Testing
```bash
# Run all tests
pnpm test

# Run tests with UI (Vitest UI)
pnpm test:ui

# Run tests for a specific package
pnpm --filter @strato-css/core test
```

### Linting & Formatting
```bash
# Lint all packages
pnpm lint

# Format all packages
pnpm format

# Type check all packages
pnpm typecheck

# Run all quality checks
pnpm quality:all
```

### Working on Individual Packages

Use `pnpm --filter` to run commands in specific packages:

```bash
# Build a specific package
pnpm --filter @strato-css/core build

# Run tests in a specific package
pnpm --filter @strato-css/vite test

# Start dev mode for playground app
pnpm --filter @strato-css/playground dev
```

## Architecture

### Core Engine (@strato-css/core)

The core follows a generator pattern built on UnoCSS:

- **`createGenerator()`**: Main entry point that creates a `StratoGenerator` instance
  - `generate()` - Direct CSS generation from utility classes
  - `generateFromString()` - Scan string content for classes
  - `generateFromFiles()` - Use fast-glob to scan files matching patterns

- **Modules** (in `src/`):
  - `engine/` - Core generator implementation
  - `rules/` - Utility rule definitions (spacing, effects, transitions)
  - `variants/` - State variants (hover, focus, active), responsive, dark mode
  - `themes/` - Default theme with design tokens
  - `shortcuts/` - Component shortcut mappings
  - `utils/` - Helper functions for units, colors, validation
  - `types/` - TypeScript interfaces extending UnoCSS types

### Vite Plugin (@strato-css/vite)

The Vite plugin uses a **virtual module pattern**:

- Creates virtual module `virtual:strato.css` as CSS injection point
- Uses Vite's `resolveId` and `load` hooks to intercept and process
- Scans files using fast-glob (HTML, JS, TS, Vue, Svelte, Astro)
- Implements HMR via `handleHotUpdate` hook

### Preset System

Presets follow UnoCSS's preset interface and use composition:

- **preset-base**: Complete Tailwind-compatible utility set (rules, shortcuts, variants, theme)
- **preset-advanced**: Non-core utilities (animations, transforms, backdrop filters)
- Multiple presets can be combined and merged
- Theme objects are deeply merged with user themes taking precedence

### Build System

- **Turborepo**: Manages build pipeline with caching and dependency-aware ordering
- **tsup**: Used by packages for bundling (ESM + CJS outputs)
- **pnpm workspaces**: Package dependency management via `workspace:*` protocol
- All packages follow the same structure: `src/` for sources, `dist/` for built artifacts

### Testing

- **Vitest** with Node.js environment and v8 coverage provider
- Test files use `.test.ts` or `.spec.ts` naming
- Tests mirror source file structure
- Framework integrations use specific testing libraries (e.g., @testing-library/react for React)

## Key Patterns

1. **Virtual Module Pattern**: Build tool integrations create virtual CSS injection points
2. **Composition Over Inheritance**: Presets, variants, and rules compose rather than inherit
3. **Context Propagation**: Configuration and generator instances propagate through context objects
4. **Event-Driven Updates**: HMR and file watching use event patterns

## Engine Requirements

- **Node.js**: >=18.0.0
- **pnpm**: >=8.0.0 (required for workspace protocol)
- **Package manager**: Must use pnpm (not npm or yarn)
