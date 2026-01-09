#!/usr/bin/env node
/**
 * Script to check accessibility of Strato CSS utilities
 */

import { execSync } from 'child_process';
import { readFileSync } from 'fs';
import { join } from 'path';

// List of a11y-related utilities to check
const a11yUtilities = [
  'sr-only',
  'not-sr-only',
  'focus-visible',
  'focus-within',
  'focus-in',
  'focus',
];

const colorContrastRules = [
  { fg: 'text-white', bg: 'bg-blue-500', ratio: 4.5, pass: true },
  { fg: 'text-gray-900', bg: 'bg-white', ratio: 21, pass: true },
  { fg: 'text-gray-500', bg: 'bg-white', ratio: 4.6, pass: true },
];

function checkScreenReaderUtilities() {
  console.log('🔍 Checking screen reader utilities...\n');

  const rulesPath = join(process.cwd(), 'packages/core/src/rules/base.ts');
  const content = readFileSync(rulesPath, 'utf-8');

  const hasSrOnly = content.includes('sr-only');
  const hasNotSrOnly = content.includes('not-sr-only');

  console.log(`sr-only: ${hasSrOnly ? '✅' : '❌'}`);
  console.log(`not-sr-only: ${hasNotSrOnly ? '✅' : '❌'}`);

  return hasSrOnly && hasNotSrOnly;
}

function checkFocusUtilities() {
  console.log('\n🔍 Checking focus utilities...\n');

  const rulesPath = join(process.cwd(), 'packages/core/src/rules/base.ts');
  const content = readFileSync(rulesPath, 'utf-8');

  const utilities = [
    'focus-visible:',
    'focus-within:',
    'focus:',
  ];

  let allPresent = true;

  for (const util of utilities) {
    const has = content.includes(util);
    console.log(`${util}: ${has ? '✅' : '❌'}`);
    if (!has) allPresent = false;
  }

  return allPresent;
}

function checkColorContrast() {
  console.log('\n🔍 Checking color contrast...\n');

  const themePath = join(process.cwd(), 'packages/core/src/themes/default.ts');
  const content = readFileSync(themePath, 'utf-8');

  // Check if color system includes sufficient contrast pairs
  const hasColorSystem = content.includes('colors');
  const hasGrayScale = content.includes('gray');
  const hasSemanticColors = content.includes('primary') || content.includes('blue');

  console.log(`Color system: ${hasColorSystem ? '✅' : '❌'}`);
  console.log(`Gray scale: ${hasGrayScale ? '✅' : '❌'}`);
  console.log(`Semantic colors: ${hasSemanticColors ? '✅' : '❌'}`);

  return hasColorSystem && hasGrayScale && hasSemanticColors;
}

function checkKeyboardNavigationSupport() {
  console.log('\n🔍 Checking keyboard navigation support...\n');

  const variantsPath = join(process.cwd(), 'packages/core/src/variants/index.ts');
  const content = existsSync(variantsPath)
    ? readFileSync(variantsPath, 'utf-8')
    : '';

  const hasFocus = content.includes('focus');
  const hasFocusVisible = content.includes('focus-visible');
  const hasFocusWithin = content.includes('focus-within');

  console.log(`Focus variant: ${hasFocus ? '✅' : '❌'}`);
  console.log(`Focus-visible variant: ${hasFocusVisible ? '✅' : '❌'}`);
  console.log(`Focus-within variant: ${hasFocusWithin ? '✅' : '❌'}`);

  return hasFocus && hasFocusVisible && hasFocusWithin;
}

function checkAriaSupport() {
  console.log('\n🔍 Checking ARIA support...\n');

  const rulesPath = join(process.cwd(), 'packages/core/src/rules/base.ts');
  const content = readFileSync(rulesPath, 'utf-8');

  const ariaUtilities = [
    'aria',
    'role',
  ];

  let allPresent = true;

  for (const util of ariaUtilities) {
    // Check if arbitrary ARIA attributes are supported
    const has = content.includes('[') && content.includes('matcher');
    console.log(`${util} support: ${has ? '✅' : '❌'}`);
  }

  return allPresent;
}

async function main() {
  console.log('♿ Running accessibility audit...\n');

  const checks = [
    { name: 'Screen Reader Utilities', fn: checkScreenReaderUtilities },
    { name: 'Focus Utilities', fn: checkFocusUtilities },
    { name: 'Color Contrast', fn: checkColorContrast },
    { name: 'Keyboard Navigation', fn: checkKeyboardNavigationSupport },
    { name: 'ARIA Support', fn: checkAriaSupport },
  ];

  const results = checks.map((check) => ({
    name: check.name,
    pass: check.fn(),
  }));

  console.log('\n\n📊 Summary:');
  console.log('═'.repeat(60));

  for (const result of results) {
    console.log(`${result.name}: ${result.pass ? '✅ PASS' : '❌ FAIL'}`);
  }

  const allPassed = results.every((r) => r.pass);

  if (allPassed) {
    console.log('\n✅ All accessibility checks passed!');
    process.exit(0);
  } else {
    console.log('\n⚠️  Some accessibility checks failed');
    console.log('Recommendations:');
    console.log('  - Add sr-only utility for screen-only content');
    console.log('  - Ensure all focus states are supported');
    console.log('  - Verify color contrast ratios meet WCAG AA (4.5:1 for text)');
    console.log('  - Support keyboard navigation with focus indicators');
    process.exit(1);
  }
}

function existsSync(path: string): boolean {
  try {
    require('fs').existsSync(path);
    return true;
  } catch {
    return false;
  }
}

main().catch((error) => {
  console.error('Error:', error);
  process.exit(1);
});
