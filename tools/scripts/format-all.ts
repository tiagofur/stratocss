#!/usr/bin/env node
/**
 * Script to format all files with Prettier
 */

import { execSync } from 'child_process';
import { existsSync } from 'fs';
import { join } from 'path';

const packageJsonPath = join(process.cwd(), 'package.json');

async function main() {
  console.log('✨ Formatting all files with Prettier...\n');

  // Check if prettier is installed
  const pkgJson = JSON.parse(require('fs').readFileSync(packageJsonPath, 'utf-8'));

  if (!pkgJson.devDependencies?.prettier && !pkgJson.dependencies?.prettier) {
    console.log('⚠️  Prettier not found. Installing...');
    execSync('pnpm add -D prettier', { stdio: 'inherit' });
  }

  // Run prettier
  try {
    execSync(
      'npx prettier --write "**/*.{js,jsx,ts,tsx,json,md,yml,yaml,css,scss,html}"',
      {
        stdio: 'inherit',
      }
    );

    console.log('\n✅ All files formatted!');
  } catch (error) {
    console.error('\n❌ Formatting failed!');
    process.exit(1);
  }
}

main().catch((error) => {
  console.error('Error:', error);
  process.exit(1);
});
