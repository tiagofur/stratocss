# Preset Advanced

The advanced preset provides additional utilities for complex UI patterns including animations, transforms, backdrop filters, and more.

## Installation

```bash
pnpm add -D @strato-css/preset-advanced
```

## Usage

```javascript
// strato.config.js
export default {
  presets: [
    require('@strato-css/preset-base'),
    require('@strato-css/preset-advanced')
  ]
};
```

## Features

- **150+ animation utilities** - Spin, pulse, bounce, fade, slide, scale
- **100+ transform utilities** - Scale, rotate, translate, skew
- **50+ backdrop filter utilities** - Blur, brightness, contrast, grayscale
- **50+ table utilities** - Layout, borders, captions

## Animations

### Keyframe Animations

```html
<!-- Spin -->
<div class="animate-spin">Spinning</div>
<div class="animate-spin-slow">Slow spin</div>
<div class="animate-spin-reverse">Reverse spin</div>

<!-- Pulse -->
<div class="animate-pulse">Pulsing</div>
<div class="animate-pulse-slow">Slow pulse</div>
<div class="animate-pulse-fast">Fast pulse</div>

<!-- Bounce -->
<div class="animate-bounce">Bouncing</div>
<div class="animate-bounce-slow">Slow bounce</div>

<!-- Ping -->
<div class="animate-ping">Pinging</div>

<!-- Fade -->
<div class="animate-fade-in">Fade in</div>
<div class="animate-fade-out">Fade out</div>
<div class="animate-fade-in-up">Fade in up</div>
<div class="animate-fade-in-down">Fade in down</div>
<div class="animate-fade-in-left">Fade in left</div>
<div class="animate-fade-in-right">Fade in right</div>

<!-- Slide -->
<div class="animate-slide-up">Slide up</div>
<div class="animate-slide-down">Slide down</div>
<div class="animate-slide-left">Slide left</div>
<div class="animate-slide-right">Slide right</div>

<!-- Scale -->
<div class="animate-scale-in">Scale in</div>
<div class="animate-scale-out">Scale out</div>
<div class="animate-scale-in-up">Scale in up</div>

<!-- Shake -->
<div class="animate-shake">Shake</div>
<div class="animate-shake-slow">Slow shake</div>
<div class="animate-shake-hard">Hard shake</div>

<!-- Wiggle -->
<div class="animate-wiggle">Wiggle</div>
<div class="animate-wiggle-more">Wiggle more</div>

<!-- Heartbeat -->
<div class="animate-heartbeat">Heartbeat</div>

<!-- Flip -->
<div class="animate-flip">Flip</div>
<div class="animate-flip-x">Flip X</div>
<div class="animate-flip-y">Flip Y</div>
```

### Duration Utilities

```html
<div class="animate-spin duration-75">Very fast</div>
<div class="animate-spin duration-100">Fast</div>
<div class="animate-spin duration-150">Medium-fast</div>
<div class="animate-spin duration-200">Normal</div>
<div class="animate-spin duration-300">Medium</div>
<div class="animate-spin duration-500">Slow</div>
<div class="animate-spin duration-700">Slower</div>
<div class="animate-spin duration-1000">Very slow</div>
```

### Delay Utilities

```html
<div class="animate-fade-in delay-75">Delay 75ms</div>
<div class="animate-fade-in delay-100">Delay 100ms</div>
<div class="animate-fade-in delay-150">Delay 150ms</div>
<div class="animate-fade-in delay-200">Delay 200ms</div>
<div class="animate-fade-in delay-300">Delay 300ms</div>
<div class="animate-fade-in delay-500">Delay 500ms</div>
<div class="animate-fade-in delay-700">Delay 700ms</div>
<div class="animate-fade-in delay-1000">Delay 1000ms</div>
```

### Easing Utilities

```html
<div class="animate-slide-up ease-linear">Linear</div>
<div class="animate-slide-up ease-in">Ease in</div>
<div class="animate-slide-up ease-out">Ease out</div>
<div class="animate-slide-up ease-in-out">Ease in out</div>
<div class="animate-slide-up ease-snap">Snap</div>
```

## Transforms

### Scale

```html
<div class="scale-0">scale-0</div>
<div class="scale-50">scale-50</div>
<div class="scale-75">scale-75</div>
<div class="scale-90">scale-90</div>
<div class="scale-95">scale-95</div>
<div class="scale-100">scale-100</div>
<div class="scale-105">scale-105</div>
<div class="scale-110">scale-110</div>
<div class="scale-125">scale-125</div>
<div class="scale-150">scale-150</div>

<div class="scale-x-50">scale-x-50</div>
<div class="scale-y-50">scale-y-50</div>

<div class="scale-0 hover:scale-100 transition-transform">Hover to scale</div>
```

### Rotate

```html
<div class="rotate-0">rotate-0</div>
<div class="rotate-1">rotate-1</div>
<div class="rotate-2">rotate-2</div>
<div class="rotate-3">rotate-3</div>
<div class="rotate-6">rotate-6</div>
<div class="rotate-12">rotate-12</div>
<div class="rotate-45">rotate-45</div>
<div class="rotate-90">rotate-90</div>
<div class="rotate-180">rotate-180</div>

<div class="-rotate-45">-rotate-45</div>
<div class="-rotate-90">-rotate-90</div>

<div class="rotate-x-12">rotate-x-12</div>
<div class="rotate-y-12">rotate-y-12</div>
```

### Translate

```html
<div class="translate-x-0">translate-x-0</div>
<div class="translate-x-1">translate-x-1</div>
<div class="translate-x-2">translate-x-2</div>
<div class="translate-x-4">translate-x-4</div>
<div class="translate-x-8">translate-x-8</div>
<div class="translate-x-12">translate-x-12</div>
<div class="translate-x-16">translate-x-16</div>
<div class="translate-x-20">translate-x-20</div>
<div class="translate-x-24">translate-x-24</div>
<div class="translate-x-32">translate-x-32</div>
<div class="translate-x-40">translate-x-40</div>
<div class="translate-x-48">translate-x-48</div>
<div class="translate-x-56">translate-x-56</div>
<div class="translate-x-64">translate-x-64</div>

<div class="-translate-x-4">-translate-x-4</div>

<div class="translate-y-4">translate-y-4</div>
<div class="-translate-y-4">-translate-y-4</div>
```

### Skew

```html
<div class="skew-x-0">skew-x-0</div>
<div class="skew-x-3">skew-x-3</div>
<div class="skew-x-6">skew-x-6</div>
<div class="skew-x-12">skew-x-12</div>

<div class="-skew-x-12">-skew-x-12</div>

<div class="skew-y-0">skew-y-0</div>
<div class="skew-y-3">skew-y-3</div>
<div class="skew-y-6">skew-y-6</div>
<div class="skew-y-12">skew-y-12</div>
```

### Transform Origin

```html
<div class="origin-center">origin-center</div>
<div class="origin-top">origin-top</div>
<div class="origin-top-right">origin-top-right</div>
<div class="origin-right">origin-right</div>
<div class="origin-bottom-right">origin-bottom-right</div>
<div class="origin-bottom">origin-bottom</div>
<div class="origin-bottom-left">origin-bottom-left</div>
<div class="origin-left">origin-left</div>
<div class="origin-top-left">origin-top-left</div>
```

## Backdrop Filters

### Blur

```html
<div class="backdrop-blur-none">backdrop-blur-none</div>
<div class="backdrop-blur-sm">backdrop-blur-sm</div>
<div class="backdrop-blur">backdrop-blur</div>
<div class="backdrop-blur-md">backdrop-blur-md</div>
<div class="backdrop-blur-lg">backdrop-blur-lg</div>
<div class="backdrop-blur-xl">backdrop-blur-xl</div>
<div class="backdrop-blur-2xl">backdrop-blur-2xl</div>
<div class="backdrop-blur-3xl">backdrop-blur-3xl</div>
```

### Brightness

```html
<div class="backdrop-brightness-0">backdrop-brightness-0</div>
<div class="backdrop-brightness-50">backdrop-brightness-50</div>
<div class="backdrop-brightness-90">backdrop-brightness-90</div>
<div class="backdrop-brightness-95">backdrop-brightness-95</div>
<div class="backdrop-brightness-100">backdrop-brightness-100</div>
<div class="backdrop-brightness-105">backdrop-brightness-105</div>
<div class="backdrop-brightness-110">backdrop-brightness-110</div>
<div class="backdrop-brightness-125">backdrop-brightness-125</div>
<div class="backdrop-brightness-150">backdrop-brightness-150</div>
<div class="backdrop-brightness-200">backdrop-brightness-200</div>
```

### Contrast

```html
<div class="backdrop-contrast-0">backdrop-contrast-0</div>
<div class="backdrop-contrast-50">backdrop-contrast-50</div>
<div class="backdrop-contrast-100">backdrop-contrast-100</div>
<div class="backdrop-contrast-125">backdrop-contrast-125</div>
<div class="backdrop-contrast-150">backdrop-contrast-150</div>
<div class="backdrop-contrast-200">backdrop-contrast-200</div>
```

### Grayscale

```html
<div class="backdrop-grayscale-0">backdrop-grayscale-0</div>
<div class="backdrop-grayscale">backdrop-grayscale</div>
```

### Invert

```html
<div class="backdrop-invert-0">backdrop-invert-0</div>
<div class="backdrop-invert">backdrop-invert</div>
```

### Saturate

```html
<div class="backdrop-saturate-0">backdrop-saturate-0</div>
<div class="backdrop-saturate-50">backdrop-saturate-50</div>
<div class="backdrop-saturate-100">backdrop-saturate-100</div>
<div class="backdrop-saturate-150">backdrop-saturate-150</div>
<div class="backdrop-saturate-200">backdrop-saturate-200</div>
```

### Sepia

```html
<div class="backdrop-sepia-0">backdrop-sepia-0</div>
<div class="backdrop-sepia">backdrop-sepia</div>
```

## Table Utilities

### Table Layout

```html
<table class="table-auto">table-auto</table>
<table class="table-fixed">table-fixed</table>
```

### Caption Side

```html
<table class="caption-top">caption-top</table>
<table class="caption-bottom">caption-bottom</table>
```

### Border Collapse

```html
<table class="border-collapse">border-collapse</table>
<table class="border-separate">border-separate</table>
```

### Border Spacing

```html
<table class="border-spacing-0">border-spacing-0</table>
<table class="border-spacing-1">border-spacing-1</table>
<table class="border-spacing-2">border-spacing-2</table>
<table class="border-spacing-4">border-spacing-4</table>
<table class="border-spacing-8">border-spacing-8</table>
```

### Empty Cells

```html
<table class="empty-cells-visible">empty-cells-visible</table>
<table class="empty-cells-hidden">empty-cells-hidden</table>
```

## Examples

### Loading Spinner

```html
<div class="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full">
  Loading...
</div>
```

### Glassmorphism Card

```html
<div class="backdrop-blur-lg bg-white/30 border border-white/20 rounded-xl p-6 shadow-xl">
  Glassmorphism card
</div>
```

### Hover Animation

```html
<div class="scale-100 hover:scale-110 transition-transform duration-200">
  Scales on hover
</div>
```

### Fade In Animation

```html
<div class="animate-fade-in">
  Fades in on mount
</div>
```

### Complex Animation

```html
<div class="animate-slide-up hover:scale-105 transition-all duration-300">
  Combined effects
</div>
```

## Browser Support

Animations and transforms require modern browsers:

- Chrome 64+
- Firefox 63+
- Safari 12+
- Edge 79+

Backdrop filters require:
- Chrome 76+
- Safari 9+
- Edge 79+
- Firefox 103+

## Performance Tips

### Use GPU-Accelerated Properties

```html
<!-- Good - GPU accelerated -->
<div class="transform scale-105 hover:scale-110 transition-transform"></div>

<!-- Avoid - CPU intensive -->
<div class="hover:animate-pulse"></div>
```

### Use will-change

```html
<div class="will-change-transform hover:scale-110">
  Hint to browser for optimization
</div>
```

## Related

- [Preset Base](/presets/preset-base) - Base utilities
- [Animations](/utilities/animations) - Animation utilities
- [Transforms](/utilities/transforms) - Transform utilities

---

<Callout type="warning">
  **Browser Support**: Backdrop filters are not supported in all browsers. Provide fallbacks for older browsers.
</Callout>
