import { describe, test, expect } from 'vitest';
import {
  toPx,
  parseUnit,
  remToPx,
  pxToRem,
  clamp,
  cssVar,
  escapeSelector,
  cn,
  isHexColor,
  hexToRgb,
  getColor
} from '../../src/utils/helpers';

describe('toPx', () => {
  test('debería convertir números a pixels', () => {
    expect(toPx(10)).toBe('10px');
    expect(toPx(0)).toBe('0px');
    expect(toPx(1.5)).toBe('1.5px');
  });

  test('debería mantener strings como están', () => {
    expect(toPx('10px')).toBe('10px');
    expect(toPx('1rem')).toBe('1rem');
    expect(toPx('100%')).toBe('100%');
  });

  test('debería manejar valores negativos', () => {
    expect(toPx(-10)).toBe('-10px');
    expect(toPx('-5px')).toBe('-5px');
  });
});

describe('parseUnit', () => {
  test('debería parsear valores con unidad', () => {
    expect(parseUnit('10px')).toEqual({ value: 10, unit: 'px' });
    expect(parseUnit('1.5rem')).toEqual({ value: 1.5, unit: 'rem' });
    expect(parseUnit('100%')).toEqual({ value: 100, unit: '%' });
  });

  test('debería parsear valores sin unidad como px', () => {
    expect(parseUnit('10')).toEqual({ value: 10, unit: 'px' });
    expect(parseUnit('0')).toEqual({ value: 0, unit: 'px' });
  });

  test('debería manejar decimales', () => {
    expect(parseUnit('1.5px')).toEqual({ value: 1.5, unit: 'px' });
    expect(parseUnit('0.5rem')).toEqual({ value: 0.5, unit: 'rem' });
  });

  test('debería retornar {0, px} para valores inválidos', () => {
    expect(parseUnit('invalid')).toEqual({ value: 0, unit: 'px' });
    expect(parseUnit('')).toEqual({ value: 0, unit: 'px' });
  });
});

describe('remToPx', () => {
  test('debería convertir rem a px (asumiendo 1rem = 16px)', () => {
    expect(remToPx('1rem')).toBe('16px');
    expect(remToPx('1.5rem')).toBe('24px');
    expect(remToPx('0.5rem')).toBe('8px');
  });

  test('debería convertir números rem a px', () => {
    expect(remToPx(1)).toBe('16px');
    expect(remToPx(2)).toBe('32px');
  });
});

describe('pxToRem', () => {
  test('debería convertir px a rem', () => {
    expect(pxToRem('16px')).toBe('1rem');
    expect(pxToRem('32px')).toBe('2rem');
    expect(pxToRem('8px')).toBe('0.5rem');
  });

  test('debería convertir números px a rem', () => {
    expect(pxToRem(16)).toBe('1rem');
    expect(pxToRem(32)).toBe('2rem');
  });
});

describe('clamp', () => {
  test('debería clamped valores dentro del rango', () => {
    expect(clamp(5, 0, 10)).toBe(5);
    expect(clamp(0, 0, 10)).toBe(0);
    expect(clamp(10, 0, 10)).toBe(10);
  });

  test('debería clamped valores por encima del máximo', () => {
    expect(clamp(15, 0, 10)).toBe(10);
    expect(clamp(100, 0, 10)).toBe(10);
  });

  test('debería clamped valores por debajo del mínimo', () => {
    expect(clamp(-5, 0, 10)).toBe(0);
    expect(clamp(-10, 0, 10)).toBe(0);
  });
});

describe('cssVar', () => {
  test('debería generar CSS variable sin fallback', () => {
    expect(cssVar('primary')).toBe('var(--primary)');
    expect(cssVar('my-color')).toBe('var(--my-color)');
  });

  test('debería generar CSS variable con fallback', () => {
    expect(cssVar('primary', '#fff')).toBe('var(--primary, #fff)');
    expect(cssVar('my-color', 'blue')).toBe('var(--my-color, blue)');
  });
});

describe('escapeSelector', () => {
  test('debería escapar caracteres especiales', () => {
    expect(escapeSelector('.my-class')).toBe('.my-class');
    expect(escapeSelector('#my-id')).toBe('#my-id');
    expect(escapeSelector('div:gt(1)')).toContain('\\\\');
  });

  test('debería escapar dos puntos', () => {
    const escaped = escapeSelector('hover:bg-blue');
    expect(escaped).toContain('\\:');
  });
});

describe('cn', () => {
  test('debería combinar nombres de clase', () => {
    expect(cn('a', 'b', 'c')).toBe('a b c');
  });

  test('debería filtrar valores falsy', () => {
    expect(cn('a', false, 'b', null, 'c', undefined)).toBe('a b c');
  });

  test('debería filtrar strings vacías', () => {
    expect(cn('a', '', 'b')).toBe('a b');
  });

  test('debería manejar arrays vacíos', () => {
    expect(cn()).toBe('');
    expect(cn('', null, undefined, false)).toBe('');
  });
});

describe('isHexColor', () => {
  test('debería identificar colores hex válidos de 3 caracteres', () => {
    expect(isHexColor('#fff')).toBe(true);
    expect(isHexColor('#000')).toBe(true);
    expect(isHexColor('#abc')).toBe(true);
  });

  test('debería identificar colores hex válidos de 6 caracteres', () => {
    expect(isHexColor('#ffffff')).toBe(true);
    expect(isHexColor('#000000')).toBe(true);
    expect(isHexColor('#3b82f6')).toBe(true);
  });

  test('debería rechazar colores hex inválidos', () => {
    expect(isHexColor('#ff')).toBe(false);
    expect(isHexColor('#ffff')).toBe(false);
    expect(isHexColor('fff')).toBe(false);
    expect(isHexColor('')).toBe(false);
    expect(isHexColor('blue')).toBe(false);
  });
});

describe('hexToRgb', () => {
  test('debería convertir hex a RGB', () => {
    expect(hexToRgb('#ffffff')).toEqual({ r: 255, g: 255, b: 255 });
    expect(hexToRgb('#000000')).toEqual({ r: 0, g: 0, b: 0 });
    expect(hexToRgb('#3b82f6')).toEqual({ r: 59, g: 130, b: 246 });
  });

  test('debería retornar null para hex inválido', () => {
    expect(hexToRgb('invalid')).toBeNull();
    expect(hexToRgb('#ff')).toBeNull();
    expect(hexToRgb('')).toBeNull();
  });
});

describe('getColor', () => {
  test('debería obtener color del theme por path', () => {
    const theme = {
      colors: {
        primary: {
          500: '#3b82f6'
        }
      }
    };

    expect(getColor('primary-500', theme)).toBe('#3b82f6');
  });

  test('debería manejar colores anidados', () => {
    const theme = {
      colors: {
        slate: {
          500: '#64748b'
        }
      }
    };

    expect(getColor('slate-500', theme)).toBe('#64748b');
  });

  test('debería retornar undefined para path inválido', () => {
    const theme = {
      colors: {
        primary: '#3b82f6'
      }
    };

    expect(getColor('invalid-color', theme)).toBeUndefined();
    expect(getColor('nonexistent-500', theme)).toBeUndefined();
  });

  test('debería manejar theme sin colors', () => {
    expect(getColor('primary', {})).toBeUndefined();
    expect(getColor('primary', null)).toBeUndefined();
  });
});
