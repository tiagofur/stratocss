import { describe, test, expect } from 'vitest';
import { versionCommand } from '../../src/commands/version';

describe('CLI: version command', () => {
  test('debería estar definido', () => {
    expect(versionCommand).toBeDefined();
    expect(versionCommand.name()).toBe('version');
  });

  test('debería tener descripción', () => {
    expect(versionCommand.description()).toBeDefined();
  });

  test('no debería tener argumentos', () => {
    expect(versionCommand._args).toBeDefined();
    expect(versionCommand._args.length).toBe(0);
  });

  test('no debería tener opciones', () => {
    expect(versionCommand.options).toBeDefined();
    expect(versionCommand.options.length).toBe(0);
  });

  test('debería tener handler', () => {
    expect(versionCommand.actions).toBeDefined();
    expect(versionCommand.actions.length).toBeGreaterThan(0);
  });
});
