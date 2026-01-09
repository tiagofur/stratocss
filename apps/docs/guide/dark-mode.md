# Dark Mode

Add dark mode support to your Strato CSS project with built-in dark mode utilities.

## Configuration

Strato CSS supports two dark mode strategies:

### Class Strategy (Recommended)

Use the `dark` class on a parent element to enable dark mode:

```html
<html class="dark">
  <!-- Dark mode is active -->
</html>
```

```javascript
// strato.config.js
export default {
  darkMode: 'class', // or 'media'
};
```

### Media Strategy

Use the user's system preference:

```javascript
// strato.config.js
export default {
  darkMode: 'media',
};
```

## Using Dark Mode Utilities

Prefix any utility with `dark:` to apply it in dark mode:

```html
<div class="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
  Adapts to light and dark mode
</div>
```

### Colors

```html
<!-- Background colors -->
<div class="bg-white dark:bg-gray-800">
  Light white, dark gray
</div>

<!-- Text colors -->
<p class="text-gray-900 dark:text-gray-100">
  Adapting text color
</p>

<!-- Border colors -->
<div class="border-gray-200 dark:border-gray-700">
  Responsive borders
</div>
```

### Complete Examples

#### Card Component

```html
<div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
  <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">
    Card Title
  </h3>
  <p class="text-gray-600 dark:text-gray-300">
    Card description that adapts to dark mode
  </p>
  <button class="mt-4 px-4 py-2 bg-blue-500 dark:bg-blue-600 text-white rounded-lg hover:bg-blue-600 dark:hover:bg-blue-700 transition-colors">
    Action
  </button>
</div>
```

#### Navigation Bar

```html
<nav class="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between h-16">
      <div class="text-xl font-bold text-gray-900 dark:text-white">
        Logo
      </div>
      <div class="flex items-center gap-6">
        <a href="#" class="text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400">
          Home
        </a>
        <a href="#" class="text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400">
          About
        </a>
      </div>
    </div>
  </div>
</nav>
```

#### Form Inputs

```html
<input
  type="text"
  placeholder="Enter text..."
  class="w-full px-4 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-lg focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-900 outline-none transition-all"
/>
```

#### Button Variants

```html
<!-- Primary button -->
<button class="px-6 py-2 bg-blue-500 dark:bg-blue-600 text-white rounded-lg hover:bg-blue-600 dark:hover:bg-blue-700 transition-colors">
  Primary
</button>

<!-- Secondary button -->
<button class="px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
  Secondary
</button>

<!-- Outline button -->
<button class="px-6 py-2 border-2 border-gray-900 dark:border-white text-gray-900 dark:text-white rounded-lg hover:bg-gray-900 dark:hover:bg-white dark:hover:text-gray-900 transition-colors">
  Outline
</button>
```

## Theme Toggle

### React Example

```tsx
import { useState, useEffect } from 'react';
import { useStrato } from '@strato-css/react';

function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check system preference or localStorage
    const dark = localStorage.getItem('dark') === 'true' ||
                window.matchMedia('(prefers-color-scheme: dark)').matches;
    setIsDark(dark);
  }, []);

  useEffect(() => {
    // Update DOM and localStorage
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('dark', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('dark', 'false');
    }
  }, [isDark]);

  const toggleClass = useStrato('p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors');

  return (
    <button
      className={toggleClass}
      onClick={() => setIsDark(!isDark)}
      aria-label="Toggle dark mode"
    >
      {isDark ? '🌞' : '🌙'}
    </button>
  );
}
```

### Vue Example

```vue
<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { useStrato } from '@strato-css/vue';

const isDark = ref(false);
const toggleClass = useStrato('p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors');

onMounted(() => {
  isDark.value = localStorage.getItem('dark') === 'true' ||
                window.matchMedia('(prefers-color-scheme: dark)').matches;
  updateTheme();
});

watch(isDark, updateTheme);

function updateTheme() {
  if (isDark.value) {
    document.documentElement.classList.add('dark');
    localStorage.setItem('dark', 'true');
  } else {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('dark', 'false');
  }
}

function toggle() {
  isDark.value = !isDark.value;
}
</script>

<template>
  <button
    :class="toggleClass"
    @click="toggle"
    aria-label="Toggle dark mode"
  >
    {{ isDark ? '🌞' : '🌙' }}
  </button>
</template>
```

### Svelte Example

```svelte
<script lang="ts">
  import { onMount } from 'svelte';
  import { strato } from '@strato-css/svelte';

  let isDark = false;

  onMount(() => {
    isDark = localStorage.getItem('dark') === 'true' ||
            window.matchMedia('(prefers-color-scheme: dark)').matches;
    updateTheme();
  });

  function updateTheme() {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('dark', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('dark', 'false');
    }
  }

  function toggle() {
    isDark = !isDark;
    updateTheme();
  }
</script>

<button
  use:strato="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
  on:click={toggle}
  aria-label="Toggle dark mode"
>
  {isDark ? '🌞' : '🌙'}
</button>
```

## Color Schemes

### Define Dark Mode Colors

```javascript
// strato.config.js
export default {
  darkMode: 'class',
  theme: {
    colors: {
      // Light mode colors
      white: '#ffffff',
      black: '#000000',
      gray: {
        50: '#f9fafb',
        100: '#f3f4f6',
        200: '#e5e7eb',
        300: '#d1d5db',
        400: '#9ca3af',
        500: '#6b7280',
        600: '#4b5563',
        700: '#374151',
        800: '#1f2937',
        900: '#111827',
      },
      // Brand colors
      primary: {
        50: '#eff6ff',
        100: '#dbeafe',
        200: '#bfdbfe',
        300: '#93c5fd',
        400: '#60a5fa',
        500: '#3b82f6',
        600: '#2563eb',
        700: '#1d4ed8',
        800: '#1e40af',
        900: '#1e3a8a',
      }
    }
  }
};
```

### Semantic Color Names

```javascript
export default {
  theme: {
    colors: {
      // Semantic color names for easier dark mode
      background: 'var(--color-background)',
      surface: 'var(--color-surface)',
      text: 'var(--color-text)',
      'text-secondary': 'var(--color-text-secondary)',
      border: 'var(--color-border)',
    }
  }
};
```

```css
/* CSS variables for themes */
:root {
  --color-background: #ffffff;
  --color-surface: #f9fafb;
  --color-text: #111827;
  --color-text-secondary: #6b7280;
  --color-border: #e5e7eb;
}

.dark {
  --color-background: #111827;
  --color-surface: #1f2937;
  --color-text: #f9fafb;
  --color-text-secondary: #9ca3af;
  --color-border: #374151;
}
```

## Common Dark Mode Patterns

### Gradients

```html
<div class="bg-gradient-to-r from-blue-500 to-purple-600 dark:from-blue-700 dark:to-purple-800">
  Dark mode gradient
</div>
```

### Shadows

```html
<div class="shadow-md dark:shadow-none">
  Lighter shadow in dark mode
</div>
```

### Opacity

```html
<div class="bg-white/80 dark:bg-gray-900/80 backdrop-blur">
  Semi-transparent backgrounds
</div>
```

### Images

```html
<img src="logo-light.png" class="block dark:hidden" alt="Logo light" />
<img src="logo-dark.png" class="hidden dark:block" alt="Logo dark" />
```

## Best Practices

### 1. Test Both Modes

```html
<!-- Always test your design in both light and dark mode -->
<div class="bg-white dark:bg-gray-900">
  Content
</div>
```

### 2. Maintain Contrast

```html
<!-- Good - sufficient contrast -->
<p class="text-gray-900 dark:text-gray-100">
  High contrast text
</p>

<!-- Avoid - low contrast -->
<p class="text-gray-500 dark:text-gray-600">
  Hard to read in both modes
</p>
```

### 3. Use Consistent Patterns

```html
<!-- Define consistent dark mode patterns -->
<div class="bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
  Standard pattern
</div>
```

### 4. Consider User Preference

```javascript
// Respect user's system preference
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
```

## Accessibility

Dark mode can reduce eye strain and save battery on OLED screens. Always provide a toggle and respect user preferences:

```html
<!-- Allow users to override system preference -->
<button
  class="p-2 rounded-lg bg-gray-200 dark:bg-gray-700"
  onClick="toggleDarkMode()"
  aria-label="Toggle dark mode"
>
  Toggle theme
</button>
```

## Next Steps

- [States](/guide/states) - Handle hover, focus, and more
- [Responsive Design](/guide/responsive) - Build responsive layouts
- [Theme](/guide/theme) - Customize your theme

---

<Callout type="info">
  **Accessibility**: Always provide sufficient color contrast in both light and dark modes. Use tools like [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) to verify your colors meet WCAG AA standards (4.5:1 for normal text, 3:1 for large text).
</Callout>
