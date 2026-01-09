# 🔧 Detalles Técnicos - Arquitectura e Implementación

## 📐 Arquitectura del Sistema

### Vista General

```
┌─────────────────────────────────────────────────────────────┐
│                     Strato CSS Framework                      │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐      ┌──────────────┐      ┌────────────┐ │
│  │ Applications │ ───▶ │  Presets     │ ───▶ │   Core     │ │
│  │              │      │              │      │            │ │
│  │  • Vite apps │      │  • preset-base│      │ Generator  │ │
│  │  • Webpack   │      │  • preset-adv│      │ Rules      │ │
│  │  • vanilla   │      │              │      │ Themes     │ │
│  └──────────────┘      └──────────────┘      │ Variants   │ │
│                                               │ Shortcuts  │ │
│  ┌──────────────┐                            └────────────┘ │
│  │ Integrations │                                    ▲      │
│  │              │                                    │      │
│  │  • Vite      │                               ┌─────┴─────┐│
│  │  • Webpack   │                               │  UnoCSS   ││
│  │  • PostCSS   │                               │  Engine   ││
│  │  • CLI       │                               └───────────┘│
│  └──────────────┘                                            │
│                                                               │
│  ┌──────────────┐                                            │
│  │ Frameworks   │                                            │
│  │              │                                            │
│  │  • React     │                                            │
│  │  • Vue       │                                            │
│  │  • Svelte    │                                            │
│  │  • Solid     │                                            │
│  └──────────────┘                                            │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## 🏗️ Arquitectura de Paquetes

### Dependencia entre Paquetes

```
@strato-css/core (LEVEL 0 - Base)
├── Dependencies: @unocss/core
└── Used by: Todos los demás packages

@strato-css/config (LEVEL 0 - Dev)
├── Dependencies: Ninguna
└── Used by: Todos los packages (devDependency)

@strato-css/preset-base (LEVEL 1)
├── Dependencies: @strato-css/core
└── Used by: Projects de usuarios

@strato-css/preset-advanced (LEVEL 1)
├── Dependencies: @strato-css/core
└── Used by: Projects de usuarios

@strato-css/vite (LEVEL 2)
├── Dependencies: @strato-css/core, @unocss/vite
└── Used by: Vite projects

@strato-css/webpack (LEVEL 2)
├── Dependencies: @strato-css/core, @unocss/webpack
└── Used by: Webpack projects

@strato-css/postcss (LEVEL 2)
├── Dependencies: @strato-css/core
└── Used by: PostCSS projects

@strato-css/cli (LEVEL 2)
├── Dependencies: @strato-css/core
└── Used by: CLI users

@strato-css/react (LEVEL 2)
├── Dependencies: @strato-css/core
└── Used by: React projects

@strato-css/vue (LEVEL 2)
├── Dependencies: @strato-css/core
└── Used by: Vue projects

@strato-css/svelte (LEVEL 2)
├── Dependencies: @strato-css/core
└── Used by: Svelte projects

@strato-css/solid (LEVEL 2)
├── Dependencies: @strato-css/core
└── Used by: Solid projects

@strato-css/eslint-config (LEVEL 2)
├── Dependencies: Ninguna
└── Used por: Projects para linting

apps/docs (LEVEL 3)
├── Dependencies: @strato-css/core, @strato-css/vite, preset-*
└── Used por: Documentation visitors

apps/playground (LEVEL 3)
├── Dependencies: @strato-css/core, @strato-css/react
└── Used por: Developers
```

---

## 🔍 Deep Dive: Core Engine

### 1. Generator API

```typescript
// packages/core/src/engine/generator.ts

interface StratoGenerator {
  context: StratoContext;
  generate(input: string | string[], options?: GenerateOptions): Promise<GenerateResult>;
  generateFromString(content: string, options?: GenerateOptions): Promise<GenerateResult>;
}

function createGenerator(userConfig: UserConfig): StratoGenerator {
  // 1. Merge config con defaults
  const config = mergeConfig(defaultConfig, userConfig);

  // 2. Create UnoCSS generator
  const uno = createUnoGenerator(config);

  // 3. Return generator interface
  return {
    context: { uno, config },
    generate: async (input, options) => { /* ... */ },
    generateFromString: async (content, options) => { /* ... */ }
  };
}
```

### Pipeline de Generación

```
Input (utilities)
    │
    ▼
┌─────────────────┐
│   Scanner       │ → Extract utility classes
│   (UnoCSS)      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Matcher       │ → Match classes to rules
│   (Regex)       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Variants      │ → Apply variants (responsive, dark, states)
│   (Processor)   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Theme         │ → Resolve theme values
│   (Tokens)      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   CSS Gen       │ → Generate final CSS
│   (UnoCSS)      │
└────────┬────────┘
         │
         ▼
    Output (CSS)
```

### 2. Rules System

```typescript
// Rule Definition
interface Rule {
  matcher: string | RegExp | ((input: string) => boolean);
  body: Record<string, string> | ((match: RegExpMatchArray) => Record<string, string>);
  layer?: string;
  variants?: string[];
}

// Example: Spacing Rule
[/^p-?(x|y|t|b|r|l)?-?(.+)$/, ([, direction, value]) => {
  const props = {
    t: 'padding-top',
    b: 'padding-bottom',
    l: 'padding-left',
    r: 'padding-right',
    x: ['padding-left', 'padding-right'],
    y: ['padding-top', 'padding-bottom']
  };
  const prop = direction ? props[direction] : 'padding';
  return { [prop]: toPx(value) };
}]

// Examples:
// "p-4" → { padding: '1rem' }
// "px-2" → { padding-left: '0.5rem', padding-right: '0.5rem' }
// "pt-6" → { padding-top: '1.5rem' }
```

### Rule Matching Process

```
Input: "p-4 hover:bg-blue-500"
    │
    ▼
┌─────────────────────────┐
│  Split by spaces        │ → ["p-4", "hover:bg-blue-500"]
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│  Process variants       │ → "p-4" (no variant)
│                         │   "hover:bg-blue-500" → variant: "hover:", utility: "bg-blue-500"
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│  Match regex rules      │ → "p-4" matches /^p-?(x|y|t|b|r|l)?-?(.+)$/
│                         │   Match: direction = undefined, value = "4"
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│  Generate CSS body      │ → { padding: '1rem' }
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│  Apply variant wrapper  │ → &:hover { background-color: #3b82f6; }
└────────┬────────────────┘
         │
         ▼
    Output CSS
```

### 3. Theme System

```typescript
// Theme Structure
interface Theme {
  colors: Record<string, string | Record<string, string>>;
  spacing: Record<string, string>;
  breakpoints: Record<string, string>;
  fontSize: Record<string, string | [string, Record<string, string>]>;
  borderRadius: Record<string, string>;
  fontWeight: Record<string, string>;
  lineHeight: Record<string, string>;
  letterSpacing: Record<string, string>;
  boxShadow: Record<string, string>;
  zIndex: Record<string, string>;
  transitionDuration: Record<string, string>;
  transitionTimingFunction: Record<string, string>;
  animationDuration: Record<string, string>;
}

// Theme Resolution
function getThemeValue(path: string, theme: Theme): string | undefined {
  // Example: "primary-500"
  const parts = path.split('-'); // ['primary', '500']
  let value = theme.colors;

  for (const part of parts) {
    value = value?.[part];
  }

  return value; // Returns theme.colors.primary[500]
}
```

### Theme Hierarchy

```
Default Theme (core/src/themes/default.ts)
    │
    ├── Colors
    │   ├── Base Colors (transparent, current, white, black)
    │   ├── Palette Colors (slate, gray, blue)
    │   └── Semantic Colors (primary, success, warning, danger)
    │
    ├── Spacing (0-64, px)
    ├── Breakpoints (sm, md, lg, xl, 2xl)
    ├── Font Sizes (xs-9xl)
    ├── Border Radius (none-full)
    ├── Font Weights (thin-black)
    ├── Line Heights (none-loose)
    ├── Letter Spacing (tighter-widest)
    ├── Box Shadows (sm-2xl, inner, none)
    ├── Z Index (auto, 0-50)
    ├── Transition Duration (75-1000ms)
    ├── Transition Timing (linear, ease variants)
    └── Animation Duration (75-1000ms)

User Theme (extends default)
    │
    └── Overrides/Extensions
        ├── Custom colors
        ├── Custom spacing
        └── Custom tokens
```

### 4. Variant System

```typescript
// Variant Definition
interface Variant {
  match: (input: string) => VariantMatched | undefined;
}

interface VariantMatched {
  input: string;        // Cleaned input (without variant prefix)
  matcher: string;      // Original matcher
  selector?: string | ((input: string) => string);  // Selector to wrap
  layer?: string;        // CSS layer
}

// Example: Hover Variant
const hoverVariant: Variant = {
  match: (input: string) => {
    if (input.startsWith('hover:')) {
      return {
        input: input.slice(6),      // "bg-blue-500"
        matcher: input,             // "hover:bg-blue-500"
        selector: '&:hover',        // CSS: &:hover
        layer: 'utilities'
      };
    }
  }
};

// Input: "hover:bg-blue-500"
// Output: { selector: '&:hover', css: '{ background-color: #3b82f6; }' }
```

### Variant Stacking

```
Input: "md:hover:focus:bg-blue-500"
    │
    ▼
┌──────────────────────────┐
│  Parse variants (L→R)    │
│  1. "md:" → responsive   │ → @media (min-width: 768px)
│  2. "hover:" → state     │ → &:hover
│  3. "focus:" → state     │ → &:focus
└────────┬─────────────────┘
         │
         ▼
┌──────────────────────────┐
│  Stack variants          │
│  @media (min-width: 768px) {
│    &:hover {
│      &:focus {
│        background-color: #3b82f6;
│      }
│    }
│  }
└──────────────────────────┘
```

### 5. Shortcuts System

```typescript
// Shortcut Definition
type Shortcut = string | string[];

interface Shortcuts {
  [name: string]: Shortcut;
}

// Example: Button Shortcuts
const shortcuts: Shortcuts = {
  'btn': 'px-4 py-2 rounded font-semibold',
  'btn-primary': 'btn bg-primary text-white hover:bg-primary-600',
  'btn-sm': 'px-3 py-1.5 text-sm'
};

// Usage
// class="btn-primary" → Expands to:
// "px-4 py-2 rounded font-semibold bg-primary text-white hover:bg-primary-600"
```

### Shortcut Resolution

```
Input: "btn-primary btn-sm"
    │
    ▼
┌─────────────────────────┐
│  Lookup shortcuts       │ → "btn-primary" found
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│  Expand recursively     │ → "btn-primary" → "btn bg-primary..."
│                         │                      ↓
│                         │                  "btn" → "px-4 py-2..."
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│  Merge all utilities    │ → ["px-4", "py-2", "rounded",
│                         │    "font-semibold", "bg-primary",
│                         │    "text-white", "hover:bg-primary-600",
│                         │    "px-3", "py-1.5", "text-sm"]
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│  Remove duplicates      │ → Unique utilities only
└────────┬────────────────┘
         │
         ▼
    Output CSS
```

---

## 🧩 Build System

### Monorepo Architecture

```
Root (stratocss/)
│
├── package.json
│   └── Scripts: build, test, lint, etc.
│       └── Turbo: Orchestrates tasks across packages
│
├── pnpm-workspace.yaml
│   └── Defines: packages/*, apps/*, tools/*
│       └── Workspace protocol: workspace:*
│
└── turbo.json
    └── Pipeline:
        ├── build (depends on ^build)
        ├── test (depends on build)
        ├── lint (independent)
        └── typecheck (depends on ^build)
```

### Build Pipeline

```
┌─────────────────────────────────────────────────────────┐
│  pnpm build                                              │
│     │                                                    │
│     ▼                                                    │
│  ┌──────────────┐                                       │
│  │   Turbo      │ → Analyzes dependency graph          │
│  │   Executor   │ → Schedules tasks in parallel         │
│  └──────┬───────┘ → Caches outputs                      │
│         │                                                │
│         ▼                                                │
│  ┌────────────────────────────────────────┐             │
│  │         Build Graph                    │             │
│  │  config ────────┐                      │             │
│  │                  ├──▶ core ────┐        │             │
│  │ preset-base ─────┤             │        │             │
│  │ preset-advanced ─┤             ├──▶ vite │             │
│  │                  │             │        │             │
│  │ webpack ─────────┤             │        │             │
│  │ postcss ─────────┤             │        │             │
│  │ cli ─────────────┘             │        │             │
│  │                                │        │             │
│  │ react, vue, svelte, solid ─────┘        │             │
│  │                                         │             │
│  │  docs ──────────────────────────────────┘             │
│  │  playground ──────────────────────────────┘           │
│  └────────────────────────────────────────────┘          │
│                                                           │
│  Execution order: config → presets → core → integrations → apps
└─────────────────────────────────────────────────────────┘
```

### Package Building

```
package (ej: @strato-css/core)
│
├── src/ (TypeScript)
│   ├── index.ts
│   ├── engine/
│   ├── rules/
│   └── ...
│
├── tsup.config.ts
│   ├── entry: ['src/index.ts']
│   ├── format: ['esm', 'cjs']
│   ├── dts: true (declarations)
│   ├── clean: true (clean dist before build)
│   └── external: ['@unocss/core']
│
└── dist/ (Output)
    ├── index.js (ESM)
    ├── index.cjs (CommonJS)
    ├── index.d.ts (Declarations)
    └── index.d.ts.map (Source maps)
```

---

## 🧪 Testing Strategy

### Test Structure (Pendiente Phase 2)

```
packages/core/tests/
│
├── unit/                      # Unit tests
│   ├── generator.test.ts
│   │   ├── createGenerator()
│   │   ├── generate()
│   │   └── generateFromString()
│   │
│   ├── rules.test.ts
│   │   ├── Spacing rules
│   │   ├── Layout rules
│   │   ├── Color rules
│   │   └── Typography rules
│   │
│   ├── theme.test.ts
│   │   ├── Theme resolution
│   │   ├── Color lookup
│   │   └── Spacing lookup
│   │
│   └── variants.test.ts
│       ├── Responsive variants
│       ├── Dark mode
│       └── State variants
│
├── integration/               # Integration tests
│   ├── pipeline.test.ts
│   │   └── Full generation pipeline
│   │
│   └── preset-compatibility.test.ts
│       └── Preset + Core integration
│
└── snapshots/                 # Snapshot tests
    └── css-output.test.ts.snap
        └── Generated CSS snapshots
```

### Coverage Goals

```
Package               Target    Current    Status
──────────────────────────────────────────────────
@strato-css/core      80%       0%         ⏳ Pending
@strato-css/preset-base 70%     0%         ⏳ Pending
@strato-css/vite      70%       0%         ⏳ Pending
Integrations          60%       0%         ⏳ Pending
```

---

## 📚 TypeScript Configuration

### Project References

```
tsconfig.json (root)
└── references:
    ├── packages/core
    ├── packages/preset-base
    ├── packages/preset-advanced
    ├── packages/vite
    ├── packages/webpack
    ├── packages/postcss
    ├── packages/cli
    ├── packages/react
    ├── packages/vue
    ├── packages/svelte
    ├── packages/solid
    ├── packages/config
    ├── packages/eslint-config
    ├── apps/docs
    └── apps/playground

Benefits:
  ✅ Faster builds (only build changed packages)
  ✅ Better type checking (cross-package references)
  ✅ Incremental compilation
  ✅ Composite projects
```

### TypeScript Configs

```
packages/config/tsconfig/
│
├── base.json (Extended by all)
│   ├── target: ES2022
│   ├── module: ESNext
│   ├── moduleResolution: bundler
│   ├── strict: true
│   ├── declaration: true
│   ├── sourceMap: true
│   ├── composite: true
│   └── skipLibCheck: true
│
├── library.json (For library packages)
│   └── Extends: base.json
│       └── Adds: declarationMap: true
│
└── app.json (For app packages)
    └── Extends: base.json
        └── Adds: jsx: preserve, jsxImportSource: vue
```

---

## 🔄 CI/CD Pipeline

### GitHub Actions Workflow

```
┌─────────────────────────────────────────────────────────┐
│  Push to main/develop or Pull Request                   │
│     │                                                    │
│     ▼                                                    │
│  ┌──────────────┐                                       │
│  │  CI Workflow │ → .github/workflows/ci.yml            │
│  └──────┬───────┘                                       │
│         │                                                │
│         ├─▶ Job: lint                                   │
│         │   ├── ESLint all TypeScript files             │
│         │   └── Fail if errors found                    │
│         │                                                │
│         ├─▶ Job: typecheck                              │
│         │   └── TypeScript check all packages           │
│         │                                                │
│         ├─▶ Job: test                                   │
│         │   ├── Run Vitest on all packages              │
│         │   ├── Generate coverage reports               │
│         │   └── Upload to Codecov                       │
│         │                                                │
│         └─▶ Job: build                                  │
│             ├── Build all packages with Turbo           │
│             └── Cache outputs for subsequent runs       │
│                                                          │
│  Push to main (after merge)                             │
│     │                                                    │
│     ▼                                                    │
│  ┌──────────────┐                                       │
│  │Release Workflow│ → .github/workflows/release.yml     │
│  └──────┬───────┘                                       │
│         │                                                │
│         └─▶ Job: release                                │
│             ├── Run Changesets                          │
│             ├── Version packages (semver)               │
│             ├── Create CHANGELOG.md                     │
│             ├── Create GitHub Release                   │
│             └── Publish to npm                          │
└─────────────────────────────────────────────────────────┘
```

---

## 🎨 CSS Architecture

### Layer System

```
Strato CSS Layers (order matters)
│
├── 1. base (-10)
│   └── Reset, base styles
│
├── 2. components (-5)
│   └── Component-specific styles
│
├── 3. utilities (0)
│   └── Utility classes (p-4, bg-blue-500, etc.)
│
└── 4. shortcuts (1)
    └── Shortcut classes (btn, card, input, etc.)

CSS Output Order:
@layer base {
  /* Base styles */
}

@layer components {
  /* Component styles */
}

@layer utilities {
  /* Utility classes */
}

@layer shortcuts {
  /* Shortcut classes */
}
```

### CSS Generation Example

```
Input HTML:
<div class="p-4 bg-white hover:bg-gray-100 rounded-lg shadow-md">
  <h1 class="text-2xl font-bold text-primary">Title</h1>
  <p class="text-body text-muted">Description</p>
</div>

Input Utilities:
["p-4", "bg-white", "hover:bg-gray-100", "rounded-lg", "shadow-md",
 "text-2xl", "font-bold", "text-primary", "text-body", "text-muted"]

Generated CSS:
.hover\:bg-gray-100:hover {
  background-color: #f3f4f6;
}

.p-4 {
  padding: 1rem;
}

.bg-white {
  background-color: #ffffff;
}

.rounded-lg {
  border-radius: 0.5rem;
}

.shadow-md {
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
}

.text-2xl {
  font-size: 1.5rem;
  line-height: 2rem;
}

.font-bold {
  font-weight: 700;
}

.text-primary {
  color: #3b82f6;
}

.text-body {
  font-size: 1rem;
  line-height: 1.5rem;
}

.text-muted {
  color: #6b7280;
}
```

---

## 🚀 Performance Optimizations

### Build Optimizations

```
1. Turborepo Caching
   ├── Cache build outputs
   ├── Skip unchanged packages
   └── Parallel execution

2. TypeScript Project References
   ├── Incremental compilation
   ├── Build only changed packages
   └── Faster type checking

3. tsup (esbuild-based)
   ├── 10x faster than Rollup
   ├── Native ESM support
   └── Tree-shaking

4. pnpm workspace
   ├── Efficient disk usage
   ├── Strict dependency handling
   └── Fast installs
```

### Runtime Optimizations

```
1. UnoCSS Engine
   ├── JIT compilation (no unused CSS)
   ├── Instant HMR
   └── Minimal runtime

2. CSS Purging
   ├── Scan source files
   ├── Remove unused utilities
   └── Minimal bundle size

3. Design Tokens
   ├── CSS variables for theming
   ├── No runtime overhead
   └── Native browser support
```

---

## 📦 Package Publishing

### Publishing Process

```
1. Developer creates changeset
   $ pnpm changeset
   └── Select type: major | minor | patch
       └── Write description

2. Changeset creates .changeset/md-file

3. PR merged to main

4. CI runs release workflow
   ├── pnpm changeset:version
   │   ├── Bump package versions
   │   └── Update CHANGELOG.md
   │
   ├── pnpm build (all packages)
   │
   └── pnpm changeset:publish
       ├── Publish to npm
       ├── Create GitHub release
       └── Tag version

5. Packages available on npm
   @strato-css/core@0.1.0
   @strato-css/preset-base@0.1.0
   ...
```

### Version Strategy

```
Semantic Versioning (Semver)
│
├── MAJOR (x.0.0)
│   └── Breaking changes
│
├── MINOR (0.x.0)
│   └── New features (backward compatible)
│
└── PATCH (0.0.x)
    └── Bug fixes

Example:
0.0.1 → Initial release
0.1.0 → Add new utility
0.2.0 → Add preset-advanced
1.0.0 → First stable release
1.1.0 → Add React hooks
2.0.0 → Breaking API change
```

---

## 🔐 Security Considerations

### Dependencies

```
Production Dependencies:
├── @unocss/core (^0.58.0)
│   └── Audited regularly via Dependabot
│
└── Peer dependencies
    ├── vite (^5.0.0)
    ├── react (^18.0.0)
    ├── vue (^3.0.0)
    ├── svelte (^4.0.0)
    └── solid-js (^1.8.0)

Dev Dependencies:
├── TypeScript (^5.3.0)
├── Vitest (^1.1.0)
├── ESLint (^8.56.0)
└── Prettier (^3.1.0)
```

### Security Best Practices

```
1. Dependabot
   ├── Weekly dependency updates
   ├── Automated PRs
   └── Security alerts

2. npm provenance
   ├── Package signing
   └── Verification

3. Code reviews
   ├── All PRs reviewed
   └── Security considerations

4. No eval()
   ├── No dynamic code execution
   └── Safe regex patterns
```

---

## 📊 Metrics & Monitoring

### Key Performance Indicators

```
Build Metrics:
├── Full build time: Target < 2min
├── Incremental build: Target < 10s
├── Package build: Target < 5s
└── Cache hit rate: Target > 90%

Bundle Metrics:
├── Core bundle: Target < 50KB
├── Preset bundle: Target < 10KB
├── Tree-shaking: 100%
└── Minification ratio: > 80%

Quality Metrics:
├── Test coverage: Target > 80%
├── TypeScript strict mode: 100%
├── Linting: Zero errors
└── Documentation: 100% API coverage
```

---

**Última actualización**: 2026-01-09
**Versión**: 0.0.1-alpha
**Estado**: Foundation completada, listo para Phase 2
