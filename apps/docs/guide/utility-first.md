# Utility-First

The utility-first approach is the foundation of Strato CSS. Learn how to think in utilities and build custom designs without leaving your HTML.

## What is Utility-First?

Traditional CSS frameworks provide pre-designed components (buttons, cards, navbars). You customize these components to match your design.

Strato CSS takes a different approach - it provides low-level utility classes that let you build completely custom designs by composing small, single-purpose classes together.

### Traditional CSS

```css
/* styles.css */
.card {
  background-color: white;
  border-radius: 0.5rem;
  padding: 1.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.card-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: #111827;
}
```

```html
<div class="card">
  <h2 class="card-title">Card Title</h2>
</div>
```

### Utility-First Approach

```html
<div class="bg-white rounded-lg p-6 shadow-md">
  <h2 class="text-2xl font-bold text-gray-900 mb-4">Card Title</h2>
</div>
```

## Benefits

### 1. No Context Switching

Build your entire UI without leaving your HTML. No need to jump between HTML and CSS files.

### 2. No Naming Things

Stop wasting mental energy coming up with class names like `card__title--large`.

### 3. Responsive Design

Build responsive designs directly in your markup with breakpoint prefixes.

```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <!-- Responsive grid -->
</div>
```

### 4. Pseudo-Classes

Handle hover, focus, and other states with variant prefixes.

```html
<button class="bg-blue-500 hover:bg-blue-700 focus:ring-2 focus:ring-blue-300">
  Button with states
</button>
```

### 5. Consistent Design System

Work within a constrained design system for consistent, maintainable styles.

## How to Use Utilities

### Combining Utilities

Combine multiple utilities to create complex designs:

```html
<div class="flex items-center gap-4 p-6 bg-white rounded-lg shadow-md border border-gray-200">
  <img src="avatar.jpg" class="w-16 h-16 rounded-full object-cover" />
  <div class="flex-1">
    <h3 class="text-lg font-semibold text-gray-900">John Doe</h3>
    <p class="text-sm text-gray-600">Software Engineer</p>
  </div>
  <button class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
    Follow
  </button>
</div>
```

### Responsive Design

Add breakpoint prefixes to apply utilities at specific screen sizes:

```html
<div class="w-full md:w-1/2 lg:w-1/3 p-4">
  Responsive width and padding
</div>
```

**Breakpoints:**
- `sm:` - 640px and up
- `md:` - 768px and up
- `lg:` - 1024px and up
- `xl:` - 1280px and up
- `2xl:` - 1536px and up

### Dark Mode

Use the `dark:` prefix for dark mode styles:

```html
<div class="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
  Adapts to theme
</div>
```

### State Variants

Apply styles on hover, focus, active, and more:

```html
<!-- Hover -->
<button class="bg-blue-500 hover:bg-blue-600">
  Hover me
</button>

<!-- Focus -->
<input class="border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200" />

<!-- Active -->
<button class="bg-blue-500 active:bg-blue-700">
  Press me
</button>

<!-- Disabled -->
<button class="bg-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed" disabled>
  Disabled button
</button>
```

### Group Variants

Style child elements based on parent state:

```html
<div class="group">
  <h3 class="text-gray-900 group-hover:text-blue-500">
    Changes color on parent hover
  </h3>
</div>
```

### Arbitrary Values

Use arbitrary values for one-off designs:

```html
<div class="p-[2.5rem] bg-[#1da1f2] text-[14px]">
  Custom values
</div>
```

## Common Patterns

### Center Content

```html
<div class="flex items-center justify-center min-h-screen">
  Centered content
</div>
```

### Flexbox Layout

```html
<div class="flex items-center gap-4">
  <div>Item 1</div>
  <div>Item 2</div>
  <div class="ml-auto">Item 3 (right-aligned)</div>
</div>
```

### Grid Layout

```html
<div class="grid grid-cols-3 gap-6">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>
```

### Card Component

```html
<div class="max-w-md p-6 bg-white rounded-lg shadow-md">
  <img src="image.jpg" class="w-full h-48 object-cover rounded-lg mb-4" />
  <h3 class="text-xl font-bold text-gray-900 mb-2">Card Title</h3>
  <p class="text-gray-600">Card description goes here.</p>
</div>
```

### Button Component

```html
<button class="px-6 py-3 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-300 transition-colors">
  Button
</button>
```

### Input Component

```html
<input
  type="text"
  placeholder="Enter text..."
  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
/>
```

## Extracting Components

When a utility pattern becomes common, extract it to a shortcut:

### In strato.config.js

```javascript
export default {
  shortcuts: {
    'card': 'p-6 bg-white rounded-lg shadow-md',
    'btn': 'px-4 py-2 rounded-lg font-medium transition-colors',
    'btn-primary': 'btn bg-blue-500 text-white hover:bg-blue-600',
    'input': 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none',
  }
};
```

### Use in HTML

```html
<div class="card">
  <h3 class="text-xl font-bold mb-2">Title</h3>
  <input type="text" class="input" />
  <button class="btn-primary">Submit</button>
</div>
```

## Best Practices

### 1. Start with Mobile

Build mobile-first, add responsive prefixes for larger screens:

```html
<!-- Good -->
<div class="p-4 md:p-6 lg:p-8">
  Mobile padding with responsive overrides
</div>

<!-- Avoid -->
<div class="p-8 sm:p-4">
  Don't override on smaller screens
</div>
```

### 2. Use Meaningful Combinations

```html
<!-- Good - semantic spacing -->
<div class="space-y-4">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>

<!-- Avoid - manual spacing -->
<div class="mb-4">Item 1</div>
<div class="mb-4">Item 2</div>
<div>Item 3</div>
```

### 3. Leverage Shortcuts

Extract repeated patterns to shortcuts:

```html
<!-- Good - using shortcut -->
<button class="btn-primary">Click me</button>

<!-- Avoid - repeating utilities -->
<button class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">Click me</button>
```

### 4. Don't Fight the Framework

Work with the constrained system instead of fighting it:

```html
<!-- Good - using scale -->
<div class="p-6">Padding on the scale</div>

<!-- Avoid - arbitrary values (unless needed) -->
<div class="p-[1.537rem]">Custom padding</div>
```

## When NOT to Use Utilities

Some situations are better served by traditional CSS:

### Complex Animations

```css
@keyframes slideIn {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(0);
  }
}

.slide-in {
  animation: slideIn 0.3s ease-out;
}
```

### Third-Party Components

When using library components, keep their existing classes and use utilities for layout:

```html
<div class="flex items-center gap-4">
  <DatePicker className="custom-datepicker" />
  <Select className="custom-select" />
</div>
```

### One-off Complex Styles

For very complex, one-off styles, use traditional CSS:

```html
<div class="complex-gradient-border">
  <!-- Complex border that's hard with utilities -->
</div>
```

## Learning Resources

- [Utilities Reference](/utilities/spacing) - Complete utility reference
- [Responsive Design](/guide/responsive) - Building responsive layouts
- [Dark Mode](/guide/dark-mode) - Dark mode implementation
- [States](/guide/states) - Hover, focus, and more

---

<Callout type="tip">
  **Pro Tip**: Use the [CLI inspect command](/cli/inspect) to see what CSS gets generated for your utilities: `strato inspect "flex items-center gap-4"`
</Callout>
