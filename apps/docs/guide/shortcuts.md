# Shortcuts

Create reusable component abstractions with shortcuts - combinations of utilities that you can reference with a single class.

## What are Shortcuts?

Shortcuts let you create semantic aliases for common utility combinations. They're perfect for component-like patterns.

```javascript
export default {
  shortcuts: {
    'btn': 'px-4 py-2 rounded font-medium transition-colors',
    'btn-primary': 'btn bg-blue-500 text-white hover:bg-blue-600',
  }
};
```

Usage:

```html
<!-- Instead of this -->
<button class="px-4 py-2 rounded font-medium transition-colors bg-blue-500 text-white hover:bg-blue-600">
  Button
</button>

<!-- Use this -->
<button class="btn-primary">Button</button>
```

## Basic Shortcuts

Define simple utility combinations:

```javascript
export default {
  shortcuts: {
    // Buttons
    'btn': 'px-4 py-2 rounded-lg font-medium transition-colors',
    'btn-sm': 'px-3 py-1.5 text-sm rounded',
    'btn-lg': 'px-6 py-3 text-lg rounded-lg',

    // Cards
    'card': 'bg-white rounded-lg shadow-md p-6',
    'card-hover': 'card hover:shadow-lg transition-shadow',

    // Layout
    'container': 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
    'flex-center': 'flex items-center justify-center',
    'flex-between': 'flex items-center justify-between',
  }
};
```

## Shortcut Inheritance

Shortcuts can reference other shortcuts:

```javascript
export default {
  shortcuts: {
    // Base button
    'btn': 'px-4 py-2 rounded-lg font-medium transition-colors',

    // Button variants (inherit from base)
    'btn-primary': 'btn bg-blue-500 text-white hover:bg-blue-600',
    'btn-secondary': 'btn bg-gray-200 text-gray-900 hover:bg-gray-300',
    'btn-danger': 'btn bg-red-500 text-white hover:bg-red-600',
    'btn-success': 'btn bg-green-500 text-white hover:bg-green-600',

    // Button sizes
    'btn-sm': 'btn px-3 py-1.5 text-sm rounded',
    'btn-lg': 'btn px-6 py-3 text-lg rounded-lg',
  }
};
```

## Dynamic Shortcuts

Use functions to create dynamic shortcuts:

```javascript
export default {
  shortcuts: {
    // Dynamic button with color
    'btn': (color = 'blue') => `px-4 py-2 rounded-lg font-medium bg-${color}-500 text-white hover:bg-${color}-600 transition-colors`,
  }
};
```

Usage:

```html
<button class="btn-blue">Blue button</button>
<button class="btn-green">Green button</button>
```

## Responsive Shortcuts

Include responsive utilities in shortcuts:

```javascript
export default {
  shortcuts: {
    'container': 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
    'responsive-text': 'text-sm md:text-base lg:text-lg',
    'responsive-padding': 'p-4 md:p-6 lg:p-8',
  }
};
```

## Dark Mode Shortcuts

Include dark mode utilities:

```javascript
export default {
  shortcuts: {
    'card': 'bg-white dark:bg-gray-800 rounded-lg shadow-md p-6',
    'text-adaptive': 'text-gray-900 dark:text-white',
    'bg-adaptive': 'bg-white dark:bg-gray-900',
  }
};
```

## State Shortcuts

Include hover, focus, and other states:

```javascript
export default {
  shortcuts: {
    'link': 'text-blue-500 hover:text-blue-700 underline transition-colors',
    'input': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none',
    'btn-primary': 'px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 transition-all',
  }
};
```

## Semantic Component Shortcuts

Create meaningful component names:

```javascript
export default {
  shortcuts: {
    // Navigation
    'nav': 'flex items-center justify-between px-6 py-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800',
    'nav-link': 'text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 px-4 py-2 rounded-lg transition-colors',

    // Cards
    'feature-card': 'p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-700',
    'testimonial-card': 'p-8 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl shadow-lg',

    // Forms
    'form-group': 'mb-6',
    'form-label': 'block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2',
    'form-input': 'w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-900 outline-none transition-all',

    // Alerts
    'alert': 'p-4 rounded-lg border',
    'alert-info': 'alert bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200',
    'alert-success': 'alert bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-800 dark:text-green-200',
    'alert-warning': 'alert bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-200',
    'alert-error': 'alert bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200',
  }
};
```

## Layout Shortcuts

Create reusable layout patterns:

```javascript
export default {
  shortcuts: {
    // Grid layouts
    'grid-2': 'grid grid-cols-1 md:grid-cols-2 gap-6',
    'grid-3': 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
    'grid-4': 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6',

    // Flex layouts
    'flex-v-center': 'flex items-center',
    'flex-h-center': 'flex justify-center',
    'flex-center': 'flex items-center justify-center',
    'flex-between': 'flex items-center justify-between',
    'flex-col': 'flex flex-col',
    'flex-col-center': 'flex flex-col items-center justify-center',

    // Spacing
    'space-y': 'space-y-4',
    'space-x': 'space-x-4',
    'gap': 'gap-4',
    'p-section': 'px-4 py-12 md:py-20 lg:py-24',
  }
};
```

## Typography Shortcuts

Define text patterns:

```javascript
export default {
  shortcuts: {
    // Headings
    'h1': 'text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white',
    'h2': 'text-3xl md:text-4xl font-bold text-gray-900 dark:text-white',
    'h3': 'text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white',
    'h4': 'text-xl md:text-2xl font-semibold text-gray-900 dark:text-white',

    // Body text
    'body': 'text-base text-gray-700 dark:text-gray-300',
    'body-lg': 'text-lg text-gray-700 dark:text-gray-300',
    'body-sm': 'text-sm text-gray-600 dark:text-gray-400',

    // Special text
    'text-gradient': 'bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-600',
    'text-muted': 'text-gray-500 dark:text-gray-400',
    'text-primary': 'text-blue-500 dark:text-blue-400',
  }
};
```

## Animation Shortcuts

Create reusable animation patterns:

```javascript
export default {
  shortcuts: {
    'fade-in': 'animate-fade-in',
    'slide-up': 'animate-slide-up',
    'scale-in': 'animate-scale-in',
    'spin-slow': 'animate-spin-slow',
    'bounce-on-hover': 'hover:animate-bounce',
    'pulse-on-hover': 'hover:animate-pulse',
  }
};
```

## Organizing Shortcuts

Group related shortcuts:

```javascript
export default {
  shortcuts: {
    // Base shortcuts
    ...baseShortcuts,

    // Component shortcuts
    ...componentShortcuts,

    // Layout shortcuts
    ...layoutShortcuts,

    // Typography shortcuts
    ...typographyShortcuts,
  }
};
```

## Complete Example

```javascript
export default {
  shortcuts: {
    // Buttons
    'btn': 'px-4 py-2 rounded-lg font-medium transition-colors',
    'btn-sm': 'btn px-3 py-1.5 text-sm rounded',
    'btn-lg': 'btn px-6 py-3 text-lg rounded-lg',
    'btn-primary': 'btn bg-blue-500 text-white hover:bg-blue-600 focus:ring-2 focus:ring-blue-300',
    'btn-secondary': 'btn bg-gray-200 text-gray-900 hover:bg-gray-300',
    'btn-danger': 'btn bg-red-500 text-white hover:bg-red-600',
    'btn-success': 'btn bg-green-500 text-white hover:bg-green-600',

    // Cards
    'card': 'bg-white dark:bg-gray-800 rounded-lg shadow-md p-6',
    'card-hover': 'card hover:shadow-xl transition-shadow',
    'card-compact': 'card p-4 shadow-sm',
    'card-elevated': 'card p-8 shadow-lg',

    // Layout
    'container': 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
    'section': 'p-section container',
    'grid-2': 'grid grid-cols-1 md:grid-cols-2 gap-6',
    'grid-3': 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
    'grid-4': 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6',
    'flex-center': 'flex items-center justify-center',
    'flex-between': 'flex items-center justify-between',

    // Typography
    'h1': 'text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white',
    'h2': 'text-3xl md:text-4xl font-bold text-gray-900 dark:text-white',
    'h3': 'text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white',
    'lead': 'text-xl text-gray-600 dark:text-gray-400 leading-relaxed',
    'body': 'text-base text-gray-700 dark:text-gray-300',

    // Forms
    'form-group': 'mb-6',
    'form-label': 'block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2',
    'form-input': 'w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all',
    'form-select': 'form-input',
    'form-textarea': 'form-input resize-y',

    // Navigation
    'navbar': 'flex items-center justify-between px-6 py-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800',
    'nav-link': 'text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 px-4 py-2 rounded-lg transition-colors',

    // Alerts
    'alert': 'p-4 rounded-lg border',
    'alert-info': 'alert bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200',
    'alert-success': 'alert bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-800 dark:text-green-200',
    'alert-warning': 'alert bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-200',
    'alert-error': 'alert bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200',
  }
};
```

## Best Practices

### 1. Use Semantic Names

```javascript
// Good - semantic
'btn-primary': 'bg-blue-500 text-white...',
'feature-card': 'p-6 bg-white rounded-lg...',

// Avoid - presentational
'blue-bg': 'bg-blue-500...',
'rounded-box': 'rounded-lg...',
```

### 2. Compose Shortcuts

```javascript
// Good - reusable base
'btn': 'px-4 py-2 rounded-lg font-medium',
'btn-primary': 'btn bg-blue-500 text-white',

// Avoid - repeating utilities
'btn': 'px-4 py-2 rounded-lg font-medium',
'btn-primary': 'px-4 py-2 rounded-lg font-medium bg-blue-500 text-white',
```

### 3. Include States and Responsive

```javascript
// Good - complete shortcut
'btn-primary': 'px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:ring-2 focus:ring-blue-300 transition-colors',

// Avoid - incomplete
'btn-primary': 'px-4 py-2 bg-blue-500 text-white',
```

### 4. Document Shortcuts

```javascript
export default {
  shortcuts: {
    // Button shortcuts
    'btn': 'px-4 py-2 rounded-lg font-medium', // Base button styles
    'btn-primary': 'btn bg-blue-500 text-white hover:bg-blue-600', // Primary action button
    'btn-secondary': 'btn bg-gray-200 text-gray-900 hover:bg-gray-300', // Secondary button
    'btn-lg': 'btn px-6 py-3 text-lg', // Large button size

    // Card shortcuts
    'card': 'bg-white dark:bg-gray-800 rounded-lg shadow-md p-6', // Standard card
    'card-hover': 'card hover:shadow-xl transition-shadow', // Card with hover effect
  }
};
```

## Next Steps

- [Rules](/guide/rules) - Create custom rules
- [Theme](/guide/theme) - Customize your theme
- [Presets](/guide/presets) - Create reusable presets

---

<Callout type="tip">
  **Pro Tip**: Use shortcuts for component patterns you use frequently. They make your HTML more readable and maintainable by abstracting common utility combinations.
</Callout>
