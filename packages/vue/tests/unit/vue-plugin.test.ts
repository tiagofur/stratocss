import { describe, test, expect, beforeEach } from 'vitest';
import { StratoPlugin, useStrato, useStratoTheme, vStrato } from '../../src/index';

describe('Vue Plugin', () => {
  test('debería exportar StratoPlugin', () => {
    expect(StratoPlugin).toBeDefined();
    expect(StratoPlugin.install).toBeDefined();
    expect(typeof StratoPlugin.install).toBe('function');
  });

  test('debería exportar vStrato directive', () => {
    expect(vStrato).toBeDefined();
    expect(vStrato.mounted).toBeDefined();
    expect(vStrato.updated).toBeDefined();
  });

  test('debería exportar useStrato composable', () => {
    expect(useStrato).toBeDefined();
    expect(typeof useStrato).toBe('function');
  });

  test('debería exportar useStratoTheme composable', () => {
    expect(useStratoTheme).toBeDefined();
    expect(typeof useStratoTheme).toBe('function');
  });

  test('StratoPlugin debería tener método install', () => {
    expect(StratoPlugin.install).toBeDefined();
    expect(typeof StratoPlugin.install).toBe('function');
  });

  test('StratoPlugin debería aceptar opciones vacías', () => {
    const mockApp = {
      directive: vi.fn(),
      provide: vi.fn()
    } as any;

    StratoPlugin.install(mockApp);

    expect(mockApp.directive).toHaveBeenCalledWith('strato', vStrato);
    expect(mockApp.provide).toHaveBeenCalled();
  });

  test('StratoPlugin debería aceptar opciones de configuración', () => {
    const mockApp = {
      directive: vi.fn(),
      provide: vi.fn()
    } as any;

    const options = {
      theme: {
        colors: {
          primary: '#ff0000'
        }
      }
    };

    StratoPlugin.install(mockApp, options);

    expect(mockApp.directive).toHaveBeenCalledWith('strato', vStrato);
    expect(mockApp.provide).toHaveBeenCalled();
  });
});

describe('v-strato directive', () => {
  test('debería tener mounted hook', () => {
    expect(vStrato.mounted).toBeDefined();
    expect(typeof vStrato.mounted).toBe('function');
  });

  test('debería tener updated hook', () => {
    expect(vStrato.updated).toBeDefined();
    expect(typeof vStrato.updated).toBe('function');
  });

  test('debería aplicar clases desde string', () => {
    const el = document.createElement('div');
    const binding = { value: 'p-4 bg-white rounded' };

    vStrato.mounted(el, binding as any);

    expect(el.className).toBe('p-4 bg-white rounded');
  });

  test('debería aplicar clases desde array', () => {
    const el = document.createElement('div');
    const binding = { value: ['p-4', 'bg-white', 'rounded'] };

    vStrato.mounted(el, binding as any);

    expect(el.className).toBe('p-4 bg-white rounded');
  });

  test('debería filtrar valores falsy del array', () => {
    const el = document.createElement('div');
    const binding = { value: ['p-4', false, 'bg-white', undefined, null, 'rounded'] };

    vStrato.mounted(el, binding as any);

    expect(el.className).toBe('p-4 bg-white rounded');
  });

  test('debería limpiar clases con valor undefined', () => {
    const el = document.createElement('div');
    el.className = 'existing-class';

    const binding = { value: undefined };

    vStrato.mounted(el, binding as any);

    expect(el.className).toBe('');
  });

  test('debería actualizar clases en updated hook', () => {
    const el = document.createElement('div');
    const binding1 = { value: 'p-4' };
    const binding2 = { value: 'p-4 bg-white' };

    vStrato.mounted(el, binding1 as any);
    expect(el.className).toBe('p-4');

    vStrato.updated(el, binding2 as any);
    expect(el.className).toBe('p-4 bg-white');
  });
});

describe('useStrato composable', () => {
  test('debería ser una función', () => {
    expect(useStrato).toBeDefined();
    expect(typeof useStrato).toBe('function');
  });

  test('debería aceptar string', () => {
    const result = useStrato('p-4 bg-white');

    expect(result.value).toBe('p-4 bg-white');
  });

  test('debería aceptar array de strings', () => {
    const result = useStrato(['p-4', 'bg-white', 'rounded']);

    expect(result.value).toBe('p-4 bg-white rounded');
  });

  test('debería filtrar valores falsy del array', () => {
    const result = useStrato(['p-4', false, 'bg-white', undefined, null, 'rounded']);

    expect(result.value).toBe('p-4 bg-white rounded');
  });

  test('debería manejar array vacío', () => {
    const result = useStrato([]);

    expect(result.value).toBe('');
  });
});

describe('useStratoTheme composable', () => {
  test('debería ser una función', () => {
    expect(useStratoTheme).toBeDefined();
    expect(typeof useStratoTheme).toBe('function');
  });

  test('debería retornar un ref con theme', () => {
    const theme = useStratoTheme();

    expect(theme.value).toBeDefined();
    expect(typeof theme.value).toBe('object');
  });
});
