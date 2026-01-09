# CLI

The Strato CSS CLI provides commands for building, inspecting, and managing your Strato CSS projects.

## Installation

```bash
# Global installation
pnpm add -g @strato-css/cli

# Local installation
pnpm add -D @strato-css/cli
```

## Commands

### build

Compile your CSS and output to a file.

```bash
strato build [options]
```

#### Options

| Option | Alias | Default | Description |
|--------|-------|---------|-------------|
| `--config` | `-c` | `strato.config.js` | Path to config file |
| `--output` | `-o` | `strato.css` | Output file path |
| `--watch` | `-w` | `false` | Watch for changes |
| `--minify` | `-m` | `false` | Minify output |
| `--include` | `-i` | `[]` | Globs to include |
| `--exclude` | `-e` | `[]` | Globs to exclude |

#### Examples

```bash
# Basic build
strato build

# Custom config and output
strato build --config ./config/strato.js --output ./dist/styles.css

# Watch mode
strato build --watch

# Minified output
strato build --minify

# Include specific files
strato build --include "src/**/*.vue" --include "src/**/*.tsx"

# Exclude directories
strato build --exclude "node_modules" --exclude "dist"
```

### inspect

Inspect utility classes to see what CSS they generate.

```bash
strato inspect <utilities> [options]
```

#### Options

| Option | Alias | Default | Description |
|--------|-------|---------|-------------|
| `--config` | `-c` | `strato.config.js` | Path to config file |
| `--json` | `-j` | `false` | Output as JSON |

#### Examples

```bash
# Single utility
strato inspect "flex"

# Multiple utilities
strato inspect "flex items-center gap-4 p-6"

# Complex utility
strato inspect "hover:bg-blue-500 focus:ring-2"

# JSON output
strato inspect "flex items-center" --json

# Custom config
strato inspect "btn-primary" --config ./custom-config.js
```

#### Output

```bash
$ strato inspect "flex items-center gap-4"

Matched utilities:
  flex              display: flex
  items-center      align-items: center
  gap-4             gap: 1rem

CSS output:
  .flex {
    display: flex;
  }
  .items-center {
    align-items: center;
  }
  .gap-4 {
    gap: 1rem;
  }
```

### init

Initialize a new Strato CSS project.

```bash
strato init [options]
```

#### Options

| Option | Alias | Default | Description |
|--------|-------|---------|-------------|
| `--yes` | `-y` | `false` | Skip prompts |
| `--config` | `-c` | `strato.config.js` | Config file name |

#### Examples

```bash
# Interactive setup
strato init

# Skip prompts
strato init --yes

# Custom config name
strato init --config strato.config.ts
```

#### Files Created

```bash
my-project/
├── strato.config.js      # Strato CSS configuration
├── strato.css            # CSS entry point
└── package.json          # Updated with scripts
```

### version

Display version information.

```bash
strato version
```

#### Output

```bash
$ strato version

Strato CSS CLI: v1.0.0
Strato CSS Core: v1.0.0
UnoCSS: v0.58.0
Node: v20.0.0
```

## Package.json Scripts

Add scripts to your `package.json`:

```json
{
  "scripts": {
    "build:css": "strato build",
    "watch:css": "strato build --watch",
    "build:css:min": "strato build --minify",
    "inspect": "strato inspect"
  }
}
```

## Usage Examples

### Development Workflow

```bash
# Terminal 1 - Watch CSS
pnpm watch:css

# Terminal 2 - Dev server
pnpm dev
```

### Production Build

```bash
# Build minified CSS
pnpm build:css:min

# Output: dist/styles.min.css
```

### CI/CD Pipeline

```yaml
# .github/workflows/build.yml
name: Build
on: [push]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - run: pnpm install
      - run: strato build --minify
      - uses: actions/upload-artifact@v3
        with:
          name: styles
          path: strato.css
```

### Pre-commit Hook

```bash
# .husky/pre-commit
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

# Build CSS to check for errors
strato build --minify

# Run tests
pnpm test
```

## Configuration File

The CLI reads configuration from `strato.config.js`:

```javascript
// strato.config.js
export default {
  presets: [
    require('@strato-css/preset-base')
  ],
  theme: {
    colors: {
      primary: '#3b82f6',
    }
  },
  shortcuts: {
    'btn': 'px-4 py-2 rounded-lg font-medium',
    'btn-primary': 'btn bg-primary text-white hover:bg-primary/90',
  }
};
```

### TypeScript Config

```typescript
// strato.config.ts
import { defineConfig } from '@strato-css/core';

export default defineConfig({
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

```bash
# .env
PRIMARY_COLOR=#ff0000

# Build with env vars
pnpm build:css
```

## Watch Mode

Watch mode automatically rebuilds CSS when files change:

```bash
strato build --watch
```

Features:
- **Fast rebuilds** - Only scans changed files
- **Debouncing** - Waits for changes to settle
- **Error reporting** - Shows build errors in terminal

### Watch with Multiple Targets

```bash
# Watch for changes and rebuild
strato build --watch --include "src/**/*.{vue,tsx,jsx}" --output dist/styles.css
```

## Build Optimization

### Minification

```bash
strato build --minify
```

Reduces file size by:
- Removing whitespace
- Removing comments
- Compressing CSS

### Source Maps

Source maps are automatically generated in development:

```bash
strato build
# Outputs strato.css + strato.css.map
```

### Production Build

```bash
# Full production build
strato build --minify --output dist/styles.min.css
```

## Troubleshooting

### Command Not Found

```bash
# Install globally
pnpm add -g @strato-css/cli

# Or use npx
npx strato build
```

### Config Not Found

```bash
# Specify config path
strato build --config ./custom/path/to/config.js
```

### Build Errors

```bash
# Verbose output
DEBUG=strato:* strato build
```

### Watch Mode Issues

```bash
# Clear cache and retry
rm -rf .cache
strato build --watch
```

## Next Steps

- [Build Command](/cli/build) - Build command reference
- [Inspect Command](/cli/inspect) - Inspect utilities
- [Init Command](/cli/init) - Initialize projects
- [Version Command](/cli/version) - Version information

---

<Callout type="info">
  **Tip**: Use `npx strato <command>` to run the CLI without installing it globally. This ensures you're always using the latest version.
</Callout>
