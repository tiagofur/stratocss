# 🚀 Quick Start Guide - Strato CSS

Guía rápida para empezar a usar Strato CSS en menos de 5 minutos.

## 📦 Instalación

### Opción 1: Vite (Recomendado)

```bash
# Crear proyecto Vite
pnpm create vite my-app --template react
cd my-app

# Instalar Strato CSS
pnpm add @strato-css/core

# Crear archivo de configuración
touch strato.config.js
```

**strato.config.js:**
```javascript
import { defineConfig } from '@strato-css/core';

export default defineConfig({
  // Opciones de configuración
  theme: {
    colors: {
      primary: '#3b82f6',
      secondary: '#8b5cf6',
    }
  }
});
```

**main.js (o main.jsx):**
```javascript
import '@strato-css/core'; // Importa las utilidades
import App from './App.jsx';
```

### Opción 2: Webpack

```bash
pnpm add @strato-css/core @strato-css/webpack
```

**webpack.config.js:**
```javascript
const StratoCssWebpackPlugin = require('@strato-css/webpack');

module.exports = {
  plugins: [
    StratoCssWebpackPlugin(),
  ],
};
```

### Opción 3: PostCSS

```bash
pnpm add @strato-css/core @strato-css/postcss
```

**postcss.config.js:**
```javascript
module.exports = {
  plugins: {
    '@strato-css/postcss': {},
  },
};
```

### Opción 4: CDN (Para pruebas rápidas)

```html
<!DOCTYPE html>
<html>
<head>
  <script src="https://unpkg.com/@strato-css/core"></script>
</head>
<body>
  <div class="flex items-center justify-center min-h-screen bg-gray-100">
    <h1 class="text-3xl font-bold text-blue-600">
      ¡Hola Strato CSS!
    </h1>
  </div>
</body>
</html>
```

---

## 🎨 Uso Básico

### 1. Clases de Utilidad

```html
<!-- Spacing -->
<div class="p-4 m-2">Padding y margin</div>
<div class="px-4 py-2">Padding horizontal y vertical</div>

<!-- Layout -->
<div class="flex items-center justify-between">
  Flexbox con alineación
</div>

<!-- Colors -->
<div class="bg-blue-500 text-white">
  Fondo azul con texto blanco
</div>

<!-- Typography -->
<h1 class="text-3xl font-bold text-gray-900">
  Título grande y negrita
</h1>
```

### 2. Responsive Design

```html
<!-- Mobile-first responsive -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <!-- 1 columna en mobile -->
  <!-- 2 columnas en tablets (md) -->
  <!-- 3 columnas en desktop (lg) -->
</div>
```

### 3. Estados Interactivos

```html
<!-- Hover states -->
<button class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
  Botón con hover
</button>

<!-- Focus states -->
<input class="border border-gray-300 rounded-lg focus:ring-2 focus:outline-none" />

<!-- Active states -->
<button class="px-4 py-2 bg-blue-500 active:bg-blue-700">
  Click me
</button>
```

### 4. Dark Mode

```html
<!-- Dark mode variant -->
<div class="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
  Cambia en modo oscuro
</div>
```

---

## 🏗️ Componentes Comunes

### Card

```html
<div class="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
  <h3 class="text-xl font-semibold text-gray-900 mb-2">Card Title</h3>
  <p class="text-gray-600">Card description goes here.</p>
</div>
```

### Button

```html
<button class="px-6 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors">
  Click Me
</button>

<!-- Variant: Outline -->
<button class="px-6 py-2 border border-blue-500 text-blue-500 rounded-lg font-medium hover:bg-blue-50">
  Outline Button
</button>
```

### Alert

```html
<div class="px-4 py-3 bg-blue-50 border-l-4 border-blue-500 rounded">
  <p class="text-sm text-blue-700 font-medium">Info: This is an alert.</p>
</div>

<!-- Warning -->
<div class="px-4 py-3 bg-yellow-50 border-l-4 border-yellow-500 rounded">
  <p class="text-sm text-yellow-700 font-medium">Warning: Be careful!</p>
</div>

<!-- Error -->
<div class="px-4 py-3 bg-red-50 border-l-4 border-red-500 rounded">
  <p class="text-sm text-red-700 font-medium">Error: Something went wrong.</p>
</div>
```

### Input

```html
<input
  type="text"
  placeholder="Enter text..."
  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:border-blue-500"
/>
```

### Navbar

```html
<nav class="bg-white shadow-md">
  <div class="max-w-6xl mx-auto px-4">
    <div class="flex justify-between items-center h-16">
      <div class="text-xl font-bold text-gray-900">Logo</div>
      <div class="flex gap-4">
        <a href="#" class="text-gray-600 hover:text-gray-900">Home</a>
        <a href="#" class="text-gray-600 hover:text-gray-900">About</a>
        <a href="#" class="text-gray-600 hover:text-gray-900">Contact</a>
      </div>
    </div>
  </div>
</nav>
```

---

## 🎯 Escala de Utilidades

### Spacing

```html
<!-- Padding: p-{side}-{size} -->
<div class="p-0">0</div>
<div class="p-1">0.25rem (4px)</div>
<div class="p-2">0.5rem (8px)</div>
<div class="p-4">1rem (16px)</div>
<div class="p-6">1.5rem (24px)</div>
<div class="p-8">2rem (32px)</div>

<!-- Margin: m-{side}-{size} -->
<div class="m-4">Margin en todos lados</div>
<div class="mx-auto">Centrado horizontal</div>
<div class="my-4">Margin vertical</div>
```

### Colors

```html
<!-- Background: bg-{color}-{shade} -->
<div class="bg-gray-50">Light gray</div>
<div class="bg-gray-100">Gray</div>
<div class="bg-blue-500">Blue</div>
<div class="bg-blue-600">Dark blue</div>

<!-- Text: text-{color}-{shade} -->
<p class="text-gray-900">Dark text</p>
<p class="text-gray-600">Medium gray</p>
<p class="text-blue-600">Blue text</p>
```

### Typography

```html
<!-- Font size: text-{size} -->
<h1 class="text-4xl">Extra large (2.25rem)</h1>
<h2 class="text-3xl">Very large (1.875rem)</h2>
<h3 class="text-2xl">Large (1.5rem)</h3>
<h4 class="text-xl">Medium large (1.25rem)</h4>
<p class="text-base">Base (1rem)</p>
<p class="text-sm">Small (0.875rem)</p>

<!-- Font weight: font-{weight} -->
<p class="font-normal">Normal (400)</p>
<p class="font-medium">Medium (500)</p>
<p class="font-semibold">Semibold (600)</p>
<p class="font-bold">Bold (700)</p>
```

### Borders

```html
<!-- Border radius: rounded-{size} -->
<div class="rounded">Small (0.25rem)</div>
<div class="rounded-lg">Medium (0.5rem)</div>
<div class="rounded-xl">Large (0.75rem)</div>
<div class="rounded-full">Full (9999px)</div>

<!-- Border: border-{width} border-{color} -->
<div class="border border-gray-300">Borde gris</div>
<div class="border-2 border-blue-500">Borde azul grueso</div>
```

### Shadows

```html
<div class="shadow">Sombra pequeña</div>
<div class="shadow-md">Sombra media</div>
<div class="shadow-lg">Sombra grande</div>
<div class="shadow-xl">Sombra extra grande</div>
```

---

## 📱 Breakpoints

```javascript
// Por defecto, estos son los breakpoints:
{
  'sm': '640px',   // Small tablets
  'md': '768px',   // Tablets
  'lg': '1024px',  // Laptops
  'xl': '1280px',  // Desktops
  '2xl': '1536px', // Large screens
}
```

**Uso:**
```html
<!-- Responsive classes -->
<div class="text-sm md:text-base lg:text-lg">
  Texto pequeño en mobile, mediano en tablet, grande en desktop
</div>

<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
  1 columna → 2 columnas → 4 columnas
</div>
```

---

## 🌙 Dark Mode

### Configuración

**strato.config.js:**
```javascript
export default defineConfig({
  darkMode: 'class', // O 'media' para preferencia del sistema
});
```

### Uso

```html
<!-- Agregar clase 'dark' al HTML -->
<html class="dark">
```

**Variantes dark:**
```html
<div class="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
  Claro en modo light, oscuro en modo dark
</div>

<button class="bg-blue-500 dark:bg-blue-700 text-white">
  Botón adaptativo
</button>
```

**Toggle con JavaScript:**
```javascript
// Toggle dark mode
function toggleDarkMode() {
  document.documentElement.classList.toggle('dark');
}
```

---

## 🔧 Personalización

### Custom Colors

**strato.config.js:**
```javascript
export default defineConfig({
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6',
        secondary: '#8b5cf6',
        brand: {
          light: '#60a5fa',
          DEFAULT: '#3b82f6',
          dark: '#2563eb',
        }
      }
    }
  }
});
```

**Uso:**
```html
<div class="bg-primary">Primary color</div>
<div class="bg-brand">Brand color</div>
<div class="bg-brand-light">Light brand</div>
```

### Custom Spacing

```javascript
export default defineConfig({
  theme: {
    extend: {
      spacing: {
        '128': '32rem',
        '144': '36rem',
      }
    }
  }
});
```

### Custom Fonts

```javascript
export default defineConfig({
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      }
    }
  }
});
```

---

## ⚡ Tips de Performance

### 1. JIT Compilation
Strato CSS solo genera el CSS que usas:

```html
<!-- Solo estas clases se generarán -->
<div class="flex bg-blue-500 p-4">
  <!-- Solo flex, bg-blue-500, p-4 están en el CSS final -->
</div>
```

### 2. PurgeCSS en Producción
```javascript
// strato.config.js
export default defineConfig({
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx,vue,svelte}',
  ],
});
```

### 3. Minificación
```bash
# Build para producción
pnpm build

# Output minificado automáticamente
```

---

## 🐛 Debugging

### Ver clases generadas

```bash
# CLI inspect
strato inspect index.html

# Ver todas las clases en tu proyecto
strato scan
```

### Ver CSS generado en el navegador

```javascript
// Console
console.log(getComputedStyle(document.querySelector('.bg-blue-500')));
```

---

## 📚 Recursos Adicionales

- **Documentación completa**: `apps/docs/guide/`
- **Página de prueba**: `examples/test-page.html`
- **Guía de migración**: `examples/README.md`
- **Referencia de utilidades**: `apps/docs/utilities/`
- **Integraciones**: `apps/docs/guide/frameworks.md`

---

## 🎓 Próximos Pasos

1. ✅ **Instalar Strato CSS** en tu proyecto
2. ✅ **Abrir** `examples/test-page.html` para ver ejemplos
3. ✅ **Leer** `apps/docs/guide/introduction.md` para entender el framework
4. ✅ **Revisar** `apps/docs/guide/utilities.md` para todas las utilidades
5. ✅ **Configurar** tu tema personalizado si es necesario
6. ✅ **Construir** tu proyecto con Strato CSS

---

**¡Listo para empezar! 🚀**

Abre la página de prueba y comienza a experimentar con las utilidades.
