# CLI Overview

The Strato CSS CLI provides commands for building, inspecting, and managing your Strato CSS projects.

## Installation

```bash
# Global installation (recommended for easy access)
pnpm add -g @strato-css/cli

# Local installation (use with npx)
pnpm add -D @strato-css/cli
```

## Available Commands

| Command | Description |
|---------|-------------|
| [build](/cli/build) | Compile CSS and output to file |
| [inspect](/cli/inspect) | Inspect utilities and see generated CSS |
| [init](/cli/init) | Initialize a new project |
| [version](/cli/version) | Show version information |

## Quick Start

### Build CSS

```bash
strato build
```

Compiles your utilities and outputs to `strato.css`.

### Inspect Utilities

```bash
strato inspect "flex items-center gap-4"
```

See what CSS gets generated for utility classes.

### Initialize Project

```bash
strato init
```

Create a new Strato CSS project with config files.

### Check Version

```bash
strato version
```

Display CLI and core version information.

## Global vs Local Usage

### Global Installation

```bash
# Install globally
pnpm add -g @strato-css/cli

# Use directly
strato build
strato inspect "flex"
strato init
```

### Local Installation

```bash
# Install locally
pnpm add -D @strato-css/cli

# Use with npx
npx strato build
npx strato inspect "flex"

# Or add to package.json scripts
pnpm build:css
```

## Common Patterns

### Development Workflow

```bash
# Terminal 1: Watch CSS
strato build --watch

# Terminal 2: Dev server
pnpm dev
```

### Production Build

```bash
# Minified CSS for production
strato build --minify --output dist/styles.min.css
```

### Package.json Scripts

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

Use with:

```bash
pnpm build:css
pnpm watch:css
pnpm build:css:min
```

## Command Reference

### Build

```bash
strato build [options]
```

Options:
- `-c, --config <path>` - Path to config file
- `-o, --output <path>` - Output file path
- `-w, --watch` - Watch for changes
- `-m, --minify` - Minify output
- `-i, --include <patterns>` - Files to include
- `-e, --exclude <patterns>` - Files to exclude

### Inspect

```bash
strato inspect <utilities> [options]
```

Options:
- `-c, --config <path>` - Path to config file
- `-j, --json` - Output as JSON

### Init

```bash
strato init [options]
```

Options:
- `-y, --yes` - Skip prompts
- `-c, --config <name>` - Config file name

### Version

```bash
strato version
```

No options.

## Help

Get help for any command:

```bash
strato --help
strato build --help
strato inspect --help
strato init --help
strato version --help
```

## Environment Variables

### STRATO_CONFIG_PATH

Specify default config file:

```bash
export STRATO_CONFIG_PATH=./config/strato.js
strato build
```

### DEBUG

Enable debug logging:

```bash
DEBUG=strato:* strato build
```

## Exit Codes

| Code | Meaning |
|------|---------|
| 0 | Success |
| 1 | General error |
| 2 | Config error |
| 3 | Build error |
| 4 | Inspect error |

## Examples

### Simple Build

```bash
strato build
```

Output: `strato.css`

### Custom Output

```bash
strato build --output ./dist/styles.css
```

### Production Build

```bash
strato build --minify --output dist/styles.min.css
```

### Inspect Utilities

```bash
strato inspect "flex items-center gap-4"
```

### Watch Mode

```bash
strato build --watch
```

### Interactive Init

```bash
strato init
```

### Silent Init

```bash
strato init --yes
```

## Troubleshooting

### Command Not Found

```bash
# If globally installed
which strato  # Check installation path

# Reinstall if needed
pnpm add -g @strato-css/cli

# Or use npx
npx strato build
```

### Permission Errors

```bash
# May need sudo for global install
sudo pnpm add -g @strato-css/cli

# Or use npx instead
npx strato build
```

### Version Conflicts

```bash
# Check which version is running
strato version

# Update to latest
pnpm update -g @strato-css/cli
```

## Related

- [Build](/cli/build) - Build command details
- [Inspect](/cli/inspect) - Inspect command details
- [Init](/cli/init) - Init command details
- [Version](/cli/version) - Version command details

---

<Callout type="info">
  **Tip**: Add CLI commands to your package.json scripts for easier access and better project documentation.
</Callout>
