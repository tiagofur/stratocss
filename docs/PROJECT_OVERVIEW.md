# Strato CSS - Visión General del Proyecto

## 📖 ¿Qué es Strato CSS?

**Strato CSS** es un framework CSS profesional, utility-first, construido sobre **UnoCSS** con una arquitectura moderna de monorepo. Ofrece una experiencia de desarrollo excepcional similar a Tailwind CSS pero con mejor rendimiento y menor tamaño de bundle.

### 🎯 Objetivo Principal

Crear un framework CSS que sea:
- **Rápido**: Compilación instantánea con UnoCSS
- **Flexible**: Totalmente personalizable con design tokens
- **Type-Safe**: 100% TypeScript con tipos completos
- **Framework Agnostic**: Funciona con React, Vue, Svelte, Solid, y vanilla JS
- **Production-Ready**: Calidad empresarial desde el día 1

### 🏗️ Arquitectura

```
Strato CSS
├── Core Engine (@strato-css/core)
│   ├── Generator (CSS generation)
│   ├── Rules (utility classes)
│   ├── Themes (design tokens)
│   ├── Variants (responsive, dark mode, states)
│   └── Shortcuts (component composition)
│
├── Presets
│   ├── preset-base (Tailwind-compatible)
│   └── preset-advanced (animations, transforms)
│
├── Build Tool Integrations
│   ├── Vite plugin
│   ├── Webpack loader
│   └── PostCSS plugin
│
├── Framework Integrations
│   ├── React (hooks, runtime)
│   ├── Vue (directive, SSR)
│   ├── Svelte (runtime)
│   └── Solid.js (runtime)
│
├── Developer Tools
│   ├── CLI tool
│   └── ESLint plugin
│
└── Documentation
    ├── VitePress site
    └── Interactive playground
```

## 🚀 Características Principales

### 1. **Motor Core Basado en UnoCSS**
- Compilación JIT (Just-In-Time)
- Bundle size < 50KB gzipped
- 100+ utilidades base
- Sistema de variantes potente

### 2. **Sistema de Temas**
```typescript
{
  colors: { primary, secondary, success, warning, danger },
  spacing: { 0-64, px },
  fontSize: { xs-9xl },
  borderRadius: { none-full },
  breakpoints: { sm, md, lg, xl, 2xl }
}
```

### 3. **Variantes**
- **Responsive**: `sm:`, `md:`, `lg:`, `xl:`, `2xl:`
- **Dark Mode**: `dark:`
- **States**: `hover:`, `focus:`, `active:`, `disabled:`
- **Group & Peer**: `group-hover:`, `peer-checked:`

### 4. **Shortcuts**
Componentes pre-construidos:
- Buttons: `btn`, `btn-primary`, `btn-sm`
- Cards: `card`, `card-dark`
- Inputs: `input`, `input-error`
- Layouts: `flex-center`, `grid-2`, `grid-3`

## 📊 Stack Tecnológico

### Build System
- **Package Manager**: pnpm 8+ (workspace protocol)
- **Task Orchestration**: Turborepo (caching inteligente)
- **Versioning**: Changesets (semver automático)
- **Bundler**: tsup (esbuild-based, ultra rápido)

### Core
- **Engine**: UnoCSS 0.58+
- **Language**: TypeScript 5.3+ (strict mode)
- **Testing**: Vitest (coverage 80%+ goal)
- **Type Safety**: 100% TypeScript

### Developer Experience
- **Linting**: ESLint 8+
- **Formatting**: Prettier 3+
- **Git Hooks**: Husky + lint-staged
- **CI/CD**: GitHub Actions

### Documentation
- **Framework**: VitePress 1.0+
- **Playground**: CodeMirror 6 (~200KB)
- **Examples**: Interactive live demos

## 📦 Estructura de Paquetes

```
@strato-css/
├── core                 # Motor principal (REQUIRED)
├── preset-base          # Utilidades base (RECOMMENDED)
├── preset-advanced      # Utilidades avanzadas (OPTIONAL)
├── vite                 # Plugin Vite (REQUIRED para Vite)
├── webpack              # Loader Webpack (OPTIONAL)
├── postcss              # Plugin PostCSS (OPTIONAL)
├── cli                  # CLI tool (OPTIONAL)
├── react                # Integración React (OPTIONAL)
├── vue                  # Integración Vue (OPTIONAL)
├── svelte               # Integración Svelte (OPTIONAL)
├── solid                # Integración Solid (OPTIONAL)
├── config               # Configuraciones compartidas (DEV)
└── eslint-config        # ESLint rules (OPTIONAL)
```

## 🎯 Casos de Uso

### 1. **Aplicaciones Web Modernas**
```html
<div class="flex items-center justify-center bg-primary text-white p-4 rounded-lg">
  Hello, Strato CSS!
</div>
```

### 2. **Design Systems Personalizados**
```typescript
// tokens.ts
export const brandColors = {
  primary: '#3b82f6',
  secondary: '#6366f1',
  accent: '#8b5cf6'
};

// unocss.config.ts
export default defineConfig({
  theme: {
    colors: brandColors
  }
});
```

### 3. **Multi-framework Projects**
- React apps
- Vue apps
- Svelte apps
- Solid.js apps
- Vanilla JavaScript

### 4. **Component Libraries**
```typescript
// Button.tsx
import { cn } from '@strato-css/react';

export const Button = ({ variant, size, children }) => (
  <button className={cn(
    'btn',
    variant === 'primary' && 'btn-primary',
    size === 'sm' && 'btn-sm'
  )}>
    {children}
  </button>
);
```

## 💡 Filosofía de Diseño

### 1. **Performance First**
- Zero runtime CSS
- Tree-shakeable utilities
- Minimal bundle size
- Fast compilation (< 100ms)

### 2. **Developer Experience**
- Type-safe APIs
- Autocompleción en IDE
- Errores en tiempo de compilación
- Excelente documentación

### 3. **Flexibilidad**
- Fácil de extender
- Fácil de personalizar
- No opinionated sobre arquitectura
- Funciona con cualquier framework

### 4. **Simplicidad**
- API intuitiva
- Curva de aprendizaje suave
- Compatible con Tailwind CSS
- Migración simple

## 🔄 Roadmap

### v0.1.0 (Actual - Foundation)
- ✅ Monorepo setup
- ✅ Core engine
- ✅ Base utilities
- ✅ Theme system
- ✅ Variant system
- ✅ Preset base

### v0.2.0 (Integraciones)
- ⏳ Vite plugin
- ⏳ CLI tool
- ⏳ Framework integrations

### v0.3.0 (Documentación)
- ⏳ VitePress site
- ⏳ Interactive playground
- ⏳ Complete docs

### v0.4.0 (Advanced Features)
- ⏳ Preset advanced
- ⏳ ESLint plugin
- ⏳ More framework integrations

### v1.0.0 (Production Ready)
- ⏳ 100% test coverage
- ⏳ Performance benchmarks
- ⏳ Full API documentation
- ⏳ Migration guides

## 📈 Métricas de Éxito

### Técnicas
- **Bundle Size**: < 50KB core
- **Build Time**: < 2min full monorepo
- **Test Coverage**: 80%+ core
- **TypeScript**: 100% strict mode

### Developer Experience
- **Installation**: 1 command
- **Configuration**: Minimal setup
- **Documentation**: 100% API coverage
- **Examples**: 50+ interactive

### Adopción
- **Frameworks**: 4 (React, Vue, Svelte, Solid)
- **Build Tools**: 4 (Vite, Webpack, PostCSS, CLI)
- **Presets**: 2 (base, advanced)

## 🎓 Comparativa

### vs Tailwind CSS
- ✅ Más rápido (UnoCSS vs PostCSS)
- ✅ Bundle más pequeño
- ✅ Mejor DX (TypeScript native)
- ✅ Compatible con Tailwind

### vs Bootstrap
- ✅ Utility-first (más flexible)
- ✅ Bundle más pequeño
- ✅ Sin componentes opinionados
- ✅ Design tokens customizables

### vs CSS-in-JS
- ✅ Zero runtime (más rápido)
- ✅ Bundle más pequeño
- ✅ Better performance
- ✅ SSR friendly

## 🤝 Contribución

El proyecto sigue prácticas de open source:
- GitHub Issues para bugs/features
- Pull Requests bienvenidas
- Code of Conduct
- Contributing Guide
- CLA (Contributor License Agreement)

## 📄 Licencia

MIT License - Libre para uso comercial y personal

---

**Última actualización**: 2026-01-09
**Versión**: 0.0.1-alpha
**Estado**: Phase 1 (Foundation) - 60% completo
