# Spacing Utilities

Control spacing, margins, padding, and gaps with Strato CSS spacing utilities.

## Padding

Add padding to elements.

### All Sides

```html
<div class="p-0">p-0</div>
<div class="p-px">p-px</div>
<div class="p-0.5">p-0.5</div>
<div class="p-1">p-1</div>
<div class="p-2">p-2</div>
<div class="p-3">p-3</div>
<div class="p-4">p-4</div>
<div class="p-5">p-5</div>
<div class="p-6">p-6</div>
<div class="p-8">p-8</div>
<div class="p-10">p-10</div>
<div class="p-12">p-12</div>
<div class="p-16">p-16</div>
<div class="p-20">p-20</div>
<div class="p-24">p-24</div>
<div class="p-32">p-32</div>
<div class="p-40">p-40</div>
<div class="p-48">p-48</div>
<div class="p-56">p-56</div>
<div class="p-64">p-64</div>
<div class="p-auto">p-auto</div>
```

### Sides

```html
<!-- Top -->
<div class="pt-4">pt-4</div>

<!-- Right -->
<div class="pr-4">pr-4</div>

<!-- Bottom -->
<div class="pb-4">pb-4</div>

<!-- Left -->
<div class="pl-4">pl-4</div>

<!-- Horizontal -->
<div class="px-4">px-4</div>

<!-- Vertical -->
<div class="py-4">py-4</div>
```

## Margin

Add margin to elements.

### All Sides

```html
<div class="m-0">m-0</div>
<div class="m-auto">m-auto</div>
<div class="m-px">m-px</div>
<div class="m-0.5">m-0.5</div>
<div class="m-1">m-1</div>
<div class="m-2">m-2</div>
<div class="m-3">m-3</div>
<div class="m-4">m-4</div>
<div class="m-5">m-5</div>
<div class="m-6">m-6</div>
<div class="m-8">m-8</div>
<div class="m-10">m-10</div>
<div class="m-12">m-12</div>
<div class="m-16">m-16</div>
<div class="m-20">m-20</div>
<div class="m-24">m-24</div>
<div class="m-32">m-32</div>
<div class="m-40">m-40</div>
<div class="m-48">m-48</div>
<div class="m-56">m-56</div>
<div class="m-64">m-64</div>
```

### Sides

```html
<!-- Top -->
<div class="mt-4">mt-4</div>

<!-- Right -->
<div class="mr-4">mr-4</div>

<!-- Bottom -->
<div class="mb-4">mb-4</div>

<!-- Left -->
<div class="ml-4">ml-4</div>

<!-- Horizontal -->
<div class="mx-4">mx-4</div>

<!-- Vertical -->
<div class="my-4">my-4</div>
```

### Negative Margin

```html
<div class="-m-4">-m-4</div>
<div class="-mt-4">-mt-4</div>
<div class="-mb-4">-mb-4</div>
<div class="-ml-4">-ml-4</div>
<div class="-mr-4">-mr-4</div>
```

## Space Between

Add space between child elements.

```html
<!-- Vertical space -->
<div class="space-y-0">space-y-0</div>
<div class="space-y-1">space-y-1</div>
<div class="space-y-2">space-y-2</div>
<div class="space-y-3">space-y-3</div>
<div class="space-y-4">space-y-4</div>
<div class="space-y-5">space-y-5</div>
<div class="space-y-6">space-y-6</div>
<div class="space-y-8">space-y-8</div>
<div class="space-y-10">space-y-10</div>
<div class="space-y-12">space-y-12</div>

<!-- Horizontal space -->
<div class="space-x-0">space-x-0</div>
<div class="space-x-1">space-x-1</div>
<div class="space-x-2">space-x-2</div>
<div class="space-x-3">space-x-3</div>
<div class="space-x-4">space-x-4</div>
<div class="space-x-5">space-x-5</div>
<div class="space-x-6">space-x-6</div>
<div class="space-x-8">space-x-8</div>
<div class="space-x-10">space-x-10</div>
<div class="space-x-12">space-x-12</div>

<!-- Reverse -->
<div class="space-y-reverse">space-y-reverse</div>
<div class="space-x-reverse">space-x-reverse</div>
```

## Gap

Add gap between flex and grid items.

```html
<div class="gap-0">gap-0</div>
<div class="gap-px">gap-px</div>
<div class="gap-0.5">gap-0.5</div>
<div class="gap-1">gap-1</div>
<div class="gap-2">gap-2</div>
<div class="gap-3">gap-3</div>
<div class="gap-4">gap-4</div>
<div class="gap-5">gap-5</div>
<div class="gap-6">gap-6</div>
<div class="gap-8">gap-8</div>
<div class="gap-10">gap-10</div>
<div class="gap-12">gap-12</div>
<div class="gap-16">gap-16</div>
<div class="gap-20">gap-20</div>
<div class="gap-24">gap-24</div>
```

### Column and Row Gap

```html
<!-- Column gap -->
<div class="gap-y-4">gap-y-4</div>

<!-- Row gap -->
<div class="gap-x-4">gap-x-4</div>
```

## Examples

### Card Component

```html
<div class="p-6 bg-white rounded-lg shadow-md">
  <h3 class="text-xl font-bold mb-4">Card Title</h3>
  <p class="text-gray-600">Card content</p>
</div>
```

### Flex Layout with Gap

```html
<div class="flex gap-4">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>
```

### Grid with Spacing

```html
<div class="grid grid-cols-3 gap-6 p-6">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>
```

### Centered Content

```html
<div class="max-w-md mx-auto p-8">
  Centered content with margins
</div>
```

### Space Between Children

```html
<div class="space-y-4">
  <p>Paragraph 1</p>
  <p>Paragraph 2</p>
  <p>Paragraph 3</p>
</div>
```

## Responsive Spacing

```html
<div class="p-4 md:p-6 lg:p-8">
  Responsive padding
</div>

<div class="m-4 md:m-6 lg:m-8">
  Responsive margin
</div>

<div class="gap-4 md:gap-6 lg:gap-8">
  Responsive gap
</div>
```

## Spacing Scale

| Class | Value | Pixels |
|-------|-------|--------|
| `0` | `0` | 0px |
| `px` | `1px` | 1px |
| `0.5` | `0.125rem` | 2px |
| `1` | `0.25rem` | 4px |
| `2` | `0.5rem` | 8px |
| `3` | `0.75rem` | 12px |
| `4` | `1rem` | 16px |
| `5` | `1.25rem` | 20px |
| `6` | `1.5rem` | 24px |
| `8` | `2rem` | 32px |
| `10` | `2.5rem` | 40px |
| `12` | `3rem` | 48px |
| `16` | `4rem` | 64px |
| `20` | `5rem` | 80px |
| `24` | `6rem` | 96px |
| `32` | `8rem` | 128px |
| `40` | `10rem` | 160px |
| `48` | `12rem` | 192px |
| `56` | `14rem` | 224px |
| `64` | `16rem` | 256px |

## Custom Spacing

```javascript
// strato.config.js
export default {
  theme: {
    spacing: {
      '128': '32rem',
      '144': '36rem',
    }
  }
};
```

```html
<div class="p-128">Custom padding</div>
```

## Arbitrary Values

```html
<div class="p-[2.5rem]">Arbitrary padding</div>
<div class="m-[10px]">Arbitrary margin</div>
<div class="gap-[1.75rem]">Arbitrary gap</div>
```

## Related

- [Layout](/utilities/layout) - Display, position, overflow
- [Flexbox](/utilities/flexbox) - Flexbox utilities
- [Grid](/utilities/grid) - Grid utilities

---

<Callout type="tip">
  **Pro Tip**: Use `gap` instead of margins for flex and grid layouts. It's more predictable and easier to work with.
</Callout>
