# Build Command

Compile your Strato CSS and output to a file.

## Usage

```bash
strato build [options]
```

## Options

| Option | Alias | Type | Default | Description |
|--------|-------|------|---------|-------------|
| `--config` | `-c` | `string` | `strato.config.js` | Path to config file |
| `--output` | `-o` | `string` | `strato.css` | Output file path |
| `--watch` | `-w` | `boolean` | `false` | Watch for changes |
| `--minify` | `-m` | `boolean` | `false` | Minify output CSS |
| `--include` | `-i` | `string[]` | `[]` | Glob patterns to include |
| `--exclude` | `-e` | `string[]` | `[]` | Directories/patterns to exclude |

## Examples

### Basic Build

```bash
strato build
```

Builds CSS using default `strato.config.js` and outputs to `strato.css`.

### Custom Output

```bash
strato build --output ./dist/styles.css
```

Outputs compiled CSS to `./dist/styles.css`.

### Minified Build

```bash
strato build --minify --output ./dist/styles.min.css
```

Creates minified CSS for production.

### Watch Mode

```bash
strato build --watch
```

Watches for file changes and automatically rebuilds CSS.

### Include Specific Files

```bash
strato build --include "src/**/*.vue" --include "src/**/*.tsx"
```

Only scans Vue and TSX files.

### Exclude Directories

```bash
strato build --exclude "node_modules" --exclude "dist" --exclude ".cache"
```

Excludes specified directories from scanning.

### Complete Build Command

```bash
strato build \
  --config ./config/strato.production.js \
  --output ./dist/css/styles.min.css \
  --minify \
  --include "src/**/*.{vue,tsx,jsx}" \
  --exclude "node_modules" \
  --exclude "dist"
```

## Package.json Scripts

```json
{
  "scripts": {
    "build:css": "strato build",
    "build:css:min": "strato build --minify",
    "watch:css": "strato build --watch",
    "build:css:prod": "strato build --minify --output dist/styles.min.css"
  }
}
```

## Watch Mode

Watch mode automatically rebuilds when files change:

```bash
strato build --watch
```

Features:
- **Fast rebuilds** - Only rescans changed files
- **Debouncing** - Waits 500ms for changes to settle
- **Clear reporting** - Shows build status and errors

### Watch with Custom Config

```bash
strato build --watch --config ./strato.dev.js
```

### Watch with Specific Output

```bash
strato build --watch --output ./dev/styles.css
```

## Build Output

The build command generates:

1. **CSS file** - Compiled utilities
2. **Source map** - For debugging (development only)
3. **Build stats** - Console output with file size

### Example Output

```bash
$ strato build

✓ Scanning files...
✓ Found 45 utilities
✓ Generated strato.css (12.4 KB)
✓ Generated strato.css.map (45.2 KB)

✓ Build complete in 234ms
```

## Minification

Minified output for production:

```bash
strato build --minify
```

Reduces file size by:
- Removing whitespace
- Removing comments
- Compressing CSS rules

Typical size reduction: 40-60%

## Configuration Files

The build command uses `strato.config.js` by default:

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
  }
};
```

### Multiple Configs

```bash
# Development
strato build --config strato.dev.js

# Production
strato build --config strato.prod.js --minify
```

### Environment-Specific Configs

```javascript
// strato.prod.js
import baseConfig from './strato.config.js';

export default {
  ...baseConfig,
  // Production-specific settings
};
```

## Include Patterns

Specify which files to scan for utilities:

```bash
# All TypeScript and JSX files
strato build --include "src/**/*.{ts,tsx}"

# Vue files only
strato build --include "src/**/*.vue"

# Multiple patterns
strato build --include "src/**/*.vue" --include "src/**/*.tsx" --include "src/**/*.jsx"
```

## Exclude Patterns

Exclude directories and files from scanning:

```bash
# Common exclusions
strato build --exclude node_modules --exclude dist --exclude .cache

# Exclude test files
strato build --exclude "**/*.test.ts" --exclude "**/*.spec.ts"

# Multiple exclusions
strato build \
  --exclude node_modules \
  --exclude dist \
  --exclude build \
  --exclude .cache \
  --exclude "**/*.test.ts"
```

## CI/CD Integration

### GitHub Actions

```yaml
name: Build CSS
on: [push]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - run: pnpm install
      - run: strato build --minify --output dist/styles.min.css
      - uses: actions/upload-artifact@v3
        with:
          name: styles
          path: dist/styles.min.css
```

### GitLab CI

```yaml
build:css:
  script:
    - pnpm install
    - strato build --minify --output dist/styles.min.css
  artifacts:
    paths:
      - dist/styles.min.css
```

### NPM Scripts

```json
{
  "scripts": {
    "prebuild": "strato build --minify",
    "build": "vite build",
    "postbuild": "ls -lh dist/styles.min.css"
  }
}
```

## Troubleshooting

### No Utilities Found

```bash
✓ Scanning files...
✗ No utilities found

Solution:
  - Check include patterns match your files
  - Verify files contain utility classes
  - Check exclude patterns aren't too broad
```

### Config Not Found

```bash
✗ Config file not found: ./custom/config.js

Solution:
  - Use --config to specify correct path
  - Create config file if missing
```

### Build Errors

```bash
✗ Build failed: Invalid theme value

Solution:
  - Check config for syntax errors
  - Verify theme values are valid
  - Run with DEBUG=strato:* for details
```

## Performance Tips

### Speed Up Builds

```bash
# Exclude unnecessary directories
strato build --exclude "node_modules" --exclude ".git"

# Use specific include patterns
strato build --include "src/**/*.{vue,tsx}"

# Use cache (automatic in watch mode)
strato build --watch
```

### Optimize for Production

```bash
# Minify for smaller file size
strato build --minify

# Use specific config for production
strato build --config strato.prod.js
```

## Related Commands

- [strato inspect](/cli/inspect) - Inspect utilities
- [strato init](/cli/init) - Initialize project
- [strato version](/cli/version) - Show version info

---

<Callout type="tip">
  **Pro Tip**: Use watch mode during development for instant feedback. The build cache ensures only changed files are rescanned.
</Callout>
