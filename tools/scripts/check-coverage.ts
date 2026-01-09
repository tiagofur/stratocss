#!/usr/bin/env node
/**
 * Script to check test coverage across all packages
 */

import { execSync } from 'child_process';
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

interface PackageInfo {
  name: string;
  path: string;
  hasTests: boolean;
  coverage?: {
    lines: number;
    functions: number;
    branches: number;
    statements: number;
  };
}

const packagesDir = join(process.cwd(), 'packages');
const appsDir = join(process.cwd(), 'apps');

const packages: PackageInfo[] = [];

// Get all package directories
function getPackageDirs(dir: string): string[] {
  if (!existsSync(dir)) return [];

  return execSync('ls -1', { cwd: dir, encoding: 'utf-8' })
    .split('\n')
    .filter((name) => name && !name.startsWith('.'));
}

// Get test info for a package
function getPackageInfo(packageDir: string): PackageInfo | null {
  const pkgPath = join(packagesDir, packageDir);
  const pkgJsonPath = join(pkgPath, 'package.json');

  if (!existsSync(pkgJsonPath)) return null;

  const pkgJson = JSON.parse(readFileSync(pkgJsonPath, 'utf-8'));
  const testName = join(pkgPath, 'src');

  // Check if tests exist
  const testDirs = ['tests', 'test', '__tests__', '__test__'];
  const hasTests = testDirs.some((dir) =>
    existsSync(join(pkgPath, dir))
  ) || existsSync(join(testName, 'test'));

  return {
    name: pkgJson.name,
    path: pkgPath,
    hasTests,
  };
}

// Check coverage for a package
function checkCoverage(pkg: PackageInfo) {
  if (!pkg.hasTests) {
    console.log(`⚠️  ${pkg.name}: No tests found`);
    return;
  }

  try {
    // Run vitest with coverage
    const output = execSync(
      `pnpm --filter ${pkg.name} test -- --coverage --reporter=verbose`,
      {
        cwd: process.cwd(),
        encoding: 'utf-8',
        stdio: 'pipe',
      }
    );

    // Parse coverage from output
    const linesMatch = output.match(/Lines\s+([\d.]+)/);
    const functionsMatch = output.match(/Functions\s+([\d.]+)/);
    const branchesMatch = output.match(/Branches\s+([\d.]+)/);
    const statementsMatch = output.match(/Statements\s+([\d.]+)/);

    pkg.coverage = {
      lines: linesMatch ? parseFloat(linesMatch[1]) : 0,
      functions: functionsMatch ? parseFloat(functionsMatch[1]) : 0,
      branches: branchesMatch ? parseFloat(branchesMatch[1]) : 0,
      statements: statementsMatch ? parseFloat(statementsMatch[1]) : 0,
    };

    const avg =
      (pkg.coverage.lines +
        pkg.coverage.functions +
        pkg.coverage.branches +
        pkg.coverage.statements) / 4;

    if (avg >= 80) {
      console.log(`✅ ${pkg.name}: ${avg.toFixed(2)}% coverage`);
    } else {
      console.log(`⚠️  ${pkg.name}: ${avg.toFixed(2)}% coverage (target: 80%)`);
    }
  } catch (error) {
    console.error(`❌ ${pkg.name}: Error running tests`);
  }
}

// Main execution
async function main() {
  console.log('🔍 Checking test coverage across all packages...\n');

  // Get all packages
  const packageDirs = getPackageDirs(packagesDir);
  const appDirs = getPackageDirs(appsDir);

  // Collect package info
  for (const dir of [...packageDirs, ...appDirs]) {
    const pkgDir = join(packagesDir, dir);
    const info = getPackageInfo(dir);
    if (info) packages.push(info);
  }

  // Check coverage for each package
  for (const pkg of packages) {
    checkCoverage(pkg);
  }

  // Summary
  console.log('\n📊 Summary:');
  const withTests = packages.filter((p) => p.hasTests).length;
  const withCoverage = packages.filter((p) => p.coverage).length;
  const avgCoverage = withCoverage > 0
    ? packages
        .filter((p) => p.coverage)
        .reduce((sum, p) => {
          const avg =
            (p.coverage!.lines +
              p.coverage!.functions +
              p.coverage!.branches +
              p.coverage!.statements) / 4;
          return sum + avg;
        }, 0) / withCoverage
    : 0;

  console.log(`Total packages: ${packages.length}`);
  console.log(`With tests: ${withTests}`);
  console.log(`With coverage: ${withCoverage}`);
  console.log(`Average coverage: ${avgCoverage.toFixed(2)}%`);

  if (avgCoverage < 80) {
    console.log('\n⚠️  Target: 80% coverage');
    process.exit(1);
  } else {
    console.log('\n✅ Target met!');
    process.exit(0);
  }
}

main().catch((error) => {
  console.error('Error:', error);
  process.exit(1);
});
