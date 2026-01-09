import { describe, test, expect } from 'vitest';
import { initCommand } from '../../src/commands/init';

describe('CLI: init command', () => {
  test('debería estar definido', () => {
    expect(initCommand).toBeDefined();
    expect(initCommand.name()).toBe('init');
  });

  test('debería tener descripción', () => {
    expect(initCommand.description()).toBeDefined();
  });

  test('debería tener opción -t, --template', () => {
    const templateOption = initCommand.options.find(o => o.long === 'template');
    expect(templateOption).toBeDefined();
    expect(templateOption?.flags).toBe('-t, --template');
  });

  test('debería tener opción --yes', () => {
    const yesOption = initCommand.options.find(o => o.long === 'yes');
    expect(yesOption).toBeDefined();
    expect(yesOption?.flags).toBe('--yes');
  });

  test('debería tener template por defecto', () => {
    const templateOption = initCommand.options.find(o => o.long === 'template');
    expect(templateOption?.defaultValue).toBe('default');
  });

  test('debería tener handler', () => {
    expect(initCommand.actions).toBeDefined();
    expect(initCommand.actions.length).toBeGreaterThan(0);
  });
});
