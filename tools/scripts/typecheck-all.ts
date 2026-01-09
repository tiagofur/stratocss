#!/usr/bin/env node
/**
 * Script to run TypeScript type checking across all packages
 */

import { execSync } from 'child_process';
import { existsSync } from 'fs';
import { join } from 'path';

interface TypeCheckResult {
  package: string;
  success: boolean;
  errors?: string[];
}

const packagesDir = join(process.cwd(), 'packages');
const appsDir = join(process.cwd(), 'apps');

function getPackageDirs(dir: string): string[] {
  if (!existsSync(dir)) return [];

  return execSync('ls -1', { cwd: dir, encoding: 'utf-8' })
    .split('\n')
    .filter((name) => name && !name.startsWith('.'));
}

function typecheckPackage(packageDir: string, basePath: string): TypeCheckResult {
  const pkgPath = join(basePath, packageDir);
  const pkgJsonPath = join(pkgPath, 'package.json');

  if (!existsSync(pkgJsonPath)) {
    return { package: packageDir, success: true };
  }

  const pkgJson = JSON.parse(require('fs').readFileSync(pkgJsonPath, 'utf-8'));

  // Check if package has typecheck script
  if (!pkgJson.scripts?.typecheck) {
    console.log(`⏭️  ${pkgJson.name}: No typecheck script`);
    return { package: pkgJson.name, success: true };
  }

  try {
    execSync(`pnpm --filter ${pkgJson.name} typecheck`, {
      cwd: process.cwd(),
      stdio: 'pipe',
    });
    console.log(`✅ ${pkgJson.name}: No type errors`);
    return { package: pkgJson.name, success: true };
  } catch (error: any) {
    const output = error.stdout?.toString() || error.stderr?.toString() || '';
    console.log(`❌ ${pkgJson.name}: Type errors found`);
    return {
      package: pkgJson.name,
      success: false,
      errors: output.split('\n').filter((l: string) => l.trim()),
    };
  }
}

async function main() {
  console.log('🔍 Running TypeScript type checking...\n');

  const packageDirs = getPackageDirs(packagesDir);
  const appDirs = getPackageDirs(appsDir);

  const results: TypeCheckResult[] = [];

  // Typecheck packages
  for (const dir of packageDirs) {
    results.push(typecheckPackage(dir, packagesDir));
  }

  // Typecheck apps
  for (const dir of appDirs) {
    results.push(typecheckPackage(dir, appsDir));
  }

  // Summary
  console.log('\n📊 Summary:');
  const total = results.length;
  const success = results.filter((r) => r.success).length;
  const failed = results.filter((r) => !r.success).length;

  console.log(`Total packages: ${total}`);
  console.log(`Passed: ${success}`);
  console.log(`Failed: ${failed}`);

  if (failed > 0) {
    console.log('\n❌ Type checking failed!');

    // Show errors for failed packages
    console.log('\nErrors:');
    for (const result of results) {
      if (!result.success && result.errors) {
        console.log(`\n${result.package}:`);
        result.errors.slice(0, 10).forEach((err) => console.log(`  ${err}`));
        if (result.errors.length > 10) {
          console.log(`  ... and ${result.errors.length - 10} more`);
        }
      }
    }

    process.exit(1);
  } else {
    console.log('\n✅ All packages type-checked successfully!');
    process.exit(0);
  }
}

main().catch((error) => {
  console.error('Error:', error);
  process.exit(1);
});
