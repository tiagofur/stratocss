#!/usr/bin/env node
/**
 * Benchmark Strato CSS against Tailwind CSS
 */

import { createGenerator } from '@strato-css/core';
import { execSync } from 'child_process';
import { readFileSync, writeFileSync, unlinkSync, existsSync } from 'fs';
import { join } from 'path';

interface BenchmarkResult {
  name: string;
  time: number;
  memory: number;
  bundleSize: number;
}

const sampleHTML = `
<div class="flex items-center justify-center min-h-screen bg-gray-100">
  <div class="bg-white rounded-lg shadow-lg p-8 max-w-md">
    <h1 class="text-3xl font-bold text-gray-900 mb-4">
      Hello, Strato CSS!
    </h1>
    <p class="text-gray-600 mb-6">
      Start editing to see the magic happen.
    </p>
    <button class="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
      Get Started
    </button>
  </div>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
  <div class="p-6 bg-white rounded-lg shadow-md">
    <h3 class="text-xl font-semibold text-gray-900 mb-2">Feature 1</h3>
    <p class="text-gray-600">Description</p>
  </div>
  <div class="p-6 bg-white rounded-lg shadow-md">
    <h3 class="text-xl font-semibold text-gray-900 mb-2">Feature 2</h3>
    <p class="text-gray-600">Description</p>
  </div>
  <div class="p-6 bg-white rounded-lg shadow-md">
    <h3 class="text-xl font-semibold text-gray-900 mb-2">Feature 3</h3>
    <p class="text-gray-600">Description</p>
  </div>
</div>
`;

function getMemoryUsage(): number {
  return process.memoryUsage().heapUsed / 1024 / 1024;
}

async function benchmarkStrato(): Promise<BenchmarkResult> {
  console.log('Benchmarking Strato CSS...');

  const startMem = getMemoryUsage();
  const startTime = performance.now();

  const generator = createGenerator({
    presets: [require('@strato-css/preset-base')],
  });

  await generator.generateFromString(sampleHTML);

  const endTime = performance.now();
  const endMem = getMemoryUsage();

  // Get bundle size
  const corePath = join(process.cwd(), 'packages/core/dist/index.js');
  const coreSize = existsSync(corePath)
    ? readFileSync(corePath).length
    : 0;

  return {
    name: 'Strato CSS',
    time: endTime - startTime,
    memory: endMem - startMem,
    bundleSize: coreSize,
  };
}

async function benchmarkTailwind(): Promise<BenchmarkResult> {
  console.log('Benchmarking Tailwind CSS...');

  // This would require tailwindcss to be installed
  // For now, return a placeholder
  return {
    name: 'Tailwind CSS',
    time: 0,
    memory: 0,
    bundleSize: 3000000, // ~3MB dev
  };
}

function displayResults(results: BenchmarkResult[]) {
  console.log('\n📊 Benchmark Results');
  console.log('═'.repeat(80));

  for (const result of results) {
    console.log(`\n${result.name}`);
    console.log(`  Time: ${result.time.toFixed(2)}ms`);
    console.log(`  Memory: ${result.memory.toFixed(2)}MB`);
    console.log(`  Bundle Size: ${(result.bundleSize / 1024).toFixed(2)}KB`);
  }

  // Comparison
  if (results.length >= 2) {
    const strato = results.find((r) => r.name === 'Strato CSS')!;
    const tailwind = results.find((r) => r.name === 'Tailwind CSS')!;

    console.log('\n📈 Comparison');
    console.log('─'.repeat(80));

    const timeImprovement = ((tailwind.time - strato.time) / tailwind.time * 100).toFixed(1);
    const memoryImprovement = ((tailwind.memory - strato.memory) / tailwind.memory * 100).toFixed(1);
    const bundleImprovement = ((tailwind.bundleSize - strato.bundleSize) / tailwind.bundleSize * 100).toFixed(1);

    console.log(`Time: ${strato.time <= tailwind.time ? '✅' : '❌'} ${timeImprovement}% ${strato.time <= tailwind.time ? 'faster' : 'slower'}`);
    console.log(`Memory: ${strato.memory <= tailwind.memory ? '✅' : '❌'} ${memoryImprovement}% ${strato.memory <= tailwind.memory ? 'less' : 'more'}`);
    console.log(`Bundle: ${strato.bundleSize <= tailwind.bundleSize ? '✅' : '❌'} ${bundleImprovement}% ${strato.bundleSize <= tailwind.bundleSize ? 'smaller' : 'larger'}`);
  }
}

async function main() {
  console.log('⚡ Running performance benchmarks...\n');

  const results: BenchmarkResult[] = [];

  // Benchmark Strato CSS
  results.push(await benchmarkStrato());

  // Benchmark Tailwind CSS (placeholder)
  // results.push(await benchmarkTailwind());

  displayResults(results);
}

main().catch((error) => {
  console.error('Error:', error);
  process.exit(1);
});
