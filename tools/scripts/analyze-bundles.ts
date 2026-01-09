#!/usr/bin/env node
/**
 * Script to analyze bundle sizes across all packages
 */

import { execSync } from 'child_process';
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

interface BundleInfo {
  name: string;
  size: number;
  gzip: number;
  path: string;
}

interface PackageBundles {
  name: string;
  bundles: BundleInfo[];
  totalSize: number;
  totalGzip: number;
}

const packagesDir = join(process.cwd(), 'packages');

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i]}`;
}

function getGzipSize(filePath: string): number {
  try {
    const output = execSync(`gzip -9 -c "${filePath}" | wc -c`, {
      encoding: 'utf-8',
      shell: '/bin/bash',
    });
    return parseInt(output.trim());
  } catch {
    return 0;
  }
}

function analyzePackage(packageDir: string): PackageBundles | null {
  const distPath = join(packagesDir, packageDir, 'dist');

  if (!existsSync(distPath)) {
    return null;
  }

  const pkgJsonPath = join(packagesDir, packageDir, 'package.json');
  const pkgJson = JSON.parse(readFileSync(pkgJsonPath, 'utf-8'));

  const bundles: BundleInfo[] = [];

  // Find all JS files in dist
  const files = execSync('find . -type f -name "*.js" -o -name "*.mjs"', {
    cwd: distPath,
    encoding: 'utf-8',
  })
    .trim()
    .split('\n')
    .filter((f) => f);

  for (const file of files) {
    const filePath = join(distPath, file);
    const stats = require('fs').statSync(filePath);
    const size = stats.size;
    const gzip = getGzipSize(filePath);

    bundles.push({
      name: file,
      size,
      gzip,
      path: filePath,
    });
  }

  const totalSize = bundles.reduce((sum, b) => sum + b.size, 0);
  const totalGzip = bundles.reduce((sum, b) => sum + b.gzip, 0);

  return {
    name: pkgJson.name,
    bundles,
    totalSize,
    totalGzip,
  };
}

async function main() {
  console.log('📦 Analyzing bundle sizes...\n');

  // Get all packages
  const packageDirs = execSync('ls -1', {
    cwd: packagesDir,
    encoding: 'utf-8',
  })
    .trim()
    .split('\n')
    .filter((d) => d && !d.startsWith('.'));

  const packageBundles: PackageBundles[] = [];

  for (const dir of packageDirs) {
    const bundles = analyzePackage(dir);
    if (bundles && bundles.bundles.length > 0) {
      packageBundles.push(bundles);
    }
  }

  // Display results
  for (const pkg of packageBundles) {
    console.log(`\n${pkg.name}`);
    console.log('─'.repeat(60));

    for (const bundle of pkg.bundles) {
      console.log(
        `  ${bundle.name}\n    Size: ${formatBytes(bundle.size)} | Gzip: ${formatBytes(bundle.gzip)}`
      );
    }

    console.log(
      `\n  Total: ${formatBytes(pkg.totalSize)} | Gzip: ${formatBytes(pkg.totalGzip)}`
    );
  }

  // Summary
  console.log('\n\n📊 Summary');
  console.log('═'.repeat(60));

  const corePackage = packageBundles.find((p) => p.name === '@strato-css/core');

  if (corePackage) {
    console.log(`\n@strato-css/core:`);
    console.log(`  Size: ${formatBytes(corePackage.totalGzip)} (gzipped)`);
    console.log(`  Target: < 50KB`);

    if (corePackage.totalGzip > 50 * 1024) {
      console.log(`  ⚠️  Bundle is larger than target!`);
    } else {
      console.log(`  ✅ Bundle size is within target!`);
    }
  }

  // Total across all packages
  const grandTotal = packageBundles.reduce((sum, p) => sum + p.totalGzip, 0);
  console.log(`\nGrand Total: ${formatBytes(grandTotal)} (gzipped)`);
}

main().catch((error) => {
  console.error('Error:', error);
  process.exit(1);
});
