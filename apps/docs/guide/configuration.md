# Configuration

Customize Strato CSS to match your design system.

## Configuration File

Create a `strato.config.js` file in your project root:

```javascript
// strato.config.js
export default {
  // Your configuration
};
```

Or use TypeScript for better type safety:

```typescript
// strato.config.ts
import { defineConfig } from '@strato-css/core';

export default defineConfig({
  // Your configuration with autocomplete
});
```

## Options

### Presets

Extend Strato CSS with presets:

```javascript
export default {
  presets: [
    require('@strato-css/preset-base'),
    require('@strato-css/preset-advanced')
  ]
};
```

### Theme

Customize your design tokens:

#### Colors

```javascript
export default {
  theme: {
    colors: {
      // Custom colors
      primary: '#3b82f6',
      secondary: '#8b5cf6',
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',

      // Color palettes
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
      }
    }
  }
};
```

#### Spacing

```javascript
export default {
  theme: {
    spacing: {
      '0': '0',
      'px': '1px',
      '0.5': '0.125rem',
      '1': '0.25rem',
      '2': '0.5rem',
      '3': '0.75rem',
      '4': '1rem',
      '5': '1.25rem',
      '6': '1.5rem',
      '8': '2rem',
      '10': '2.5rem',
      '12': '3rem',
      '16': '4rem',
      '20': '5rem',
      '24': '6rem',
      '32': '8rem',
      '40': '10rem',
      '48': '12rem',
      '56': '14rem',
      '64': '16rem',
      '72': '18rem',
      '80': '20rem',
      '96': '24rem',
      '128': '32rem',
      '144': '36rem',
    }
  }
};
```

#### Typography

```javascript
export default {
  theme: {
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
      '9xl': '8rem',
    },
    fontWeight: {
      'thin': '100',
      'extralight': '200',
      'light': '300',
      'normal': '400',
      'medium': '500',
      'semibold': '600',
      'bold': '700',
      'extrabold': '800',
      'black': '900',
    },
    lineHeight: {
      'none': '1',
      'tight': '1.25',
      'snug': '1.375',
      'normal': '1.5',
      'relaxed': '1.625',
      'loose': '2',
    }
  }
};
```

#### Breakpoints

```javascript
export default {
  theme: {
    breakpoints: {
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    }
  }
};
```

#### Border Radius

```javascript
export default {
  theme: {
    borderRadius: {
      'none': '0',
      'sm': '0.125rem',
      'DEFAULT': '0.25rem',
      'md': '0.375rem',
      'lg': '0.5rem',
      'xl': '0.75rem',
      '2xl': '1rem',
      '3xl': '1.5rem',
      'full': '9999px',
    }
  }
};
```

#### Shadows

```javascript
export default {
  theme: {
    boxShadow: {
      'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
      'DEFAULT': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
      'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      'inner': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
      'none': '0 0 #0000',
    }
  }
};
```

### Shortcuts

Create reusable component abstractions:

```javascript
export default {
  shortcuts: {
    // Buttons
    'btn': 'px-4 py-2 rounded font-medium transition-colors',
    'btn-primary': 'bg-blue-500 text-white hover:bg-blue-600',
    'btn-secondary': 'bg-gray-200 text-gray-900 hover:bg-gray-300',
    'btn-danger': 'bg-red-500 text-white hover:bg-red-600',

    // Cards
    'card': 'bg-white rounded-lg shadow-md p-6',
    'card-hover': 'hover:shadow-lg transition-shadow',

    // Layouts
    'container': 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
    'flex-center': 'flex items-center justify-center',
    'grid-cols-3': 'grid grid-cols-1 md:grid-cols-3 gap-6',

    // Typography
    'text-gradient': 'bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500',
    'heading': 'text-2xl font-bold text-gray-900',
  }
};
```

### Rules

Add custom utility rules:

```javascript
export default {
  rules: [
    // Simple rule
    ['text-pretty', { 'text-wrap': 'pretty' }],

    // Dynamic rule with regex
    [/^text-(.+)$/, ([, value]) => {
      if (value === 'pretty') {
        return { 'text-wrap': 'pretty' };
      }
    }],

    // Arbitrary value support
    [/^spacing-(.+)$/, ([, value]) => ({
      'letter-spacing': value + 'rem'
    })],
  ]
};
```

### Variants

Create custom variants:

```javascript
export default {
  variants: [
    // Group hover
    {
      match: (s) => s.startsWith('group-hover:'),
      parent: ['@group'],
    },

    // Peer variants
    {
      match: (s) => s.startsWith('peer-checked:'),
      parent: ['@peer'],
    },
  ]
};
```

### Exclude

Exclude certain files from scanning:

```javascript
export default {
  exclude: [
    'node_modules',
    'dist',
    'build',
    '.git',
    '*.min.js',
    '*.min.css'
  ]
};
```

## Configuration Examples

### Custom Color Palette

```javascript
export default {
  theme: {
    colors: {
      brand: {
        50: '#f0f9ff',
        100: '#e0f2fe',
        200: '#bae6fd',
        300: '#7dd3fc',
        400: '#38bdf8',
        500: '#0ea5e9',
        600: '#0284c7',
        700: '#0369a1',
        800: '#075985',
        900: '#0c4a6e',
      }
    }
  }
};
```

### Custom Spacing Scale

```javascript
export default {
  theme: {
    spacing: {
      '1xs': '0.25rem',
      'xs': '0.5rem',
      'sm': '0.75rem',
      'md': '1rem',
      'lg': '1.5rem',
      'xl': '2rem',
      '2xl': '3rem',
      '3xl': '4rem',
    }
  }
};
```

### Custom Font Family

```javascript
export default {
  theme: {
    fontFamily: {
      sans: ['Inter', 'system-ui', 'sans-serif'],
      serif: ['Merriweather', 'Georgia', 'serif'],
      mono: ['Fira Code', 'monospace'],
    }
  }
};
```

### Dark Mode Configuration

```javascript
export default {
  darkMode: 'class', // or 'media'
  theme: {
    colors: {
      dark: {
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
      }
    }
  }
};
```

## Framework-Specific Configs

### React with TypeScript

```typescript
// strato.config.ts
import { defineConfig } from '@strato-css/core';
import presetBase from '@strato-css/preset-base';

export default defineConfig({
  presets: [presetBase],
  theme: {
    colors: {
      primary: '#3b82f6',
    }
  }
});
```

### Vue with Vite

```javascript
// vite.config.js
import { defineConfig } from 'vite';
import strato from '@strato-css/vite';

export default defineConfig({
  plugins: [
    strato({
      theme: {
        colors: {
          primary: '#3b82f6',
        }
      }
    })
  ]
});
```

### Next.js

```javascript
// next.config.js
module.exports = {
  reactStrictMode: true,
}
```

```javascript
// strato.config.js
module.exports = {
  presets: [
    require('@strato-css/preset-base')
  ]
};
```

## Environment Variables

Use environment variables in your config:

```javascript
// strato.config.js
export default {
  theme: {
    colors: {
      primary: process.env.PRIMARY_COLOR || '#3b82f6',
    }
  }
};
```

## Extending Presets

Extend and modify existing presets:

```javascript
import basePreset from '@strato-css/preset-base';

export default {
  presets: [
    // Modify preset
    {
      ...basePreset,
      theme: {
        ...basePreset.theme,
        colors: {
          ...basePreset.theme.colors,
          primary: '#3b82f6',
        }
      }
    }
  ]
};
```

## Validation

Validate your configuration:

```javascript
// strato.config.js
import { defineConfig } from '@strato-css/core';

export default defineConfig({
  // Type-safe configuration with autocomplete
  presets: [
    require('@strato-css/preset-base')
  ],
  theme: {
    colors: {
      primary: '#3b82f6',
    }
  }
});
```

## Next Steps

- [Theme](/guide/theme) - Deep dive into theming
- [Rules](/guide/rules) - Create custom rules
- [Shortcuts](/guide/shortcuts) - Build component abstractions
- [Presets](/guide/presets) - Create your own presets

---

<Callout type="info">
  **Type Safety**: Use TypeScript for full autocomplete and type checking in your configuration file.
</Callout>
