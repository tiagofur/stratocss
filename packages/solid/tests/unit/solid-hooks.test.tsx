import { describe, test, expect } from 'vitest';
import { useStrato, useStratoTheme, strato, createStratoGenerator } from '../../src/index';

describe('Solid Hooks', () => {
  describe('useStrato', () => {
    test('debería ser una función', () => {
      expect(useStrato).toBeDefined();
      expect(typeof useStrato).toBe('function');
    });

    test('debería aceptar string', () => {
      const classes = useStrato('p-4 bg-white rounded');

      expect(classes).toBeDefined();
      expect(typeof classes).toBe('function');
      expect(classes()).toBe('p-4 bg-white rounded');
    });

    test('debería aceptar array de strings', () => {
      const classes = useStrato(['p-4', 'bg-white', 'rounded']);

      expect(classes()).toBe('p-4 bg-white rounded');
    });

    test('debería filtrar valores falsy del array', () => {
      const classes = useStrato(['p-4', false, 'bg-white', undefined, null, 'rounded']);

      expect(classes()).toBe('p-4 bg-white rounded');
    });

    test('debería manejar array vacío', () => {
      const classes = useStrato([]);

      expect(classes()).toBe('');
    });

    test('debería aceptar accessor', () => {
      const accessor = () => 'p-4 bg-white';
      const classes = useStrato(accessor);

      expect(classes()).toBe('p-4 bg-white');
    });

    test('debería aceptar accessor con array', () => {
      const accessor = () => ['p-4', 'bg-white'];
      const classes = useStrato(accessor);

      expect(classes()).toBe('p-4 bg-white');
    });
  });

  describe('useStratoTheme', () => {
    test('debería ser una función', () => {
      expect(useStratoTheme).toBeDefined();
      expect(typeof useStratoTheme).toBe('function');
    });

    test('debería retornar un accessor', () => {
      const theme = useStratoTheme();

      expect(theme).toBeDefined();
      expect(typeof theme).toBe('function');
    });

    test('debería retornar un objeto de theme', () => {
      const theme = useStratoTheme();

      expect(theme()).toBeDefined();
      expect(typeof theme()).toBe('object');
    });
  });

  describe('strato directive', () => {
    test('debería ser una función', () => {
      expect(strato).toBeDefined();
      expect(typeof strato).toBe('function');
    });

    test('debería aplicar clases a un elemento', () => {
      const el = document.createElement('div');
      const utilities = 'p-4 bg-white rounded';

      const result = strato(el, utilities);

      expect(el.className).toBe(utilities);
      expect(result).toBeDefined();
    });

    test('debería manejar accessor', () => {
      const el = document.createElement('div');
      const accessor = () => 'p-4 bg-white';

      const result = strato(el, accessor);

      expect(el.className).toBe('p-4 bg-white');
      expect(result).toBeDefined();
    });
  });

  describe('createStratoGenerator', () => {
    test('debería ser una función', () => {
      expect(createStratoGenerator).toBeDefined();
      expect(typeof createStratoGenerator).toBe('function');
    });

    test('debería crear un generador sin opciones', () => {
      const generator = createStratoGenerator();

      expect(generator).toBeDefined();
      expect(generator.generate).toBeDefined();
    });

    test('debería crear un generador con opciones', () => {
      const generator = createStratoGenerator({
        theme: {
          colors: {
            primary: '#ff0000'
          }
        }
      });

      expect(generator).toBeDefined();
      expect(generator.generate).toBeDefined();
    });
  });
});
