#!/usr/bin/env node
/**
 * Script to run linter across all packages
 */

import { execSync } from 'child_process';
import { existsSync } from 'fs';
import { join } from 'path';

interface LintResult {
  package: string;
  success: boolean;
  errors: number;
  warnings: number;
}

const packagesDir = join(process.cwd(), 'packages');
const appsDir = join(process.cwd(), 'apps');

function getPackageDirs(dir: string): string[] {
  if (!existsSync(dir)) return [];

  return execSync('ls -1', { cwd: dir, encoding: 'utf-8' })
    .split('\n')
    .filter((name) => name && !name.startsWith('.'));
}

function lintPackage(packageDir: string, basePath: string): LintResult {
  const pkgPath = join(basePath, packageDir);
  const pkgJsonPath = join(pkgPath, 'package.json');

  if (!existsSync(pkgJsonPath)) {
    return { package: packageDir, success: true, errors: 0, warnings: 0 };
  }

  const pkgJson = JSON.parse(require('fs').readFileSync(pkgJsonPath, 'utf-8'));

  // Check if package has lint script
  if (!pkgJson.scripts?.lint) {
    console.log(`⏭️  ${pkgJson.name}: No lint script`);
    return { package: pkgJson.name, success: true, errors: 0, warnings: 0 };
  }

  try {
    execSync(`pnpm --filter ${pkgJson.name} lint`, {
      cwd: process.cwd(),
      stdio: 'pipe',
    });
    console.log(`✅ ${pkgJson.name}: No linting errors`);
    return { package: pkgJson.name, success: true, errors: 0, warnings: 0 };
  } catch (error: any) {
    const output = error.stdout?.toString() || error.stderr?.toString() || '';

    // Count errors and warnings
    const errors = (output.match(/error/gi) || []).length;
    const warnings = (output.match(/warning/gi) || []).length;

    console.log(`❌ ${pkgJson.name}: ${errors} errors, ${warnings} warnings`);
    return { package: pkgJson.name, success: false, errors, warnings };
  }
}

async function main() {
  console.log('🔍 Running linter across all packages...\n');

  const packageDirs = getPackageDirs(packagesDir);
  const appDirs = getPackageDirs(appsDir);

  const results: LintResult[] = [];

  // Lint packages
  for (const dir of packageDirs) {
    results.push(lintPackage(dir, packagesDir));
  }

  // Lint apps
  for (const dir of appDirs) {
    results.push(lintPackage(dir, appsDir));
  }

  // Summary
  console.log('\n📊 Summary:');
  const total = results.length;
  const success = results.filter((r) => r.success).length;
  const failed = results.filter((r) => !r.success).length;
  const totalErrors = results.reduce((sum, r) => sum + r.errors, 0);
  const totalWarnings = results.reduce((sum, r) => sum + r.warnings, 0);

  console.log(`Total packages: ${total}`);
  console.log(`Passed: ${success}`);
  console.log(`Failed: ${failed}`);
  console.log(`Total errors: ${totalErrors}`);
  console.log(`Total warnings: ${totalWarnings}`);

  if (failed > 0) {
    console.log('\n❌ Linting failed!');
    process.exit(1);
  } else if (totalWarnings > 0) {
    console.log('\n⚠️  Linting passed with warnings');
    process.exit(0);
  } else {
    console.log('\n✅ All packages linted successfully!');
    process.exit(0);
  }
}

main().catch((error) => {
  console.error('Error:', error);
  process.exit(1);
});
