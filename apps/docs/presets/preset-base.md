# Preset Base

The base preset provides Tailwind-compatible utilities for building modern web interfaces.

## Installation

```bash
pnpm add -D @strato-css/preset-base
```

## Usage

```javascript
// strato.config.js
export default {
  presets: [
    require('@strato-css/preset-base')
  ]
};
```

## Features

- **145+ utilities** covering all common CSS properties
- **Responsive variants** - sm, md, lg, xl, 2xl breakpoints
- **Dark mode support** - Built-in dark mode utilities
- **State variants** - hover, focus, active, disabled states
- **Default theme** - Complete design system
- **TypeScript support** - Fully typed

## Included Utilities

### Layout

- Display utilities: `block`, `inline-block`, `flex`, `grid`, `hidden`, etc.
- Position utilities: `relative`, `absolute`, `fixed`, `sticky`
- Overflow utilities: `overflow-auto`, `overflow-hidden`, etc.

### Spacing

- Padding: `p-0` through `p-64`, `pt-*`, `pr-*`, `pb-*`, `pl-*`, `px-*`, `py-*`
- Margin: `m-0` through `m-64`, `mt-*`, `mr-*`, `mb-*`, `ml-*`, `mx-*`, `my-*`
- Negative margins: `-m-*`, `-mt-*`, `-mb-*`, etc.
- Gap: `gap-0` through `gap-24`
- Space between: `space-y-*`, `space-x-*`

### Flexbox

- Direction: `flex-row`, `flex-col`, `flex-row-reverse`, `flex-col-reverse`
- Wrap: `flex-wrap`, `flex-nowrap`
- Align items: `items-start`, `items-center`, `items-end`, `items-stretch`
- Justify content: `justify-start`, `justify-center`, `justify-end`, `justify-between`
- Flex: `flex-1`, `flex-auto`, `flex-initial`, `flex-none`

### Grid

- Columns: `grid-cols-1` through `grid-cols-12`
- Rows: `grid-rows-1` through `grid-rows-6`
- Gap: `gap-*`, `gap-x-*`, `gap-y-*`
- Template areas: `grid-template-*`
- Span: `col-span-*`, `row-span-*`

### Typography

- Font size: `text-xs` through `text-9xl`
- Font weight: `font-thin` through `font-black`
- Line height: `leading-none` through `leading-loose`
- Text align: `text-left`, `text-center`, `text-right`, `text-justify`
- Text color: `text-*` (all colors)
- Font family: `font-sans`, `font-serif`, `font-mono`

### Colors

- Text color: `text-*` (all theme colors)
- Background color: `bg-*` (all theme colors)
- Border color: `border-*` (all theme colors)

### Borders

- Width: `border`, `border-0`, `border-2`, `border-4`, `border-8`
- Radius: `rounded-none`, `rounded-sm`, `rounded`, `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `rounded-full`
- Style: `border-solid`, `border-dashed`, `border-dotted`, `border-double`

### Sizing

- Width: `w-0` through `w-96`, `w-full`, `w-screen`, `w-auto`, `w-*/*`
- Height: `h-0` through `h-96`, `h-full`, `h-screen`, `h-auto`
- Max width: `max-w-*`
- Max height: `max-h-*`

### Effects

- Opacity: `opacity-0` through `opacity-100`
- Shadow: `shadow-sm`, `shadow`, `shadow-md`, `shadow-lg`, `shadow-xl`, `shadow-2xl`, `shadow-inner`, `shadow-none`
- Transitions: `transition-all`, `transition`, `transition-colors`, `transition-opacity`, `transition-shadow`, `transition-transform`

## Default Theme

### Colors

```javascript
{
  gray: { 50-950 },
  red: { 50-950 },
  yellow: { 50-950 },
  green: { 50-950 },
  blue: { 50-950 },
  indigo: { 50-950 },
  purple: { 50-950 },
  pink: { 50-950 }
}
```

### Spacing Scale

```javascript
{
  '0': '0', 'px': '1px',
  '0.5' through '64': rem values
}
```

### Typography Scale

```javascript
{
  fontSize: {
    'xs': '0.75rem',
    'sm': '0.875rem',
    'base': '1rem',
    'lg': '1.125rem',
    'xl': '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
    '5xl': '3rem',
    '6xl': '3.75rem',
    '7xl': '4.5rem',
    '8xl': '6rem',
    '9xl': '8rem'
  }
}
```

### Breakpoints

```javascript
{
  'sm': '640px',
  'md': '768px',
  'lg': '1024px',
  'xl': '1280px',
  '2xl': '1536px'
}
```

## Examples

### Card Component

```html
<div class="max-w-md p-6 bg-white rounded-lg shadow-md">
  <h3 class="text-xl font-bold text-gray-900 mb-2">Card Title</h3>
  <p class="text-gray-600">Card description</p>
</div>
```

### Button Component

```html
<button class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
  Click me
</button>
```

### Navigation

```html
<nav class="flex items-center justify-between px-6 py-4 bg-white border-b">
  <div class="text-xl font-bold">Logo</div>
  <div class="flex items-center gap-4">
    <a href="#" class="text-gray-700 hover:text-blue-500">Home</a>
    <a href="#" class="text-gray-700 hover:text-blue-500">About</a>
  </div>
</nav>
```

## Customization

### Extend Theme

```javascript
import presetBase from '@strato-css/preset-base';

export default {
  presets: [
    {
      ...presetBase,
      theme: {
        ...presetBase.theme,
        extend: {
          colors: {
            primary: '#3b82f6',
            secondary: '#8b5cf6',
          }
        }
      }
    }
  ]
};
```

### Add Shortcuts

```javascript
export default {
  presets: [
    require('@strato-css/preset-base')
  ],
  shortcuts: {
    'btn': 'px-4 py-2 rounded-lg font-medium transition-colors',
    'btn-primary': 'btn bg-blue-500 text-white hover:bg-blue-600',
    'card': 'bg-white rounded-lg shadow-md p-6',
  }
};
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- **Fast compilation**: Generates only used utilities
- **Small bundle**: Core is ~10KB gzipped
- **Tree-shakeable**: Unused utilities are eliminated

## Comparison with Tailwind CSS

The preset-base is **fully compatible** with Tailwind CSS v3 utilities:

| Feature | Strato CSS | Tailwind CSS |
|---------|-----------|--------------|
| Utilities | 145+ | 300+ |
| Bundle size | ~10KB | ~3MB (dev), ~50KB (prod) |
| Compilation | Instant JIT | JIT (v3+) |
| Config format | Similar | Tailwind config |
| Framework agnostic | Yes | Yes |

## Migration from Tailwind CSS

1. Install the preset:
   ```bash
   pnpm add -D @strato-css/preset-base
   ```

2. Update config:
   ```javascript
   // tailwind.config.js -> strato.config.js
   export default {
     presets: [
       require('@strato-css/preset-base')
     ]
   };
   ```

3. Replace imports:
   ```diff
   - import 'tailwindcss/base.css';
   - import 'tailwindcss/components.css';
   - import 'tailwindcss/utilities.css';
   + import '@strato-css/vite/client';
   ```

## Related

- [Preset Advanced](/presets/preset-advanced) - Advanced utilities
- [Theme](/guide/theme) - Customize theme
- [Configuration](/guide/configuration) - Configure setup

---

<Callout type="info">
  **Note**: The preset-base is included by default when you install @strato-css/core. You only need to install it separately if you're using a custom setup.
</Callout>
