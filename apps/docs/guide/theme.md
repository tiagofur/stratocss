# Theme

Customize every aspect of your design system with Strato CSS's powerful theme configuration.

## Theme Structure

The theme is where you define your design tokens - colors, spacing, typography, breakpoints, and more.

```javascript
// strato.config.js
export default {
  theme: {
    // Your design tokens
  }
};
```

## Colors

### Base Colors

```javascript
export default {
  theme: {
    colors: {
      // Named colors
      'white': '#ffffff',
      'black': '#000000',
      'transparent': 'transparent',
      'current': 'currentColor',
    }
  }
};
```

### Color Palettes

```javascript
export default {
  theme: {
    colors: {
      // Gray palette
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
        950: '#030712',
      },
      // Blue palette
      blue: {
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
        950: '#172554',
      }
    }
  }
};
```

### Semantic Colors

```javascript
export default {
  theme: {
    colors: {
      // Primary brand color
      primary: {
        DEFAULT: '#3b82f6',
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
      },
      // Semantic colors
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
      info: '#3b82f6',
    }
  }
};
```

### Using Colors

```html
<!-- Palette colors -->
<div class="bg-blue-500">Blue background</div>
<div class="text-gray-700">Gray text</div>

<!-- Semantic colors -->
<div class="bg-primary">Primary background</div>
<div class="text-success">Success text</div>

<!-- Arbitrary colors -->
<div class="bg-[#1da1f2]">Custom color</div>
```

### Color Modifiers

```javascript
export default {
  theme: {
    colors: {
      // Using opacity
      'blue-light': 'rgba(59, 130, 246, 0.5)',

      // CSS variables
      'primary': 'var(--color-primary)',
      'secondary': 'var(--color-secondary)',
    }
  }
};
```

## Spacing

### Spacing Scale

```javascript
export default {
  theme: {
    spacing: {
      '0': '0',
      'px': '1px',        // 1px
      '0.5': '0.125rem',  // 2px
      '1': '0.25rem',     // 4px
      '2': '0.5rem',      // 8px
      '3': '0.75rem',     // 12px
      '4': '1rem',        // 16px
      '5': '1.25rem',     // 20px
      '6': '1.5rem',      // 24px
      '8': '2rem',        // 32px
      '10': '2.5rem',     // 40px
      '12': '3rem',       // 48px
      '16': '4rem',       // 64px
      '20': '5rem',       // 80px
      '24': '6rem',       // 96px
      '32': '8rem',       // 128px
      '40': '10rem',      // 160px
      '48': '12rem',      // 192px
      '56': '14rem',      // 224px
      '64': '16rem',      // 256px
      '72': '18rem',      // 288px
      '80': '20rem',      // 320px
      '96': '24rem',      // 384px
    }
  }
};
```

### Custom Spacing

```javascript
export default {
  theme: {
    spacing: {
      '128': '32rem',
      '144': '36rem',
      'sm': '8px',
      'md': '16px',
      'lg': '24px',
      'xl': '32px',
    }
  }
};
```

### Using Spacing

```html
<!-- Padding -->
<div class="p-4">Padding 1rem</div>
<div class="px-6 py-2">Horizontal and vertical padding</div>

<!-- Margin -->
<div class="m-4">Margin 1rem</div>
<div class="mx-auto">Horizontal auto</div>

<!-- Gap -->
<div class="flex gap-4">Flex gap</div>
<div class="grid gap-6">Grid gap</div>
```

## Typography

### Font Families

```javascript
export default {
  theme: {
    fontFamily: {
      sans: ['Inter', 'system-ui', 'sans-serif'],
      serif: ['Merriweather', 'Georgia', 'serif'],
      mono: ['Fira Code', 'Monaco', 'Consolas', 'monospace'],
      display: ['Cal Sans', 'sans-serif'],
      body: ['Inter', 'sans-serif'],
    }
  }
};
```

### Font Sizes

```javascript
export default {
  theme: {
    fontSize: {
      'xs': '0.75rem',      // 12px
      'sm': '0.875rem',     // 14px
      'base': '1rem',       // 16px
      'lg': '1.125rem',     // 18px
      'xl': '1.25rem',      // 20px
      '2xl': '1.5rem',      // 24px
      '3xl': '1.875rem',    // 30px
      '4xl': '2.25rem',     // 36px
      '5xl': '3rem',        // 48px
      '6xl': '3.75rem',     // 60px
      '7xl': '4.5rem',      // 72px
      '8xl': '6rem',        // 96px
      '9xl': '8rem',        // 128px
    }
  }
};
```

### Font Weights

```javascript
export default {
  theme: {
    fontWeight: {
      thin: '100',
      extralight: '200',
      light: '300',
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800',
      black: '900',
    }
  }
};
```

### Line Heights

```javascript
export default {
  theme: {
    lineHeight: {
      none: '1',
      tight: '1.25',
      snug: '1.375',
      normal: '1.5',
      relaxed: '1.625',
      loose: '2',
    }
  }
};
```

### Letter Spacing

```javascript
export default {
  theme: {
    letterSpacing: {
      tighter: '-0.05em',
      tight: '-0.025em',
      normal: '0em',
      wide: '0.025em',
      wider: '0.05em',
      widest: '0.1em',
    }
  }
};
```

## Breakpoints

```javascript
export default {
  theme: {
    screens: {
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
      // Custom breakpoints
      'tablet': '800px',
      'laptop': '1200px',
      'desktop': '1440px',
    }
  }
};
```

## Border Radius

```javascript
export default {
  theme: {
    borderRadius: {
      none: '0',
      sm: '0.125rem',     // 2px
      DEFAULT: '0.25rem', // 4px
      md: '0.375rem',     // 6px
      lg: '0.5rem',       // 8px
      xl: '0.75rem',      // 12px
      '2xl': '1rem',      // 16px
      '3xl': '1.5rem',    // 24px
      full: '9999px',
    }
  }
};
```

## Shadows

```javascript
export default {
  theme: {
    boxShadow: {
      sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
      DEFAULT: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
      md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
      none: '0 0 #0000',
    }
  }
};
```

## Z-Index Scale

```javascript
export default {
  theme: {
    zIndex: {
      hide: -1,
      auto: 'auto',
      base: 0,
      docked: 10,
      dropdown: 1000,
      sticky: 1100,
      fixed: 1200,
      modalBackdrop: 1300,
      modal: 1400,
      popover: 1500,
      tooltip: 1600,
    }
  }
};
```

## Extend Default Theme

```javascript
import defaultTheme from '@strato-css/preset-base/theme';

export default {
  theme: {
    extend: {
      // Extend colors
      colors: {
        brand: {
          50: '#f0f9ff',
          // ... more brand colors
        }
      },
      // Extend spacing
      spacing: {
        '128': '32rem',
      },
      // Extend fonts
      fontFamily: {
        display: ['Custom Font', 'sans-serif'],
      }
    }
  }
};
```

## Override Default Theme

```javascript
import defaultTheme from '@strato-css/preset-base/theme';

export default {
  theme: {
    // Override entirely
    colors: {
      primary: '#ff0000',
      secondary: '#00ff00',
    }
  }
};
```

## Complete Theme Example

```javascript
export default {
  theme: {
    extend: {
      colors: {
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
        },
        secondary: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7e22ce',
          800: '#6b21a8',
          900: '#581c87',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Cal Sans', 'sans-serif'],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(59, 130, 246, 0.5)',
      },
    }
  }
};
```

## Using Theme Values in JavaScript

```javascript
// Access theme values
const theme = {
  colors: {
    primary: '#3b82f6',
  }
};

// Use in components
<div style={{ backgroundColor: theme.colors.primary }}>
  Themed component
</div>
```

## Dark Mode Theme

```javascript
export default {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Light mode
        light: {
          bg: '#ffffff',
          text: '#111827',
        },
        // Dark mode
        dark: {
          bg: '#111827',
          text: '#f9fafb',
        }
      }
    }
  }
};
```

## Best Practices

### 1. Use Semantic Names

```javascript
// Good
colors: {
  primary: '#3b82f6',
  secondary: '#8b5cf6',
}

// Avoid
colors: {
  blue: '#3b82f6',
  purple: '#8b5cf6',
}
```

### 2. Maintain Consistency

```javascript
// Use consistent scales
spacing: {
  '1': '0.25rem',
  '2': '0.5rem',
  '3': '0.75rem',
  '4': '1rem',
  // ... consistent increments
}
```

### 3. Document Custom Tokens

```javascript
// Add comments for clarity
colors: {
  primary: '#3b82f6',     // Brand primary color
  success: '#10b981',     // Success state color
  'sidebar-bg': '#1f2937', // Sidebar background
}
```

## Next Steps

- [Rules](/guide/rules) - Create custom rules
- [Shortcuts](/guide/shortcuts) - Build component abstractions
- [Presets](/guide/presets) - Create reusable presets

---

<Callout type="tip">
  **Pro Tip**: Use tools like [Coolors](https://coolors.co/) or [ColorBox](https://www.colorbox.io/) to generate harmonious color palettes for your theme.
</Callout>
