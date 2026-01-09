#!/usr/bin/env node
/**
 * Script to prepare release of Strato CSS
 */

import { execSync } from 'child_process';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';

interface PackageJson {
  name: string;
  version: string;
  private?: boolean;
}

const version = '0.1.0';

function checkVersion() {
  console.log('🔍 Checking version consistency...\n');

  const packagesDir = join(process.cwd(), 'packages');
  const appsDir = join(process.cwd(), 'apps');

  const getPackageDirs = (dir: string) => {
    if (!existsSync(dir)) return [];
    return execSync('ls -1', { cwd: dir, encoding: 'utf-8' })
      .split('\n')
      .filter((name) => name && !name.startsWith('.'));
  };

  const packageDirs = getPackageDirs(packagesDir);
  const appDirs = getPackageDirs(appsDir);

  const checkDir = (dir: string, basePath: string) => {
    const pkgPath = join(basePath, dir, 'package.json');

    if (!existsSync(pkgPath)) return;

    const pkg: PackageJson = JSON.parse(readFileSync(pkgPath, 'utf-8'));

    // Skip private packages
    if (pkg.private) return;

    if (pkg.version !== version) {
      console.log(`⚠️  ${pkg.name}: version ${pkg.version} (expected ${version})`);
      return false;
    } else {
      console.log(`✅ ${pkg.name}: ${pkg.version}`);
      return true;
    }
  };

  let allCorrect = true;

  console.log('Packages:');
  for (const dir of packageDirs) {
    if (!checkDir(dir, packagesDir)) allCorrect = false;
  }

  console.log('\nApps:');
  for (const dir of appDirs) {
    if (!checkDir(dir, appsDir)) allCorrect = false;
  }

  if (!allCorrect) {
    console.log('\n❌ Version mismatch detected!');
    process.exit(1);
  } else {
    console.log('\n✅ All versions consistent!');
  }
}

function checkLicenses() {
  console.log('\n🔍 Checking licenses...\n');

  const licensePath = join(process.cwd(), 'LICENSE');

  if (!existsSync(licensePath)) {
    console.log('❌ LICENSE file not found');
    process.exit(1);
  }

  console.log('✅ LICENSE file exists');

  // Check MIT license
  const license = readFileSync(licensePath, 'utf-8');
  if (!license.includes('MIT')) {
    console.log('⚠️  License is not MIT');
  } else {
    console.log('✅ MIT License');
  }
}

function checkReadmes() {
  console.log('\n🔍 Checking README files...\n');

  const packagesDir = join(process.cwd(), 'packages');
  const packageDirs = execSync('ls -1', {
    cwd: packagesDir,
    encoding: 'utf-8',
  })
    .split('\n')
    .filter((name) => name && !name.startsWith('.'));

  let allHaveReadme = true;

  for (const dir of packageDirs) {
    const readmePath = join(packagesDir, dir, 'README.md');

    if (!existsSync(readmePath)) {
      console.log(`⚠️  ${dir}: No README.md`);
      allHaveReadme = false;
    } else {
      console.log(`✅ ${dir}: README.md exists`);
    }
  }

  if (!allHaveReadme) {
    console.log('\n⚠️  Some packages missing README');
  }
}

function runTests() {
  console.log('\n🧪 Running tests...\n');

  try {
    execSync('pnpm test', { stdio: 'inherit' });
    console.log('\n✅ All tests passed');
  } catch {
    console.log('\n❌ Tests failed');
    process.exit(1);
  }
}

function runBuild() {
  console.log('\n🏗️  Building all packages...\n');

  try {
    execSync('pnpm build', { stdio: 'inherit' });
    console.log('\n✅ Build successful');
  } catch {
    console.log('\n❌ Build failed');
    process.exit(1);
  }
}

function runQualityChecks() {
  console.log('\n✨ Running quality checks...\n');

  try {
    execSync('pnpm quality:lint', { stdio: 'inherit' });
    execSync('pnpm quality:typecheck', { stdio: 'inherit' });
    console.log('\n✅ Quality checks passed');
  } catch {
    console.log('\n❌ Quality checks failed');
    process.exit(1);
  }
}

function createGitTag() {
  console.log('\n🏷️  Creating git tag...\n');

  try {
    execSync(`git tag -a v${version} -m "Release v${version}"`, { stdio: 'inherit' });
    console.log(`✅ Tag v${version} created`);
  } catch {
    console.log('\n❌ Failed to create tag');
    process.exit(1);
  }
}

function createReleaseNotes() {
  console.log('\n📝 Creating release notes...\n');

  const changelog = readFileSync(join(process.cwd(), 'CHANGELOG.md'), 'utf-8');

  // Extract current version section
  const versionRegex = new RegExp(
    `## \\[${version}\\] - [\\d-]+([\\s\\S]*?)(?=
## \\[|$)`,
    'm'
  );

  const match = changelog.match(versionRegex);

  if (!match) {
    console.log('⚠️  No changelog entry found for v' + version);
    return;
  }

  const releaseNotes = match[1].trim();
  const releaseNotesPath = join(process.cwd(), 'RELEASE_NOTES.md');

  writeFileSync(releaseNotesPath, releaseNotes);
  console.log('✅ Release notes written to RELEASE_NOTES.md');
}

function prepareAnnouncement() {
  console.log('\n📢 Preparing announcement...\n');

  const announcement = `# 🚀 Strato CSS v${version} - Initial Release!

We're excited to announce the first release of Strato CSS - a modern, utility-first CSS framework built on UnoCSS.

## What is Strato CSS?

Strato CSS provides a comprehensive set of utility classes for building custom designs without leaving your HTML. Built on top of UnoCSS, it offers:

- ⚡ **Fast** - Instant compilation with ~10KB gzipped core
- 🎨 **Flexible** - Custom themes, rules, and shortcuts
- 📱 **Responsive** - Mobile-first design utilities
- 🌙 **Dark Mode** - Built-in dark mode support
- 🔧 **Tooling** - CLI, Vite, Webpack, PostCSS integrations
- 🎯 **Framework Agnostic** - React, Vue, Svelte, Solid support

## What's New in v${version}

### Core Framework
- 145+ base utilities (spacing, layout, colors, typography, borders, flexbox, grid)
- Default theme with design tokens
- Responsive, dark mode, and state variants
- Custom rules and shortcuts support

### Presets
- \`@strato-css/preset-base\` - Tailwind-compatible base preset
- \`@strato-css/preset-advanced\` - 350+ advanced utilities

### Integrations
- Build tools: Vite, Webpack, PostCSS
- Frameworks: React, Vue, Svelte, Solid
- CLI tool for common tasks

### Documentation
- Comprehensive documentation site
- 17 guides with 150+ examples
- Interactive playground

## Installation

\`\`\`bash
pnpm add @strato-css/core
\`\`\`

## Quick Start

\`\`\`bash
# Initialize
strato init

# Build CSS
strato build
\`\`\`

## Links

- [Documentation](https://stratocss.dev)
- [GitHub](https://github.com/stratocss/stratocss)
- [npm](https://www.npmjs.com/package/@strato-css/core)

## Acknowledgments

Built on [UnoCSS](https://unocss.dev/) by Anthony Fu.
Inspired by [Tailwind CSS](https://tailwindcss.com/) by Adam Wathan.

---

Enjoy building with Strato CSS! 🎨
`;

  const announcementPath = join(process.cwd(), 'ANNOUNCEMENT.md');
  writeFileSync(announcementPath, announcement);
  console.log('✅ Announcement written to ANNOUNCEMENT.md');
}

async function main() {
  console.log('🚀 Preparing Strato CSS v' + version + ' release\n');
  console.log('═'.repeat(60));

  checkVersion();
  checkLicenses();
  checkReadmes();
  runBuild();
  runTests();
  runQualityChecks();
  createReleaseNotes();
  prepareAnnouncement();
  createGitTag();

  console.log('\n' + '═'.repeat(60));
  console.log('\n✅ Release preparation complete!');
  console.log('\nNext steps:');
  console.log('  1. Review RELEASE_NOTES.md and ANNOUNCEMENT.md');
  console.log('  2. Commit changes: git add . && git commit -m "chore: prepare v' + version + ' release"');
  console.log('  3. Push to GitHub: git push origin main --tags');
  console.log('  4. Publish to npm: pnpm changeset:publish');
  console.log('  5. Create GitHub release with RELEASE_NOTES.md');
}

main().catch((error) => {
  console.error('Error:', error);
  process.exit(1);
});
