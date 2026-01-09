import { describe, test, expect } from 'vitest';
import presetAdvanced from '../../src/index';

describe('Preset Advanced', () => {
  test('debería exportar una función preset', () => {
    expect(typeof presetAdvanced).toBe('function');
  });

  test('debería crear un preset válido', () => {
    const preset = presetAdvanced();

    expect(preset).toBeDefined();
    expect(preset.name).toBe('@strato-css/preset-advanced');
    expect(preset.rules).toBeDefined();
    expect(Array.isArray(preset.rules)).toBe(true);
    expect(preset.keyframes).toBeDefined();
  });

  test('debería tener options', () => {
    const preset = presetAdvanced();

    expect(preset.options).toBeDefined();
  });

  test('debería tener todas las categorías de reglas', () => {
    const preset = presetAdvanced();

    // Verificar que hay reglas (debería haber cientos de ellas)
    expect(preset.rules.length).toBeGreaterThan(300);

    // Verificar que tiene keyframes
    expect(preset.keyframes).toBeDefined();
    expect(preset.keyframes.spin).toBeDefined();
    expect(preset.keyframes.ping).toBeDefined();
    expect(preset.keyframes.pulse).toBeDefined();
    expect(preset.keyframes.bounce).toBeDefined();
  });

  test('debería tener reglas de animación', () => {
    const preset = presetAdvanced();
    const hasAnimation = preset.rules.some(r =>
      typeof r.matcher === 'string' && r.matcher === 'animate-spin'
    );

    expect(hasAnimation).toBe(true);
  });

  test('debería tener reglas de backdrop filters', () => {
    const preset = presetAdvanced();
    const hasBackdropBlur = preset.rules.some(r =>
      typeof r.matcher === 'string' && r.matcher === 'backdrop-blur'
    );

    expect(hasBackdropBlur).toBe(true);
  });

  test('debería tener reglas de transforms', () => {
    const preset = presetAdvanced();
    const hasScale = preset.rules.some(r =>
      typeof r.matcher === 'string' && r.matcher === 'scale-100'
    );

    expect(hasScale).toBe(true);
  });

  test('debería tener reglas de tables', () => {
    const preset = presetAdvanced();
    const hasTableAuto = preset.rules.some(r =>
      typeof r.matcher === 'string' && r.matcher === 'table-auto'
    );

    expect(hasTableAuto).toBe(true);
  });

  test('debería aceptar opciones personalizadas', () => {
    const customOptions = {
      // Opciones personalizadas si las hubiera
    };

    const preset = presetAdvanced(customOptions);

    expect(preset.options).toEqual(customOptions);
  });

  test('debería tener nombre de preset correcto', () => {
    const preset = presetAdvanced();

    expect(preset.name).toBe('@strato-css/preset-advanced');
    expect(preset.name).toMatch(/^@strato-css\//);
  });
});
