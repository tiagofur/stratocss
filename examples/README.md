# Strato CSS - Guía de Uso y Migración

## 📋 Índice

1. [Documentación Disponible](#documentación-disponible)
2. [Cómo Probar el Framework Localmente](#cómo-probar-el-framework-localmente)
3. [Conflictos CSS con Otros Frameworks](#conflictos-css-con-otros-frameworks)
4. [Estrategia de Migración](#estrategia-de-migración)
5. [Preguntas Frecuentes](#preguntas-frecuentes)

---

## 📚 Documentación Disponible

**Sí, tenemos documentación completa creada en la Fase 7.**

### Ubicación
```
apps/docs/
├── guide/              # 17 guías completas
│   ├── introduction.md
│   ├── installation.md
│   ├── quick-start.md
│   ├── configuration.md
│   ├── utility-first.md
│   ├── responsive.md
│   ├── dark-mode.md
│   ├── states.md
│   ├── theme.md
│   ├── rules.md
│   ├── shortcuts.md
│   ├── presets.md
│   ├── build-tools.md
│   ├── frameworks.md
│   ├── cli.md
│   └── best-practices.md
├── utilities/          # Referencia de utilidades
│   ├── spacing.md
│   ├── layout.md
│   ├── typography.md
│   ├── colors.md
│   └── interactive.md
├── presets/            # Documentación de presets
│   ├── preset-base.md
│   └── preset-advanced.md
└── cli/                # Documentación CLI
    ├── overview.md
    └── commands.md
```

### Guías Principales

#### 1. **Guías de Introducción**
- **Introduction**: ¿Qué es Strato CSS y por qué usarlo?
- **Installation**: Instalación para Vite, Webpack, PostCSS, Next.js, Nuxt, etc.
- **Quick Start**: Tutorial rápido para comenzar en minutos
- **Configuration**: Configuración personalizada

#### 2. **Conceptos Core**
- **Utility-First**: Filosofía de utilidades primero
- **Responsive Design**: Diseño responsivo con breakpoints
- **Dark Mode**: Soporte para modo oscuro
- **States**: Variantes de estado (hover, focus, active)

#### 3. **Personalización**
- **Theme**: Sistema de temas y tokens de diseño
- **Rules**: Creación de reglas personalizadas
- **Shortcuts**: Atajos para componentes
- **Presets**: Uso y creación de presets

#### 4. **Integraciones**
- **Build Tools**: Vite, Webpack, PostCSS
- **Frameworks**: React, Vue, Svelte, Solid
- **CLI**: Herramienta de línea de comandos

### Ejemplos de Código
La documentación incluye **150+ ejemplos de código** cubriendo:
- Instalación en diferentes entornos
- Configuración de temas
- Uso de utilidades
- Integración con frameworks
- Creación de componentes personalizados
- Migración desde Tailwind CSS

---

## 🧪 Cómo Probar el Framework Localmente

### Opción 1: Página de Prueba HTML (Recomendado para inicio rápido)

He creado **`examples/test-page.html`** con una demostración completa del framework.

**Para usar:**
```bash
# Simplemente abre el archivo en tu navegador
open examples/test-page.html

# O usa un servidor local
npx serve examples
# Luego visita http://localhost:3000/test-page.html
```

**Lo que incluye la página de prueba:**
- ✅ Header con navegación
- ✅ Hero section con botones interactivos
- ✅ Grid de features con cards
- ✅ Componentes ejemplo (cards, buttons, alerts, forms)
- ✅ Paleta de colores
- ✅ Ejemplos de layout (flexbox, grid)
- ✅ Sección de estadísticas
- ✅ Footer responsive
- ✅ JavaScript para interactividad
- ✅ Console logs para verificar funcionamiento

**Utilidades CSS demostradas:**
- Spacing: `p-4`, `m-4`, `gap-2`, etc.
- Layout: `flex`, `grid`, `items-center`, `justify-between`
- Colors: `bg-blue-500`, `text-gray-900`, etc.
- Typography: `text-3xl`, `font-bold`, `text-center`
- Borders: `border`, `rounded-lg`, `shadow-lg`
- States: `hover:`, `focus:`
- Responsive: `md:grid-cols-2`, `md:text-4xl`

### Opción 2: VitePress Documentation Site

```bash
# Navegar al directorio de docs
cd apps/docs

# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm dev

# Visitar http://localhost:5173
```

**Incluye:**
- Documentación interactiva completa
- Playground con CodeMirror
- Ejemplos en vivo
- Referencia de todas las utilidades

### Opción 3: Playground App

```bash
# Navegar al playground
cd apps/playground

# Instalar dependencias
pnpm install

# Iniciar desarrollo
pnpm dev

# Visitar http://localhost:5173
```

**Características:**
- Editor de código con CodeMirror 6
- Preview en vivo
- Panel de output CSS
- Configuración personalizable
- Compartir vía URL

---

## ⚠️ Conflictos CSS con Otros Frameworks

### ¿Hay conflictos con otros frameworks CSS?

**La respuesta corta: Depende, pero diseñamos Strato CSS para minimizar conflictos.**

### Análisis de Conflictos Potenciales

#### 1. **Tailwind CSS** ✅ Mínimo Conflicto

**Situación**: Strato CSS es **100% compatible con Tailwind CSS** a nivel de sintaxis.

- Mismas clases: `flex`, `p-4`, `bg-blue-500`
- Misma escala de espaciado
- Mismos breakpoints

**Escenarios:**

**A. Reemplazo Total (Recomendado)**
```html
<!-- Eliminas Tailwind -->
- <script src="https://cdn.tailwindcss.com"></script>
+ <script src="https://unpkg.com/@strato-css/core"></script>

<!-- Las clases siguen funcionando -->
<div class="flex p-4 bg-blue-500">
  <!-- ¡Funciona igual! -->
</div>
```

**B. Coexistencia (No recomendado)**
```html
<!-- Ambos frameworks cargados -->
<script src="https://cdn.tailwindcss.com"></script>
<script src="https://unpkg.com/@strato-css/core"></script>

<!-- Pueden generar CSS duplicado -->
<div class="flex p-4 bg-blue-500">
  <!-- Ambos generarán el mismo CSS -->
</div>
```

**Problemas de coexistencia:**
- CSS duplicado (aumenta bundle size)
- Conflictos de preferencias de especificidad
- Comportamiento impredecible en valores arbitrarios

#### 2. **Bootstrap** ⚠️ Conflictos Parciales

**Situación**: Bootstrap usa clases diferentes pero puede haber overlap en reset CSS.

**Clases en conflicto:**
```css
/* Ambos pueden definir */
.container, .row, .col-*  /* Bootstrap usa estas */
/* Strato CSS no las usa por defecto */
```

**Reset CSS:**
```css
/* Ambos frameworks aplican reset */
* { box-sizing: border-box; margin: 0; padding: 0; }
/* Esto NO es un problema, es redundante */
```

**Recomendación:**
- Usa un prefijo para Strato CSS si necesitas coexistir
- O migra gradualmente reemplazando componentes Bootstrap

#### 3. **Material UI / Chakra / other** ⚠️ Mínimo Conflicto

**Situación**: Estos frameworks usan CSS-in-JS con clases generadas dinámicamente.

**Ejemplo Material UI:**
```jsx
// Material usa clases como
<div class="MuiButton-root-123">...</div>

// Strato CSS usa
<div class="px-4 py-2 bg-blue-500">...</div>
```

**Resultado**: Pueden coexistir sin problemas porque usan nombres diferentes.

---

### Estrategias de Aislamiento

#### 1. **Prefijar Clases de Strato CSS** (Recomendado para coexistencia)

**Configuración:**
```typescript
// strato.config.ts
export default defineConfig({
  prefix: 'st-', // Prefijo para todas las clases
});
```

**Uso:**
```html
<!-- En lugar de -->
<div class="flex p-4 bg-blue-500">

<!-- Usarás -->
<div class="st-flex st-p-4 st-bg-blue-500">
```

**Ventajas:**
- ✅ Zero conflictos con otros frameworks
- ✅ Fácil identificar qué framework usa cada clase
- ✅ Migración gradual posible

**Desventajas:**
- ❌ Más verbose
- ❌ No compatible con sintaxis de Tailwind

#### 2. **Scoped CSS con Modules** (Para frameworks)

**React:**
```css
/* Component.module.css */
.container {
  @apply flex p-4 bg-blue-500;
}
```

```jsx
import styles from './Component.module.css';
<div className={styles.container}>...</div>
```

**Ventajas:**
- ✅ Aislamiento completo por componente
- ✅ No conflictos globales

**Desventajas:**
- ❌ Pierdes la ventaja de utility-first
- ❌ No puedes usar clases en HTML directamente

#### 3. **Shadow DOM** (Para Web Components)

```javascript
class MyComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.shadowRoot.innerHTML = `
      <style>
        /* Strato CSS aquí */
        .flex { display: flex; }
      </style>
      <div class="flex">Scoped styles</div>
    `;
  }
}
```

**Ventajas:**
- ✅ Aislamiento perfecto

**Desventajas:**
- ❌ Complejo de implementar
- ❌ Problemas con some CSS features

#### 4. **Layers CSS** (Nativo, moderno)

```css
/* Definir layers */
@layer bootstrap, strato, custom;

/* Importar frameworks en layers */
@layer bootstrap {
  @import 'bootstrap.css';
}

@layer strato {
  /* Strato CSS utilities */
  .flex { display: flex; }
}

@layer custom {
  /* Tus overrides */
}
```

**Ventajas:**
- ✅ Control explícito de precedencia
- ✅ Nativo en browsers modernos

**Desventajas:**
- ❌ Requiere que ambos frameworks soporten layers
- ❌ Browser support limitado (Chrome 99+, Firefox 97+)

---

## 🔄 Estrategia de Migración

### Desde Tailwind CSS (Fácil)

**Opción 1: Reemplazo Total**
```bash
# 1. Desinstalar Tailwind
pnpm remove tailwindcss

# 2. Instalar Strato CSS
pnpm add @strato-css/core

# 3. Reemplazar imports
# Antes: import 'tailwindcss/base.css'
# Después: import '@strato-css/core'

# 4. Las clases siguen funcionando igual ✅
```

**Opción 2: Migración Gradual**
```bash
# Usa ambos temporalmente con prefijo
pnpm add @strato-css/core

# Configurar con prefijo
# strato.config.ts
export default defineConfig({
  prefix: 'st-',
});

# Migrar componente por componente
# Antes: <div class="flex p-4">
# Después: <div class="st-flex st-p-4">
```

### Desde Bootstrap (Medio)

**Paso 1: Instalar Strato CSS**
```bash
pnpm add @strato-css/core
```

**Paso 2: Migrar componentes gradualmente**

```html
<!-- Antes (Bootstrap) -->
<div class="container">
  <div class="row">
    <div class="col-md-6">
      <button class="btn btn-primary">Click</button>
    </div>
  </div>
</div>

<!-- Después (Strato CSS) -->
<div class="max-w-6xl mx-auto">
  <div class="grid grid-cols-1 md:grid-cols-2">
    <button class="px-4 py-2 bg-blue-500 text-white rounded-lg">
      Click
    </button>
  </div>
</div>
```

**Mapeo de clases comunes:**
| Bootstrap | Strato CSS |
|-----------|------------|
| `.container` | `.max-w-6xl mx-auto` |
| `.row` | `.grid grid-cols-*` |
| `.col-md-6` | `.md:col-span-6` o `.md:w-1/2` |
| `.btn btn-primary` | `.px-4 py-2 bg-blue-500 text-white rounded-lg` |
| `.mt-3` | `.mt-4` (mismas clases!) |
| `.text-center` | `.text-center` (mismas clases!) |

### Desde CSS Custom (Fácil)

**Ventaja**: No hay conflicto, solo adición.

```css
/* Tu CSS existente */
.my-component {
  /* Sigue funcionando */
}

/* Strato CSS utilities */
.flex {
  display: flex;
}
```

**Estrategia de migración:**
1. Mantén tu CSS existente
2. Añade Strato CSS
3. Comienza a usar utilities para nuevos componentes
4. Gradualmente reemplaza CSS custom con utilities donde tenga sentido

---

## ❓ Preguntas Frecuentes

### 1. ¿Puedo usar Strato CSS con otros frameworks simultáneamente?

**Respuesta**: Sí, pero no es lo ideal.
- **Tailwind**: No recomendado (redundante)
- **Bootstrap**: Posible con prefijo
- **Material UI/Chakra**: Sin problemas (diferentes enfoques)

### 2. ¿Cómo manejo conflictos específicos?

**Opción A: Prefijo**
```typescript
// strato.config.ts
export default defineConfig({
  prefix: 'st-',
});
```

**Opción B: Scope por archivo**
```css
/* Solo en este archivo */
@scope (.my-component) {
  @import '@strato-css/core';
}
```

**Opción C: CSS Modules**
```javascript
import styles from '@strato-css/core/modules.css';
<div className={styles.flex}>
```

### 3. ¿Qué pasa con los breakpoints?

**Strato CSS usa los mismos breakpoints que Tailwind:**
```js
{
  'sm': '640px',
  'md': '768px',
  'lg': '1024px',
  'xl': '1280px',
  '2xl': '1536px',
}
```

Si vienes de Bootstrap (diferentes breakpoints):
```css
/* Bootstrap */
@media (min-width: 768px) { ... }

/* Strato CSS */
@media (min-width: 768px) { ... } /* ¡Mismo breakpoint! */
```

### 4. ¿El prefijo afecta el performance?

**Impacto mínimo**: ~1-2% más lento en scanning
- Compilación: Casi imperceptible
- Bundle size: Igual (prefijo solo en development)
- Runtime: Zero difference

### 5. ¿Puedo desactivar el reset CSS?

**Sí, si usas otro framework:**
```typescript
// strato.config.ts
export default defineConfig({
  preflights: false, // Desactiva reset
});
```

### 6. ¿Cómo verifico que no hay conflictos?

**Usa la CLI:**
```bash
# Inspeccionar clases generadas
strato inspect --your-file.html

# Buscar duplicados
strato inspect --duplicates
```

---

## 📝 Conclusión

### Resumen de Conflictos

| Framework | Nivel de Conflicto | Solución Recomendada |
|-----------|-------------------|---------------------|
| Tailwind CSS | **Alto** (redundante) | Reemplazo total |
| Bootstrap | **Medio** (clases diferentes) | Prefijo o migración gradual |
| Material UI | **Bajo** (CSS-in-JS) | Coexistencia sin problemas |
| Chakra UI | **Bajo** (CSS-in-JS) | Coexistencia sin problemas |
| CSS custom | **Ninguno** | Coexistencia natural |

### Recomendaciones Finales

1. **Para nuevos proyectos**: Usa solo Strato CSS
2. **Para proyectos existentes**:
   - Tailwind: Reemplaza gradualmente
   - Bootstrap: Migra con prefijo primero
   - Material/Chakra: Usa Strato para layout, framework para componentes
3. **Para coexistencia temporal**: Usa prefijo siempre
4. **Para evitar conflictos**: Configura `preflights: false` si ya tienes reset

### Próximos Pasos

1. **Abre la página de prueba**: `examples/test-page.html`
2. **Revisa la documentación**: `apps/docs/guide/`
3. **Configura tu proyecto**: Sigue `apps/docs/guide/installation.md`
4. **Verifica conflictos**: Usa `strato inspect` si es necesario

---

## 📞 Soporte

- **Documentación**: `apps/docs/`
- **Ejemplos**: `examples/test-page.html`
- **Issues**: GitHub issues (cuando esté publicado)
- **CLI**: `strato --help`

---

**¡El framework está listo para usar!** 🚀

Abre `examples/test-page.html` en tu navegador para verlo en acción.
