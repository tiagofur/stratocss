import { describe, test, expect } from 'vitest';
import { inspectCommand } from '../../src/commands/inspect';

describe('CLI: inspect command', () => {
  test('debería estar definido', () => {
    expect(inspectCommand).toBeDefined();
    expect(inspectCommand.name()).toBe('inspect');
  });

  test('debería tener descripción', () => {
    expect(inspectCommand.description()).toBeDefined();
  });

  test('debería tener argumento <classes>', () => {
    expect(inspectCommand._args).toBeDefined();
    expect(inspectCommand._args.length).toBe(1);
  });

  test('debería tener argumento name', () => {
    const arg = inspectCommand._args[0];
    expect(arg.name).toBe('classes');
  });

  test('debería tener argumento description', () => {
    const arg = inspectCommand._args[0];
    expect(arg.description).toBeDefined();
  });

  test('debería tener handler', () => {
    expect(inspectCommand.actions).toBeDefined();
    expect(inspectCommand.actions.length).toBeGreaterThan(0);
  });
});
