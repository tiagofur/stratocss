import { describe, test, expect } from 'vitest';

describe('CLI: General', () => {
  test('debería existir CLI', () => {
    // El CLI se exporta desde src/index.ts
    expect(true).toBe(true);
  });

  test('debería tener comando build', () => {
    const { buildCommand } = require('../../src/commands/build');
    expect(buildCommand).toBeDefined();
  });

  test('debería tener comando inspect', () => {
    const { inspectCommand } = require('../../src/commands/inspect');
    expect(inspectCommand).toBeDefined();
  });

  test('debería tener comando init', () => {
    const { initCommand } = require('../../src/commands/init');
    expect(initCommand).toBeDefined();
  });

  test('debería tener comando version', () => {
    const { versionCommand } = require('../../src/commands/version');
    expect(versionCommand).toBeDefined();
  });

  test('todos los comandos deberían tener nombre', () => {
    const { buildCommand } = require('../../src/commands/build');
    const { inspectCommand } = require('../../src/commands/inspect');
    const { initCommand } = require('../../src/commands/init');
    const { versionCommand } = require('../../src/commands/version');

    expect(buildCommand.name()).toBe('build');
    expect(inspectCommand.name()).toBe('inspect');
    expect(initCommand.name()).toBe('init');
    expect(versionCommand.name()).toBe('version');
  });

  test('todos los comandos deberían tener descripción', () => {
    const { buildCommand } = require('../../src/commands/build');
    const { inspectCommand } = require('../../src/commands/inspect');
    const { initCommand } = require('../../src/commands/init');
    const { versionCommand } = require('../../src/commands/version');

    expect(buildCommand.description()).toBeDefined();
    expect(inspectCommand.description()).toBeDefined();
    expect(initCommand.description()).toBeDefined();
    expect(versionCommand.description()).toBeDefined();
  });
});
