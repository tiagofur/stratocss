#!/usr/bin/env node
/**
 * Script to publish Strato CSS packages to npm
 */

import { execSync } from 'child_process';
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

const version = '0.0.1';

const packagesToPublish = [
  '@strato-css/core',
  '@strato-css/preset-base',
  '@strato-css/preset-advanced',
  '@strato-css/vite',
  '@strato-css/webpack',
  '@strato-css/postcss',
  '@strato-css/cli',
  '@strato-css/react',
  '@strato-css/vue',
  '@strato-css/svelte',
  '@strato-css/solid',
];

function checkNpmAuth() {
  console.log('🔐 Checking npm authentication...\n');

  try {
    const whoami = execSync('npm whoami', { encoding: 'utf-8' }).trim();
    console.log(`✅ Logged in as: ${whoami}`);
  } catch {
    console.log('❌ Not logged in to npm');
    console.log('\nPlease run: npm login');
    process.exit(1);
  }
}

function checkBuilds() {
  console.log('\n🏗️  Checking builds...\n');

  const packagesDir = join(process.cwd(), 'packages');

  for (const pkg of packagesToPublish) {
    const pkgDir = pkg.replace('@strato-css/', '');
    const distPath = join(packagesDir, pkgDir, 'dist');

    if (!existsSync(distPath)) {
      console.log(`❌ ${pkg}: dist/ not found`);
      console.log(`\nPlease run: pnpm build`);
      process.exit(1);
    }

    console.log(`✅ ${pkg}: dist/ exists`);
  }
}

function publishPackage(pkgName: string) {
  console.log(`\n📦 Publishing ${pkgName}...`);

  try {
    // Use pnpm publish with proper access
    execSync(`pnpm --filter ${pkgName} publish --access public --no-git-checks`, {
      stdio: 'inherit',
    });
    console.log(`✅ ${pkgName} published`);
    return true;
  } catch (error) {
    console.log(`❌ ${pkgName} failed to publish`);
    return false;
  }
}

function verifyPublishing(pkgName: string) {
  console.log(`\n🔍 Verifying ${pkgName} on npm...`);

  try {
    const info = execSync(`npm info ${pkgName} --json`, {
      encoding: 'utf-8',
      stdio: 'pipe',
    });

    const data = JSON.parse(info);
    if (data.version === version) {
      console.log(`✅ ${pkgName}@${version} is on npm`);
      return true;
    } else {
      console.log(`⚠️  ${pkgName}: latest is ${data.version} (expected ${version})`);
      return false;
    }
  } catch {
    console.log(`❌ ${pkgName} not found on npm`);
    return false;
  }
}

function createGitHubRelease() {
  console.log('\n\n🐙 Creating GitHub release...\n');

  console.log('Please create a GitHub release manually:');
  console.log(`  1. Go to: https://github.com/stratocss/stratocss/releases/new`);
  console.log(`  2. Tag: v${version}`);
  console.log(`  3. Title: Release v${version}`);
  console.log(`  4. Description: Copy contents of RELEASE_NOTES.md`);
}

async function main() {
  console.log('🚀 Publishing Strato CSS v' + version + '\n');
  console.log('═'.repeat(60));

  checkNpmAuth();
  checkBuilds();

  console.log('\n\n📦 Publishing packages to npm...');
  console.log('─'.repeat(60));

  let successCount = 0;
  let failCount = 0;

  for (const pkg of packagesToPublish) {
    if (publishPackage(pkg)) {
      successCount++;
      // Verify after publishing
      await new Promise((resolve) => setTimeout(resolve, 2000)); // Wait for npm registry
      verifyPublishing(pkg);
    } else {
      failCount++;
    }
  }

  console.log('\n\n' + '═'.repeat(60));
  console.log('\n📊 Publish Summary:');
  console.log(`  Published: ${successCount}/${packagesToPublish.length}`);
  console.log(`  Failed: ${failCount}/${packagesToPublish.length}`);

  if (failCount === 0) {
    console.log('\n✅ All packages published successfully!');
    console.log('\n🎉 Strato CSS v' + version + ' is now live on npm!');

    createGitHubRelease();

    console.log('\n\n📝 Post-publish checklist:');
    console.log('  1. ✅ Create GitHub release');
    console.log('  2. 📢 Share announcement (ANNOUNCEMENT.md)');
    console.log('  3. 📝 Update website');
    console.log('  4. 🐦 Tweet about the release');
    console.log('  5. 📈 Monitor downloads and issues');
  } else {
    console.log('\n⚠️  Some packages failed to publish');
    console.log('\nPlease check the errors above and retry');
    process.exit(1);
  }
}

main().catch((error) => {
  console.error('Error:', error);
  process.exit(1);
});
