# Rules

Create custom utility rules to extend Strato CSS with your own utilities.

## What are Rules?

Rules define how utility classes map to CSS properties. Each rule consists of a matcher and the CSS to generate.

```javascript
export default {
  rules: [
    // Simple rule
    ['text-pretty', { 'text-wrap': 'pretty' }],

    // Dynamic rule
    [/^text-(.+)$/, ([, value], { theme }) => {
      if (theme.colors[value]) {
        return { color: theme.colors[value] };
      }
    }],
  ]
};
```

## Static Rules

Create utilities with fixed values:

```javascript
export default {
  rules: [
    ['text-pretty', { 'text-wrap': 'pretty' }],
    ['text-balance', { 'text-wrap': 'balance' }],
    ['text-nowrap', { 'text-wrap': 'nowrap' }],
    ['truncate', {
      'overflow': 'hidden',
      'text-overflow': 'ellipsis',
      'white-space': 'nowrap',
    }],
    ['screen-reader-only', {
      'position': 'absolute',
      'width': '1px',
      'height': '1px',
      'padding': '0',
      'margin': '-1px',
      'overflow': 'hidden',
      'clip': 'rect(0, 0, 0, 0)',
      'white-space': 'nowrap',
      'border-width': '0',
    }],
  ]
};
```

Usage:

```html
<div class="text-pretty">Pretty text wrapping</div>
<div class="screen-reader-only">Screen reader text</div>
```

## Dynamic Rules

Create utilities with dynamic values using regex:

```javascript
export default {
  rules: [
    // Dynamic color
    [/^text-(.+)$/, ([, value], { theme }) => {
      if (theme.colors[value]) {
        return { color: theme.colors[value] };
      }
    }],

    // Dynamic spacing
    [/^m-(.+)$/, ([, value], { theme }) => {
      if (theme.spacing[value]) {
        return { margin: theme.spacing[value] };
      }
    }],

    // Dynamic font size
    [/^text-(\d+)px$/, ([, value]) => {
      return { 'font-size': `${value}px` };
    }],
  ]
};
```

Usage:

```html
<div class="text-blue-500">Blue text</div>
<div class="m-4">Margin of 1rem</div>
<div class="text-20px">20px font size</div>
```

## Rule Variants

Apply rules with variants like hover, focus, dark mode:

```javascript
export default {
  rules: [
    // This rule automatically works with variants
    [/^bg-(.+)$/, ([, value], { theme }) => {
      if (theme.colors[value]) {
        return { 'background-color': theme.colors[value] };
      }
    }],
  ]
};
```

Usage:

```html
<div class="bg-blue-500">Blue background</div>
<div class="bg-blue-500 hover:bg-blue-600">Hoverable</div>
<div class="bg-white dark:bg-gray-900">Dark mode</div>
```

## Rule Layers

Control the layer where rules generate CSS:

```javascript
export default {
  rules: [
    // Base layer (default)
    ['flex', { display: 'flex' }],

    // Utility layer
    [/^w-(.+)$/, matched => {
      const width = matched[1];
      return { width };
    }, { layer: 'utilities' }],
  ]
};
```

## Complex Rules

### Multiple Properties

```javascript
export default {
  rules: [
    // Multiple CSS properties
    ['card', {
      'background-color': 'white',
      'border-radius': '0.5rem',
      'padding': '1.5rem',
      'box-shadow': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    }],
  ]
};
```

### Conditional Rules

```javascript
export default {
  rules: [
    // Conditional logic
    [/^spacing-(.+)$/, ([, value]) => {
      const num = parseFloat(value);
      if (!isNaN(num)) {
        return { 'letter-spacing': `${num}rem` };
      }
    }],
  ]
};
```

### Theme Integration

```javascript
export default {
  rules: [
    // Access theme values
    [/^border-(.+)$/, ([, value], { theme }) => {
      if (theme.colors[value]) {
        return {
          'border-color': theme.colors[value]
        };
      }
    }],
  ]
};
```

## Custom Property Rules

Create utilities for CSS custom properties:

```javascript
export default {
  rules: [
    // CSS variable utilities
    [/^var-(.+)$/, ([, name]) => {
      return { color: `var(${name})` }],
    },
    [/^bg-var-(.+)$/, ([, name]) => {
      return { 'background-color': `var(${name})` }],
    },
  ]
};
```

Usage:

```html
<div style="--my-color: #3b82f6">
  <div class="var-my-color">Uses CSS variable</div>
</div>
```

## Media Query Rules

Create responsive utilities:

```javascript
export default {
  rules: [
    // These automatically work with breakpoint prefixes
    [/^w-(.+)$/, ([, value]) => {
      if (value === 'full') {
        return { width: '100%' };
      }
      if (value.endsWith('%')) {
        return { width: value };
      }
    }],
  ]
};
```

Usage:

```html
<div class="w-full md:w-1/2 lg:w-1/3">
  Responsive width
</div>
```

## Pseudo-Class Rules

Create utilities for pseudo-classes:

```javascript
export default {
  rules: [
    // Placeholder styling
    [/^placeholder-(.+)$/, ([, value], { theme }) => {
      if (theme.colors[value]) {
        return {
          '&::placeholder': {
            color: theme.colors[value]
          }
        };
      }
    }],

    // Selection styling
    [/^selection-(.+)$/, ([, value], { theme }) => {
      if (theme.colors[value]) {
        return {
          '&::selection': {
            'background-color': theme.colors[value]
          }
        };
      }
    }],
  ]
};
```

Usage:

```html
<input class="placeholder-gray-400" placeholder="Enter text..." />
<p class="selection-blue-500">Select this text</p>
```

## Animation Rules

Define animation utilities:

```javascript
export default {
  rules: [
    // Animation utilities
    ['animate-spin', { animation: 'spin 1s linear infinite' }],
    ['animate-ping', { animation: 'ping 1s cubic-bezier(0, 0, 0.2, 1) infinite' }],
    ['animate-pulse', { animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }],
    ['animate-bounce', { animation: 'bounce 1s infinite' }],
  ]
};
```

## Function Rules

Use functions to generate complex rules:

```javascript
export default {
  rules: [
    // Function-based rule
    [/^gradient-(.+)$/, ([, direction]) => {
      return {
        background: `linear-gradient(${direction}, #3b82f6, #8b5cf6)`
      };
    }],
  ]
};
```

Usage:

```html
<div class="gradient-to-r">Gradient background</div>
```

## Rule Groups

Organize related rules:

```javascript
export default {
  rules: [
    // Text utilities
    ...textRules,

    // Color utilities
    ...colorRules,

    // Layout utilities
    ...layoutRules,
  ]
};
```

## Best Practices

### 1. Use Specific Matchers

```javascript
// Good - specific pattern
[/^text-(\d+)px$/, ([, size]) => ({ 'font-size': `${size}px` })]

// Avoid - too broad
[/^text-(.+)$/, ...]  // Can conflict with other utilities
```

### 2. Handle Edge Cases

```javascript
[/^w-(.+)$/, ([, value]) => {
  // Handle special values
  if (value === 'full') return { width: '100%' };
  if (value === 'screen') return { width: '100vw' };

  // Handle numeric values
  const num = parseFloat(value);
  if (!isNaN(num)) {
    return { width: `${num * 0.25}rem` }; // Convert to rem
  }

  // Handle percentage
  if (value.endsWith('%')) {
    return { width: value };
  }
}]
```

### 3. Document Custom Rules

```javascript
export default {
  rules: [
    // Custom text wrap utilities
    ['text-pretty', { 'text-wrap': 'pretty' }],  // Balances line lengths
    ['text-balance', { 'text-wrap': 'balance' }], // Optimizes for headlines

    // Custom overflow utilities
    ['overflow-ellipsis', {
      'text-overflow': 'ellipsis',
      'overflow': 'hidden',
      'white-space': 'nowrap',
    }], // Truncates text with ellipsis
  ]
};
```

### 4. Test Rules

```javascript
// Test your rules generate expected CSS
const rule = [/^text-(.+)$/, handler];

// Test cases
test('text-blue-500', () => {
  const result = handler(['blue-500'], { theme });
  expect(result).toEqual({ color: '#3b82f6' });
});
```

## Complete Example

```javascript
export default {
  rules: [
    // Static rules
    ['text-pretty', { 'text-wrap': 'pretty' }],
    ['text-balance', { 'text-wrap': 'balance' }],
    ['truncate', {
      overflow: 'hidden',
      'text-overflow': 'ellipsis',
      'white-space': 'nowrap',
    }],

    // Dynamic color rules
    [/^text-(.+)$/, ([, value], { theme }) => {
      if (theme.colors[value]) {
        return { color: theme.colors[value] };
      }
    }],

    // Dynamic spacing rules
    [/^p-(.+)$/, ([, value], { theme }) => {
      if (theme.spacing[value]) {
        return { padding: theme.spacing[value] };
      }
    }],

    // Custom rules with variants
    [/^shadow-(.+)$/, ([, size], { theme }) => {
      if (theme.boxShadow[size]) {
        return { 'box-shadow': theme.boxShadow[size] };
      }
    }],

    // Complex rules
    ['card', {
      'background-color': 'white',
      'border-radius': '0.5rem',
      'padding': '1.5rem',
      'box-shadow': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    }],
  ]
};
```

## Next Steps

- [Shortcuts](/guide/shortcuts) - Create component abstractions
- [Theme](/guide/theme) - Customize your theme
- [Presets](/guide/presets) - Create reusable presets

---

<Callout type="tip">
  **Pro Tip**: Use the [inspect command](/cli/inspect) to test your rules: `strato inspect "text-pretty"` to see the generated CSS.
</Callout>
