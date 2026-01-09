import { describe, test, expect } from 'vitest';
import { strato, useStrato, createStratoGenerator } from '../../src/index';

describe('Svelte Runtime', () => {
  describe('strato action', () => {
    test('debería exportar strato action', () => {
      expect(strato).toBeDefined();
      expect(typeof strato).toBe('function');
    });

    test('debería aplicar clases a un elemento', () => {
      const el = document.createElement('div');
      const utilities = 'p-4 bg-white rounded';

      const action = strato(el, utilities);

      expect(el.className).toBe(utilities);
      expect(action).toBeDefined();
    });

    test('debería actualizar clases con update', () => {
      const el = document.createElement('div');
      const utilities1 = 'p-4';
      const utilities2 = 'p-4 bg-white';

      const action = strato(el, utilities1);

      expect(el.className).toBe(utilities1);

      if (action?.update) {
        action.update(utilities2);
        expect(el.className).toBe(utilities2);
      }
    });

    test('debería manejar undefined', () => {
      const el = document.createElement('div');
      el.className = 'existing-class';

      strato(el, undefined);

      expect(el.className).toBe('');
    });
  });

  describe('useStrato function', () => {
    test('debería ser una función', () => {
      expect(useStrato).toBeDefined();
      expect(typeof useStrato).toBe('function');
    });

    test('debería aceptar string', () => {
      const result = useStrato('p-4 bg-white rounded');

      expect(result).toBe('p-4 bg-white rounded');
    });

    test('debería aceptar array de strings', () => {
      const result = useStrato(['p-4', 'bg-white', 'rounded']);

      expect(result).toBe('p-4 bg-white rounded');
    });

    test('debería filtrar valores falsy del array', () => {
      const result = useStrato(['p-4', false, 'bg-white', undefined, null, 'rounded']);

      expect(result).toBe('p-4 bg-white rounded');
    });

    test('debería manejar array vacío', () => {
      const result = useStrato([]);

      expect(result).toBe('');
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
