# 🤖 AI Context - Guía para Claude Code

## 📋 Contexto del Proyecto para AI

Este archivo es la **fuente de verdad** para Claude Code (y cualquier otra AI) trabajando en el proyecto Strato CSS. Contiene toda la información necesaria para mantener el contexto y continuar el desarrollo sin perder información crítica.

---

## 🎯 Identidad del Proyecto

**Nombre**: Strato CSS
**Descripción**: Framework CSS profesional utility-first construido sobre UnoCSS
**Tipo**: Monorepo con pnpm + Turborepo + Changesets
**Licencia**: MIT
**Estado**: Phase 1 completada (60% del foundation), listo para continuar

**Stack Tecnológico Clave**:
- Build: pnpm, Turborepo, Changesets
- Core: UnoCSS, TypeScript 5.3+ (strict mode)
- Testing: Vitest (pendiente implementar)
- Docs: VitePress (pendiente configurar)
- Bundler: tsup (esbuild-based)

---

## 🏗️ Estructura Mental del Proyecto

```
Strato CSS es un MONOREPO con 3 niveles:

NIVEL 0 - Foundation (COMPLETADO ✅)
├── @strato-css/config - Configuraciones compartidas
└── @strato-css/core - Motor principal del framework
    ├── Generator API (createGenerator)
    ├── Rules system (145+ utilities)
    ├── Theme system (design tokens)
    ├── Variant system (responsive, dark, states)
    └── Shortcuts system (36 shortcuts)

NIVEL 1 - Presets (1 COMPLETADO ✅, 1 PENDIENTE)
├── @strato-css/preset-base ✅ COMPLETADO
│   └── Tailwind-compatible utilities
└── @strato-css/preset-advanced ⏳ PENDIENTE
    └── Animations, transforms, backdrop

NIVEL 2 - Integrations (TODOS PENDIENTES ⏳)
├── Build tools: vite, webpack, postcss, cli
├── Frameworks: react, vue, svelte, solid
└── Dev tools: eslint-config

NIVEL 3 - Apps (ESTRUCTURA CREADA, PENDIENTE IMPLEMENTAR)
├── docs - VitePress documentation site
└── playground - Interactive playground app
```

---

## ✅ Lo Que Ya Está Hecho (NO TOCAR)

### Archivos y Funcionalidades Completadas

#### 1. @strato-css/config ✅
- **Ubicación**: `packages/config/`
- **Estado**: 100% COMPLETADO
- **Qué contiene**:
  - TypeScript configs (base, library, app)
  - ESLint configs (base, library, typescript)
  - Prettier config
  - Vitest config
- **NO modificar** a menos que sea necesario

#### 2. @strato-css/core ✅
- **Ubicación**: `packages/core/`
- **Estado**: 100% COMPLETADO
- **APIs principales**:
  - `createGenerator(config)` - Crea generador CSS
  - `generate(input)` - Genera CSS desde utilities
  - `generateFromString(content)` - Escanea y genera CSS
- **Sistemas implementados**:
  - Rules: 145+ utilidades (spacing, layout, colors, typography, borders, flexbox, grid)
  - Theme: defaultTheme con design tokens completos
  - Variants: responsive (5), dark mode (1), states (7)
  - Shortcuts: 36 component shortcuts
- **Exportaciones**: Ver `packages/core/src/index.ts`
- **NO cambiar API pública** sin revisión cuidadosa

#### 3. @strato-css/preset-base ✅
- **Ubicación**: `packages/preset-base/`
- **Estado**: 100% COMPLETADO
- **Qué hace**: Exporta `presetBase()` con todas las utilidades del core
- **Dependencias**: @strato-css/core
- **NO cambiar** sin discusión previa

#### 4. Configuración del Monorepo ✅
- **Archivos**: `pnpm-workspace.yaml`, `turbo.json`, `tsconfig.json`
- **Estado**: Configurado y funcionando
- **NO cambiar** sin entender el impacto

#### 5. CI/CD ✅
- **Archivos**: `.github/workflows/ci.yml`, `.github/workflows/release.yml`
- **Estado**: Configurado
- **NO modificar** sin entender GitHub Actions

---

## ⏳ Lo Que Falta Por Hacer (PRÓXIMAS TAREAS)

### Prioridad ALTA - Crítico para continuar

#### 1. Testing (Phase 2) ⏳ PENDIENTE
- **Ubicación**: `packages/core/tests/`
- **Qué crear**:
  - Unit tests para generator
  - Unit tests para rules
  - Integration tests para pipeline
  - Snapshot tests para CSS output
- **Meta**: 80%+ coverage en @strato-css/core
- **Framework**: Vitest (ya configurado en packages/config/vitest/config.ts)

#### 2. Vite Integration (Phase 4) ⏳ PENDIENTE
- **Ubicación**: `packages/vite/`
- **Qué crear**:
  - Vite plugin que wrappee @unocss/vite
  - Config options helper
  - HMR support
  - Tests del plugin
- **Por qué es prioritario**: Esencial para usar el framework en desarrollo

#### 3. VitePress Documentation (Phase 7) ⏳ PENDIENTE
- **Ubicación**: `apps/docs/`
- **Qué crear**:
  - VitePress setup
  - Custom components (Playground, CodeViewer)
  - Content (guide, utilities, presets, integrations)
  - Deploy
- **Por qué es prioritario**: Necesario para adopción de usuarios

### Prioridad MEDIA - Importante pero no crítico

#### 4. Preset Advanced (Phase 3) ⏳ PENDIENTE
- **Ubicación**: `packages/preset-advanced/`
- **Qué crear**: Animations, transforms, backdrop filters

#### 5. Framework Integrations (Phase 5) ⏳ PENDIENTE
- **Ubicación**: `packages/react/`, `packages/vue/`, `packages/svelte/`, `packages/solid/`
- **Qué crear**: Runtime y hooks específicos de cada framework

#### 6. Playground App (Phase 8) ⏳ PENDIENTE
- **Ubicación**: `apps/playground/`
- **Qué crear**: React app con CodeMirror para experimentation

### Prioridad BAJA - Nice to have

#### 7. CLI Tool (Phase 6) ⏳ PENDIENTE
- **Ubicación**: `packages/cli/`
- **Qué crear**: CLI con comandos build, inspect, init

#### 8. ESLint Plugin ⏳ PENDIENTE
- **Ubicación**: `packages/eslint-config/`
- **Qué crear**: Reglas de linting para utilities

---

## 🧭 Decisiones de Diseño Tomadas

### Por qué estas elecciones son importantes:

#### 1. **UnoCSS como motor (NO PostCSS como Tailwind)**
- **Razón**: Más rápido, más pequeño, mejor DX
- **Impacto**: Todo está basado en @unocss/core
- **NO cambiar** sin razones muy fuertes

#### 2. **Monorepo con pnpm (NO npm/yarn)**
- **Razón**: workspace protocol, más eficiente
- **Impacto**: Todas las dependencias usan `workspace:*`
- **NO cambiar**

#### 3. **TypeScript strict mode**
- **Razón**: Type safety crítico para framework
- **Impacto**: Todas las configs tienen `strict: true`
- **NO cambiar** a `any` types

#### 4. **Turborepo (NO Nx o Lerna)**
- **Razón**: Más simple, mejor caching
- **Impacto**: Pipeline definido en turbo.json
- **NO cambiar**

#### 5. **Changesets (NO lerna-version)**
- **Razón**: Diseñado para monorepos, automatiza changelogs
- **Impacto**: Version workflow definido
- **NO cambiar**

#### 6. **tsup (NO Rollup/Webpack)**
- **Razón**: esbuild-based, 10x más rápido
- **Impacto**: Todos los packages usan tsup
- **NO cambiar**

---

## 📁 Estructura de Archivos Críticos

### Archivos que DEBES conocer:

```
raíz/
├── package.json                 # Root package con scripts
├── pnpm-workspace.yaml          # Workspace definition
├── turbo.json                   # Build pipeline
├── tsconfig.json                # Project references
└── README.md                    # Main documentation

packages/
├── config/
│   └── package.json             # Shared configs
│
├── core/
│   ├── package.json             # Core package manifest
│   ├── tsconfig.json            # Core TS config
│   ├── tsup.config.ts           # Core bundler config
│   └── src/
│       ├── index.ts             # ⭐ MAIN EXPORT - TODO lo que se exporta
│       ├── types/index.ts       # Type definitions
│       ├── constants.ts         # Framework constants
│       ├── engine/generator.ts  # ⭐ CORE - Main generator
│       ├── rules/base.ts        # ⭐ UTILITIES - 145+ rules
│       ├── themes/default.ts    # ⭐ THEME - Design tokens
│       ├── variants/            # ⭐ VARIANTS - Responsive, dark, states
│       ├── shortcuts/common.ts  # ⭐ SHORTCUTS - 36 shortcuts
│       └── utils/               # Helpers and validators
│
└── preset-base/
    ├── package.json
    └── src/index.ts             # presetBase() export
```

---

## 🎨 Sistema de Reglas (Cómo agregar nuevas utilities)

### Pattern para agregar reglas:

```typescript
// En packages/core/src/rules/base.ts (o crear nuevo archivo)

// 1. Definir la regla
export const myNewRules: Rule[] = [
  // Static rule (simple)
  ['my-utility', { 'property': 'value' }],

  // Dynamic rule (con regex)
  [/^my-utility-(.+)$/, ([, value]) => ({
    'property': value
  })],

  // Con theme integration
  [/^my-color-(.+)$/, ([, color], { theme }) => ({
    'color': theme.colors[color]
  })]
];

// 2. Exportar en index.ts del rules
export const allRules = [
  ...spacingRules,
  ...layoutRules,
  ...myNewRules,  // ← Agregar aquí
];

// 3. Exportar desde packages/core/src/index.ts
export { myNewRules } from './rules/my-file';
```

### Categorías de reglas existentes:

1. **Spacing**: p, m, gap (con direcciones x, y, t, b, r, l)
2. **Layout**: display, position, overflow
3. **Colors**: text, bg, border
4. **Typography**: font-size, font-weight, line-height, text-align
5. **Borders**: border-width, border-radius
6. **Flexbox**: direction, wrap, justify, align, flex
7. **Grid**: cols, rows, col-span, row-span

---

## 🔧 Cómo Crear Nuevos Paquetes

### Template para nuevos packages:

```bash
# 1. Crear estructura
mkdir -p packages/my-new-package/src

# 2. Crear package.json
cat > packages/my-new-package/package.json << 'EOF'
{
  "name": "@strato-css/my-new-package",
  "version": "0.0.1",
  "type": "module",
  "main": "./dist/index.js",
  "module": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.js"
    }
  },
  "files": ["dist"],
  "scripts": {
    "build": "tsup",
    "dev": "tsup --watch",
    "test": "vitest",
    "lint": "eslint . --ext .ts",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "@strato-css/core": "workspace:*"
  },
  "devDependencies": {
    "@strato-css/config": "workspace:*",
    "tsup": "^8.0.1",
    "typescript": "^5.3.3",
    "vitest": "^1.1.1"
  }
}
EOF

# 3. Crear tsconfig.json
cat > packages/my-new-package/tsconfig.json << 'EOF'
{
  "extends": "@strato-css/config/tsconfig/library",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src"]
}
EOF

# 4. Crear tsup.config.ts
cat > packages/my-new-package/tsup.config.ts << 'EOF'
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  treeshake: true,
  external: ['@strato-css/core'],
  target: 'es2022'
});
EOF

# 5. Agregar referencia en tsconfig.json raíz
# Agregar: { "path": "./packages/my-new-package" }

# 6. Crear src/index.ts
echo "// Your code here" > packages/my-new-package/src/index.ts
```

---

## 🔄 Comandos Esenciales

### Para desarrollo diario:

```bash
# Instalar dependencias
pnpm install

# Build específico de un package
pnpm --filter @strato-css/core build

# Build de todos
pnpm build

# Ejecutar tests
pnpm test

# Linting
pnpm lint

# Type checking
pnpm typecheck

# Crear changeset (para cambios user-facing)
pnpm changeset

# Versionar packages
pnpm changeset:version

# Publicar a npm
pnpm changeset:publish
```

### Para debugging:

```bash
# Clean node_modules
pnpm clean

# Rebuild from scratch
pnpm build --force

# Ver Turbo graph
pnpm build --dry-run

# Ver dependencias
pnpm why @strato-css/core

# Listar todos los packages
pnpm list --depth 0
```

---

## 🎯 Goals y Non-Goals

### Goals (Lo que queremos lograr):

✅ **Performance**
- Build < 2 minutos para todo el monorepo
- Bundle < 50KB para el core
- Instant HMR en desarrollo

✅ **Developer Experience**
- TypeScript types para todo
- Autocompleción en IDE
- Excelente documentación
- Zero configuration para casos simples

✅ **Compatibility**
- Tailwind CSS compatible (mismas clases)
- Framework agnostic
- Build tool agnostic

✅ **Quality**
- 80%+ test coverage
- Zero linting errors
- TypeScript strict mode
- Production-ready desde v1.0

### Non-Goals (Lo que NO queremos hacer):

❌ **No reinventar la rueda**
- Usar UnoCSS, no escribir motor propio
- Usar herramientas existentes (tsup, turbo, pnpm)

❌ **No ser opinionado sobre arquitectura**
- No forzar estructura de carpetas
- No forzar patrón de componentes
- Dejar decisiones al usuario

❌ **No sacrificar performance por features**
- Mantener bundle pequeño
- Mantener compilación rápida
- No agregar features pesados

❌ **No soportar browsers antiguos**
- Target: ES2022
- No polyfills automáticos
- Usuarios agregan lo que necesitan

---

## 🚨 Reglas de Oro para la AI

### 1. **SIEMPRE** leer el contexto primero
- Leer `docs/PROJECT_OVERVIEW.md`
- Leer `docs/PHASES.md`
- Leer `docs/WHAT_IS_DONE.md`
- Leer `docs/TECHNICAL_DETAILS.md`
- **ESTE ARCHIVO** (`AI_CONTEXT.md`)

### 2. **NUNCA** modificar archivos completados sin preguntar
- `@strato-css/core` está COMPLETADO
- `@strato-css/preset-base` está COMPLETADO
- `@strato-css/config` está COMPLETADO
- Configuraciones del monorepo están COMPLETADAS

### 3. **SIEMPRE** seguir el patrón existente
- Usar las mismas convenciones de nombres
- Usar los mismos patrones de código
- Seguir la estructura de carpetas establecida
- Mantener consistencia en todo el proyecto

### 4. **SIEMPRE** mantener TypeScript strict mode
- No usar `any` types
- No usar `@ts-ignore`
- Definir tipos correctamente
- Exportar tipos para uso externo

### 5. **SIEMPRE** pensar en el monorepo
- Usar `workspace:*` para dependencias locales
- Considerar dependencias entre packages
- Build en orden correcto (usar Turborepo)
- Actualizar `tsconfig.json` references

### 6. **ANTES** de agregar código nuevo
- Preguntar: ¿Ya existe esto?
- Preguntar: ¿Dónde debería ir esto?
- Preguntar: ¿Esto rompe algo existente?
- Preguntar: ¿Necesito actualizar tests?

---

## 📊 Estado Actual en Resumen

```
Progreso General: ████████░░░░░░░░░░░░░░░░░ 30%

Phase 1 (Foundation)     ████████████████████ 100% ✅
Phase 2 (Core Framework) ░░░░░░░░░░░░░░░░░░░░   0% ⏳
Phase 3 (Presets)        ░░░░░░░░░░░░░░░░░░░░   0% ⏳
Phase 4 (Build Tools)    ░░░░░░░░░░░░░░░░░░░░   0% ⏳
Phase 5 (Frameworks)     ░░░░░░░░░░░░░░░░░░░░   0% ⏳
Phase 6 (CLI)            ░░░░░░░░░░░░░░░░░░░░   0% ⏳
Phase 7 (Documentation)  ░░░░░░░░░░░░░░░░░░░░   0% ⏳
Phase 8 (Playground)     ░░░░░░░░░░░░░░░░░░░░   0% ⏳
Phase 9 (Quality)        ░░░░░░░░░░░░░░░░░░░░   0% ⏳
Phase 10 (Launch)        ░░░░░░░░░░░░░░░░░░░░   0% ⏳
```

### Próximos pasos inmediatos:

1. ⏳ Implementar tests del core (Phase 2)
2. ⏳ Crear integración Vite (Phase 4)
3. ⏳ Configurar VitePress (Phase 7)

---

## 💬 Convenciones de Código

### Nombres de archivos:
- **TypeScript**: `kebab-case.ts` (ej: `my-file.ts`)
- **Test files**: `*.test.ts` o `*.spec.ts`
- **Config files**: `kebab-case.config.ts` (ej: `tsup.config.ts`)

### Nombres de variables/functions:
- **Variables/Functions**: `camelCase` (ej: `createGenerator`)
- **Types/Interfaces**: `PascalCase` (ej: `UserConfig`)
- **Constants**: `UPPER_SNAKE_CASE` (ej: `DEFAULT_COLORS`)
- **CSS classes**: `kebab-case` (ej: `bg-blue-500`)

### Estructura de archivos:
```typescript
// 1. Imports (agrupados y ordenados)
import type { ... } from '...';
import { ... } from '...';

// 2. Types
interface MyType { ... }

// 3. Constants
const MY_CONSTANT = ...;

// 4. Functions
export function myFunction() { ... }

// 5. Exports
export { myFunction };
export type { MyType };
```

---

## 🔗 Referencias Rápidas

### Documentación:
- **Este archivo**: `docs/AI_CONTEXT.md` (CONTEXT PARA AI)
- **Overview**: `docs/PROJECT_OVERVIEW.md`
- **Fases**: `docs/PHASES.md`
- **Lo logrado**: `docs/WHAT_IS_DONE.md`
- **Técnico**: `docs/TECHNICAL_DETAILS.md`
- **Quick start**: `docs/QUICK_START.md`

### Archivos clave:
- **Core exports**: `packages/core/src/index.ts`
- **Generator**: `packages/core/src/engine/generator.ts`
- **Rules**: `packages/core/src/rules/base.ts`
- **Theme**: `packages/core/src/themes/default.ts`
- **Variants**: `packages/core/src/variants/`
- **Shortcuts**: `packages/core/src/shortcuts/common.ts`

### Comandos clave:
- **Build**: `pnpm build`
- **Test**: `pnpm test`
- **Lint**: `pnpm lint`
- **Changeset**: `pnpm changeset`

---

## 🎓 Conocimiento Domain-Specific

### CSS Utility-First Frameworks:
- **Concepto**: Clases de CSS atómicas que se combinan
- **Ejemplo**: `p-4 bg-white text-black` (padding, background, color)
- **Ventaja**: Composición, customización, mantenibilidad

### UnoCSS (vs Tailwind CSS):
- **Más rápido**: Compilación instantánea vs PostCSS
- **Más pequeño**: Engine de ~50KB vs ~3MB
- **Más flexible**: Extensible por diseño
- **Compatible**: Mismas clases que Tailwind

### Design Tokens:
- **Qué son**: Variables visuales del sistema
- **Strato CSS**: colors, spacing, typography, etc.
- **Implementación**: Theme objects en TypeScript
- **Uso**: Referenciados por nombre en utilities

---

## ⚡ Tips para la AI

### Cuando te pidan "implementar X":
1. **PRIMERO** preguntar: ¿Esto ya existe?
2. Verificar en `docs/WHAT_IS_DONE.md`
3. Buscar en el código relevante
4. **LUEGO** implementar siguiendo patrones existentes

### Cuando te pidan "crear nuevo package":
1. Usar el template en este archivo
2. Seguir estructura de packages existentes
3. Agregar a `tsconfig.json` references
4. Actualizar documentación

### Cuando haya errores:
1. **PRIMERO** leer el error completo
2. Identificar la causa raíz
3. Buscar patrones similares en el código
4. **LUEGO** proponer solución

### Cuando no sepas algo:
1. Revisar documentación en `docs/`
2. Buscar en código existente
3. Preguntar al usuario con contexto
4. **NUNCA** adivinar

---

## 📝 Notas de Versión

### v0.0.1 (Actual - Alpha)
- ✅ Monorepo setup
- ✅ Core engine completo
- ✅ Preset base completo
- ⏳ Tests pendientes
- ⏳ Integraciones pendientes
- ⏳ Documentación pendiente

### v0.1.0 (Target - Foundation)
- ⏳ Core con tests
- ⏳ Integración Vite
- ⏳ Documentación básica
- ⏳ CLI tool

### v1.0.0 (Target - Production)
- ⏳ Todas las integraciones
- ⏳ 100% test coverage
- ⏳ Documentación completa
- ⏳ Benchmarking

---

## 🎯 Checklist para Continuar Desarrollo

Antes de empezar a codificar:

- [ ] Leí `docs/AI_CONTEXT.md` (este archivo) ✅
- [ ] Leí `docs/PROJECT_OVERVIEW.md`
- [ ] Leí `docs/PHASES.md`
- [ ] Leí `docs/WHAT_IS_DONE.md`
- [ ] Entiendo la estructura del monorepo
- [ ] Sé qué paquetes están completados
- [ ] Sé qué paquetes están pendientes
- [ ] Sé dónde debe ir mi código
- [ ] Verifiqué que no estoy duplicando trabajo
- [ ] Seguí las convenciones del proyecto

**Solo después de todo esto, EMPEZAR A CODIFICAR.**

---

**Última actualización**: 2026-01-09
**Versión**: 0.0.1-alpha
**Estado**: Foundation completada, listo para Phase 2
**Mantenedor**: Claude Code AI assistant
**Propósito**: Contexto completo para AI trabajando en este proyecto
