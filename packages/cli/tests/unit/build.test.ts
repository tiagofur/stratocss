import { describe, test, expect, beforeEach, vi } from 'vitest';
import { Command } from 'commander';
import { buildCommand } from '../../src/commands/build';

describe('CLI: build command', () => {
  test('debería estar definido', () => {
    expect(buildCommand).toBeDefined();
    expect(buildCommand.name()).toBe('build');
  });

  test('debería tener descripción', () => {
    expect(buildCommand.description()).toBeDefined();
  });

  test('debería tener opción -c, --config', () => {
    const configOption = buildCommand.options.find(o => o.long === 'config');
    expect(configOption).toBeDefined();
    expect(configOption?.flags).toBe('-c, --config');
  });

  test('debería tener opción -o, --output', () => {
    const outputOption = buildCommand.options.find(o => o.long === 'output');
    expect(outputOption).toBeDefined();
    expect(outputOption?.flags).toBe('-o, --output');
  });

  test('debería tener opción -w, --watch', () => {
    const watchOption = buildCommand.options.find(o => o.long === 'watch');
    expect(watchOption).toBeDefined();
    expect(watchOption?.flags).toBe('-w, --watch');
  });

  test('debería tener opción -m, --minify', () => {
    const minifyOption = buildCommand.options.find(o => o.long === 'minify');
    expect(minifyOption).toBeDefined();
    expect(minifyOption?.flags).toBe('-m, --minify');
  });

  test('debería tener opción --include', () => {
    const includeOption = buildCommand.options.find(o => o.long === 'include');
    expect(includeOption).toBeDefined();
  });

  test('debería tener opción --exclude', () => {
    const excludeOption = buildCommand.options.find(o => o.long === 'exclude');
    expect(excludeOption).toBeDefined();
  });

  test('debería tener handler', () => {
    expect(buildCommand.actions).toBeDefined();
    expect(buildCommand.actions.length).toBeGreaterThan(0);
  });

  test('debería tener opciones por defecto', () => {
    const options = buildCommand.options;
    const configOption = options.find(o => o.long === 'config');
    const outputOption = options.find(o => o.long === 'output');

    expect(configOption?.defaultValue).toBe('strato.config.js');
    expect(outputOption?.defaultValue).toBe('strato.css');
  });
});
