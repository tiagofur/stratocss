# Display Utilities

Control the display behavior of elements.

## Display

```html
<div class="block">block</div>
<div class="inline-block">inline-block</div>
<div class="inline">inline</div>
<div class="hidden">hidden</div>

<!-- Flexbox -->
<div class="flex">flex</div>
<div class="inline-flex">inline-flex</div>

<!-- Grid -->
<div class="grid">grid</div>
<div class="inline-grid">inline-grid</div>

<!-- Tables -->
<div class="table">table</div>
<div class="table-caption">table-caption</div>
<div class="table-cell">table-cell</div>
<div class="table-column">table-column</div>
<div class="table-column-group">table-column-group</div>
<div class="table-footer-group">table-footer-group</div>
<div class="table-header-group">table-header-group</div>
<div class="table-row">table-row</div>
<div class="table-row-group">table-row-group</div>

<!-- Other -->
<div class="flow-root">flow-root</div>
```

## Content Visibility

```html
<div class="contents">contents</div>
<div class="list-item">list-item</div>
```

## Examples

### Hidden on Mobile

```html
<div class="hidden md:block">
  Hidden on mobile, visible on desktop
</div>
```

### Inline Elements

```html
<span class="inline-block px-4 py-2 bg-blue-500 text-white">
  Inline button
</span>
```

### Flex Container

```html
<div class="flex items-center gap-4">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>
```

### Grid Container

```html
<div class="grid grid-cols-3 gap-4">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>
```

## Responsive Display

```html
<div class="block md:hidden">
  Block on mobile, hidden on desktop
</div>

<div class="hidden md:block">
  Hidden on mobile, block on desktop
</div>

<div class="block md:flex lg:grid">
  Changes display at breakpoints
</div>
```

## State Variants

```html
<div class="block hover:hidden">
  Hidden on hover
</div>

<div class="hidden focus:block">
  Show on focus
</div>
```

## Related

- [Position](/utilities/position) - Position utilities
- [Flexbox](/utilities/flexbox) - Flexbox utilities
- [Grid](/utilities/grid) - Grid utilities
