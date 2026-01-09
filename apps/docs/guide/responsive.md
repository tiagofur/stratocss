# Responsive Design

Build responsive designs with Strato CSS's mobile-first breakpoint system.

## Mobile-First Approach

Strato CSS uses a mobile-first breakpoint system. Start by designing for mobile, then add responsive prefixes for larger screens.

```html
<!-- Mobile: 1 column, md+: 2 columns, lg+: 3 columns -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>
```

## Breakpoints

Default breakpoints:

| Breakpoint | Min Width | CSS |
|-----------|-----------|-----|
| `sm` | 640px | `@media (min-width: 640px)` |
| `md` | 768px | `@media (min-width: 768px)` |
| `lg` | 1024px | `@media (min-width: 1024px)` |
| `xl` | 1280px | `@media (min-width: 1280px)` |
| `2xl` | 1536px | `@media (min-width: 1536px)` |

### Customizing Breakpoints

```javascript
// strato.config.js
export default {
  theme: {
    breakpoints: {
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
      // Custom breakpoints
      'tablet': '800px',
      'desktop': '1200px',
    }
  }
};
```

## Responsive Modifiers

Prefix any utility with a breakpoint to apply it at that screen size and above.

### Width Utilities

```html
<!-- Full width on mobile, half on tablet, third on desktop -->
<div class="w-full md:w-1/2 lg:w-1/3">
  Responsive width
</div>

<!-- Fixed widths at different breakpoints -->
<div class="w-full md:w-96 lg:w-[500px]">
  Responsive fixed width
</div>
```

### Display Utilities

```html
<!-- Hidden on mobile, visible on tablet+ -->
<div class="hidden md:block">
  Only visible on larger screens
</div>

<!-- Block on mobile, flex on tablet+ -->
<div class="block md:flex items-center">
  Changes display property
</div>
```

### Flexbox Utilities

```html
<!-- Column on mobile, row on tablet+ -->
<div class="flex flex-col md:flex-row gap-4">
  <div>Item 1</div>
  <div>Item 2</div>
</div>

<!-- Responsive alignment -->
<div class="flex flex-col md:flex-row items-start md:items-center">
  Changes alignment at breakpoints
</div>
```

### Spacing Utilities

```html
<!-- More padding on larger screens -->
<div class="p-4 md:p-6 lg:p-8">
  Responsive padding
</div>

<!-- Responsive margins -->
<div class="mt-4 md:mt-6 lg:mt-8">
  Responsive margin
</div>

<!-- Responsive gaps -->
<div class="flex flex-col gap-2 md:gap-4 lg:gap-6">
  Responsive gap
</div>
```

### Typography Utilities

```html
<!-- Larger text on bigger screens -->
<h1 class="text-2xl md:text-4xl lg:text-6xl">
  Responsive heading
</h1>

<!-- Responsive font weights -->
<p class="text-base md:text-lg lg:text-xl">
  Responsive paragraph
</p>
```

### Grid Utilities

```html
<!-- 1 column on mobile, 2 on tablet, 3 on desktop -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>

<!-- Responsive grid template areas -->
<div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
  <div class="md:col-span-2 lg:col-span-3">
    Spans multiple columns on larger screens
  </div>
</div>
```

## Common Patterns

### Responsive Navigation

```html
<nav class="flex items-center justify-between">
  <div class="text-xl font-bold">Logo</div>

  <!-- Mobile: hamburger menu (hidden on desktop) -->
  <button class="md:hidden">
    Menu
  </button>

  <!-- Desktop: navigation links (hidden on mobile) -->
  <div class="hidden md:flex items-center gap-6">
    <a href="#" class="text-gray-700 hover:text-blue-500">Home</a>
    <a href="#" class="text-gray-700 hover:text-blue-500">About</a>
    <a href="#" class="text-gray-700 hover:text-blue-500">Contact</a>
  </div>
</nav>
```

### Responsive Grid Layout

```html
<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
  <!-- Card 1 -->
  <div class="p-6 bg-white rounded-lg shadow-md">
    <h3 class="text-lg font-semibold mb-2">Card 1</h3>
    <p class="text-gray-600">Content</p>
  </div>

  <!-- Card 2 -->
  <div class="p-6 bg-white rounded-lg shadow-md">
    <h3 class="text-lg font-semibold mb-2">Card 2</h3>
    <p class="text-gray-600">Content</p>
  </div>

  <!-- More cards... -->
</div>
```

### Responsive Container

```html
<div class="container mx-auto px-4 sm:px-6 lg:px-8">
  <div class="max-w-7xl mx-auto">
    <!-- Content -->
  </div>
</div>
```

### Responsive Cards

```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <div class="p-4 md:p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
    <img src="image.jpg" class="w-full h-48 object-cover rounded-lg mb-4" />
    <h3 class="text-lg md:text-xl font-semibold mb-2">Title</h3>
    <p class="text-sm md:text-base text-gray-600">Description</p>
  </div>
</div>
```

### Responsive Sidebar Layout

```html
<div class="flex flex-col md:flex-row">
  <!-- Sidebar -->
  <aside class="w-full md:w-64 p-4 bg-gray-100">
    <nav class="space-y-2">
      <a href="#" class="block p-2 hover:bg-gray-200 rounded">Link 1</a>
      <a href="#" class="block p-2 hover:bg-gray-200 rounded">Link 2</a>
    </nav>
  </aside>

  <!-- Main content -->
  <main class="flex-1 p-4 md:p-8">
    <h1 class="text-2xl md:text-3xl font-bold mb-6">Main Content</h1>
    <p class="text-gray-700">Content goes here...</p>
  </main>
</div>
```

### Responsive Hero Section

```html
<section class="relative px-4 py-20 md:py-32 lg:py-40 bg-gradient-to-r from-blue-500 to-purple-600">
  <div class="max-w-4xl mx-auto text-center">
    <h1 class="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
      Responsive Hero Title
    </h1>
    <p class="text-lg md:text-xl text-white/90 mb-8">
      Hero description text that adapts to screen size
    </p>
    <div class="flex flex-col sm:flex-row gap-4 justify-center">
      <button class="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100">
        Primary Action
      </button>
      <button class="px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10">
        Secondary Action
      </button>
    </div>
  </div>
</section>
```

## Stacking Utilities

Apply multiple responsive utilities:

```html
<div class="
  text-sm md:text-base lg:text-lg
  p-4 md:p-6 lg:p-8
  bg-white md:bg-gray-50 lg:bg-gray-100
">
  Multiple responsive utilities
</div>
```

## Responsive Container Queries

For component-level responsiveness, use container queries:

```html
<div class="@container">
  <div class="@lg:text-xl">
    Responsive text based on container, not viewport
  </div>
</div>
```

## Best Practices

### 1. Start Mobile-First

```html
<!-- Good -->
<div class="p-4 md:p-6 lg:p-8">
  Start with mobile, add larger screen overrides
</div>

<!-- Avoid -->
<div class="p-8 md:p-4">
  Don't start with desktop and override down
</div>
```

### 2. Use Semantic Breakpoints

```html
<!-- Good - descriptive breakpoints -->
<div class="hidden md:flex">
  Meaningful breakpoint choice
</div>

<!-- Avoid - too many breakpoints -->
<div class="p-2 sm:p-3 md:p-4 lg:p-5 xl:p-6 2xl:p-7">
  Over-engineered responsive design
</div>
```

### 3. Test Real Devices

```html
<!-- Test on actual devices, not just browser resize -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  Touch targets should be large enough on mobile
</div>
```

## Hide Elements at Breakpoints

```html
<!-- Hide on mobile, show on tablet+ -->
<div class="hidden md:block">Desktop only</div>

<!-- Show on mobile, hide on tablet+ -->
<div class="block md:hidden">Mobile only</div>

<!-- Hide on all by default, show at specific breakpoint -->
<div class="hidden lg:block">Large screens only</div>
```

## Next Steps

- [Dark Mode](/guide/dark-mode) - Add dark mode support
- [States](/guide/states) - Handle hover, focus, and more
- [Utilities Reference](/utilities/spacing) - Complete utility reference

---

<Callout type="tip">
  **Pro Tip**: Use browser DevTools responsive design mode to test your breakpoints quickly. Press Ctrl+Shift+M (Cmd+Shift+M on Mac) to toggle device emulation.
</Callout>
