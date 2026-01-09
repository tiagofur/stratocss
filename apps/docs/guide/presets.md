# Presets

Create reusable presets to share configurations, rules, themes, and shortcuts with others or across projects.

## What are Presets?

Presets are reusable configuration bundles that can include:
- Rules (utility definitions)
- Theme (design tokens)
- Shortcuts (component abstractions)
- Variants (responsive, dark mode, etc.)

## Official Presets

Strato CSS includes official presets:

### @strato-css/preset-base

The base preset with Tailwind-compatible utilities:

```javascript
// strato.config.js
export default {
  presets: [
    require('@strato-css/preset-base')
  ]
};
```

Includes:
- 145+ utility rules (spacing, layout, colors, typography, borders)
- Default theme with design tokens
- Responsive variants (sm, md, lg, xl, 2xl)
- Dark mode support
- State variants (hover, focus, active, disabled)

### @strato-css/preset-advanced

Advanced utilities for complex designs:

```javascript
// strato.config.js
export default {
  presets: [
    require('@strato-css/preset-base'),
    require('@strato-css/preset-advanced')
  ]
};
```

Includes:
- 150+ animation utilities
- 100+ transform utilities
- 50+ backdrop filter utilities
- 50+ table utilities

## Creating Custom Presets

### Basic Preset Structure

```javascript
// my-preset.js
export default {
  name: 'my-preset',
  rules: [
    // Your rules
  ],
  theme: {
    // Your theme
  },
  shortcuts: {
    // Your shortcuts
  },
  variants: [
    // Your variants
  ]
};
```

### Using Your Preset

```javascript
// strato.config.js
import myPreset from './my-preset.js';

export default {
  presets: [
    myPreset
  ]
};
```

## Preset Examples

### Company Brand Preset

```javascript
// company-preset.js
export default {
  name: 'company-brand',
  theme: {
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
      sans: ['Inter', 'system-ui', 'sans-serif'],
      display: ['Cal Sans', 'sans-serif'],
    },
    borderRadius: {
      DEFAULT: '0.375rem',
      lg: '0.5rem',
      xl: '0.75rem',
    },
  },
  shortcuts: {
    'btn': 'px-4 py-2 rounded-lg font-medium transition-colors',
    'btn-primary': 'btn bg-primary-500 text-white hover:bg-primary-600',
    'btn-secondary': 'btn bg-secondary-500 text-white hover:bg-secondary-600',
    'card': 'bg-white dark:bg-gray-800 rounded-lg shadow-md p-6',
  }
};
```

### Component Library Preset

```javascript
// component-library-preset.js
export default {
  name: 'component-library',
  rules: [
    // Custom rules for components
    ['badge', {
      'display': 'inline-flex',
      'align-items': 'center',
      'padding': '0.25rem 0.75rem',
      'border-radius': '9999px',
      'font-size': '0.875rem',
      'font-weight': '500',
    }],
    [/^badge-(.+)$/, ([, color]) => {
      const colorMap = {
        gray: { bg: 'bg-gray-100', text: 'text-gray-800' },
        red: { bg: 'bg-red-100', text: 'text-red-800' },
        green: { bg: 'bg-green-100', text: 'text-green-800' },
        blue: { bg: 'bg-blue-100', text: 'text-blue-800' },
      };
      return {
        'background-color': `var(--color-${color}-100)`,
        'color': `var(--color-${color}-800)`,
      };
    }],
  ],
  shortcuts: {
    // Component shortcuts
    'badge': 'badge',
    'badge-gray': 'badge bg-gray-100 text-gray-800',
    'badge-red': 'badge bg-red-100 text-red-800',
    'badge-green': 'badge bg-green-100 text-green-800',
    'badge-blue': 'badge bg-blue-100 text-blue-800',

    'avatar': 'w-10 h-10 rounded-full object-cover',
    'avatar-sm': 'w-8 h-8 rounded-full object-cover',
    'avatar-lg': 'w-16 h-16 rounded-full object-cover',

    'divider': 'border-t border-gray-200 dark:border-gray-800 my-4',
    'divider-vertical': 'border-l border-gray-200 dark:border-gray-800 mx-4 h-full',
  },
  theme: {
    extend: {
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
    }
  }
};
```

### Animation Preset

```javascript
// animation-preset.js
export default {
  name: 'animations',
  rules: [
    // Fade animations
    ['animate-fade-in', {
      'animation': 'fadeIn 0.3s ease-in-out',
    }],
    ['animate-fade-out', {
      'animation': 'fadeOut 0.3s ease-in-out',
    }],

    // Slide animations
    ['animate-slide-up', {
      'animation': 'slideUp 0.3s ease-out',
    }],
    ['animate-slide-down', {
      'animation': 'slideDown 0.3s ease-out',
    }],

    // Scale animations
    ['animate-scale-in', {
      'animation': 'scaleIn 0.2s ease-out',
    }],
    ['animate-scale-out', {
      'animation': 'scaleOut 0.2s ease-in',
    }],
  ],
  theme: {
    // Define keyframes (would be added via CSS)
  }
};
```

### Accessibility Preset

```javascript
// a11y-preset.js
export default {
  name: 'accessibility',
  rules: [
    // Screen reader only
    ['sr-only', {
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

    // Focus visible
    ['focus-ring', {
      'outline': 'none',
      'box-shadow': '0 0 0 3px rgba(59, 130, 246, 0.5)',
    }],

    // Skip to content
    ['skip-link', {
      'position': 'absolute',
      'top': '-40px',
      'left': '0',
      'background': '#3b82f6',
      'color': 'white',
      'padding': '8px',
      'text-decoration': 'none',
      'z-index': '100',
    }],
    [/^skip-link:focus$/, {
      'top': '0',
    }],
  ],
  shortcuts: {
    'focusable': 'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
    'focusable-inset': 'focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500',
    'interactive': 'cursor-pointer focusable',
  }
};
```

## Publishing Presets

### Package Structure

```
my-strato-preset/
├── package.json
├── src/
│   └── index.js
├── README.md
└── LICENSE
```

### package.json

```json
{
  "name": "@username/my-strato-preset",
  "version": "1.0.0",
  "description": "My Strato CSS preset",
  "main": "src/index.js",
  "keywords": [
    "strato-css",
    "preset",
    "css",
    "utilities"
  ],
  "peerDependencies": {
    "@strato-css/core": "latest"
  },
  "files": [
    "src",
    "README.md",
    "LICENSE"
  ]
}
```

### src/index.js

```javascript
export default {
  name: 'my-preset',
  rules: [
    // Your rules
  ],
  theme: {
    // Your theme
  },
  shortcuts: {
    // Your shortcuts
  }
};
```

### README.md

```markdown
# My Strato CSS Preset

A custom preset for Strato CSS with amazing utilities.

## Installation

\`\`\`bash
pnpm add @username/my-strato-preset
\`\`\`

## Usage

\`\`\`javascript
// strato.config.js
export default {
  presets: [
    require('@username/my-strato-preset')
  ]
};
\`\`\`

## Features

- Feature 1
- Feature 2
- Feature 3

## License

MIT
```

### Publishing

```bash
# Build
npm run build

# Publish
npm publish
```

## Extending Presets

### Extend Official Presets

```javascript
// my-preset.js
import basePreset from '@strato-css/preset-base';

export default {
  ...basePreset,
  name: 'my-extended-preset',
  theme: {
    ...basePreset.theme,
    colors: {
      ...basePreset.theme.colors,
      primary: '#3b82f6',
    }
  },
  shortcuts: {
    ...basePreset.shortcuts,
    'my-shortcut': 'custom utilities',
  }
};
```

### Override Preset Values

```javascript
// strato.config.js
import basePreset from '@strato-css/preset-base';

export default {
  presets: [
    {
      ...basePreset,
      theme: {
        ...basePreset.theme,
        colors: {
          // Override colors
          primary: '#ff0000',
        }
      }
    }
  ]
};
```

## Combining Presets

```javascript
// strato.config.js
export default {
  presets: [
    require('@strato-css/preset-base'),
    require('@strato-css/preset-advanced'),
    require('./presets/company-brand.js'),
    require('./presets/animations.js'),
  ]
};
```

## Preset Best Practices

### 1. Name Your Preset

```javascript
// Good
export default {
  name: 'my-company-brand',
  // ...
}

// Avoid
export default {
  // No name - harder to debug
}
```

### 2. Document Everything

```javascript
export default {
  name: 'my-preset',
  // Primary button styles - use for main actions
  shortcuts: {
    'btn-primary': 'px-4 py-2 bg-blue-500...',
  }
};
```

### 3. Use Semantic Names

```javascript
// Good
'btn-primary': '...',
'card-default': '...',

// Avoid
'blue-button': '...',
'white-box': '...',
```

### 4. Make Presets Composable

```javascript
// Good - focused preset
// colors-preset.js
export default {
  theme: { colors: { /* ... */ } }
};

// Avoid - monolithic preset
// everything-preset.js
export default {
  rules: [/* 1000s of rules */],
  theme: { /* everything */ },
  shortcuts: { /* everything */ },
};
```

## Next Steps

- [Preset Base](/presets/preset-base) - Official base preset
- [Preset Advanced](/presets/preset-advanced) - Official advanced preset
- [Configuration](/guide/configuration) - Configure your setup

---

<Callout type="info">
  **Tip**: Share your preset with the community! Publish it to npm with the `@strato-css/preset-` prefix for easy discovery.
</Callout>
