import { describe, test, expect } from 'vitest';
import {
  isLength,
  isNumber,
  isPercentage,
  isInteger,
  hasArbitraryValue,
  extractArbitraryValue,
  isValidBreakpoint,
  isValidColor,
  isValidSpacing
} from '../../src/utils/validators';

describe('isLength', () => {
  test('debería validar longitudes CSS válidas', () => {
    expect(isLength('10px')).toBe(true);
    expect(isLength('1.5rem')).toBe(true);
    expect(isLength('100%')).toBe(true);
    expect(isLength('0.5em')).toBe(true);
    expect(isLength('2in')).toBe(true);
    expect(isLength('1cm')).toBe(true);
    expect(isLength('5mm')).toBe(true);
    expect(isLength('10pt')).toBe(true);
    expect(isLength('1pc')).toBe(true);
  });

  test('debería validar longitudes con unidades negativas', () => {
    expect(isLength('-10px')).toBe(true);
    expect(isLength('-1.5rem')).toBe(true);
  });

  test('debería rechazar longitudes inválidas', () => {
    expect(isLength('invalid')).toBe(false);
    expect(isLength('10')).toBe(false);
    expect(isLength('')).toBe(false);
  });
});

describe('isNumber', () => {
  test('debería validar números válidos', () => {
    expect(isNumber('10')).toBe(true);
    expect(isNumber('0')).toBe(true);
    expect(isNumber('-5')).toBe(true);
    expect(isNumber('3.14')).toBe(true);
    expect(isNumber('-2.5')).toBe(true);
  });

  test('debería rechazar no-números', () => {
    expect(isNumber('10px')).toBe(false);
    expect(isNumber('abc')).toBe(false);
    expect(isNumber('')).toBe(false);
  });
});

describe('isPercentage', () => {
  test('debería validar porcentajes válidos', () => {
    expect(isPercentage('100%')).toBe(true);
    expect(isPercentage('0%')).toBe(true);
    expect(isPercentage('50%')).toBe(true);
    expect(isPercentage('12.5%')).toBe(true);
  });

  test('debería validar porcentajes negativos', () => {
    expect(isPercentage('-10%')).toBe(true);
    expect(isPercentage('-50%')).toBe(true);
  });

  test('debería rechazar no-porcentajes', () => {
    expect(isPercentage('100')).toBe(false);
    expect(isPercentage('px')).toBe(false);
    expect(isPercentage('')).toBe(false);
  });
});

describe('isInteger', () => {
  test('debería validar enteros válidos', () => {
    expect(isInteger('10')).toBe(true);
    expect(isInteger('0')).toBe(true);
    expect(isInteger('-5')).toBe(true);
  });

  test('debería rechazar decimales', () => {
    expect(isInteger('10.5')).toBe(false);
    expect(isInteger('3.14')).toBe(false);
  });

  test('debería rechazar no-enteros', () => {
    expect(isInteger('10px')).toBe(false);
    expect(isInteger('abc')).toBe(false);
  });
});

describe('hasArbitraryValue', () => {
  test('debería detectar valores arbitrarios en brackets', () => {
    expect(hasArbitraryValue('text-[14px]')).toBe(true);
    expect(hasArbitraryValue('p-[10px]')).toBe(true);
    expect(hasArbitraryValue('w-[50%]')).toBe(true);
  });

  test('debería rechazar clases sin brackets', () => {
    expect(hasArbitraryValue('text-sm')).toBe(false);
    expect(hasArbitraryValue('p-4')).toBe(false);
    expect(hasArbitraryValue('w-full')).toBe(false);
  });
});

describe('extractArbitraryValue', () => {
  test('debería extraer valor arbitrario de brackets', () => {
    expect(extractArbitraryValue('text-[14px]')).toBe('14px');
    expect(extractArbitraryValue('p-[10px]')).toBe('10px');
    expect(extractArbitraryValue('w-[50%]')).toBe('50%');
  });

  test('debería extraer valores con comillas', () => {
    expect(extractArbitraryValue('content-["hello"]')).toBe('"hello"');
  });

  test('debería retornar null si no hay brackets', () => {
    expect(extractArbitraryValue('text-sm')).toBeNull();
    expect(extractArbitraryValue('p-4')).toBeNull();
  });
});

describe('isValidBreakpoint', () => {
  test('debería validar breakpoints válidos', () => {
    const breakpoints = { sm: '640px', md: '768px', lg: '1024px' };

    expect(isValidBreakpoint('sm', breakpoints)).toBe(true);
    expect(isValidBreakpoint('md', breakpoints)).toBe(true);
    expect(isValidBreakpoint('lg', breakpoints)).toBe(true);
  });

  test('debería rechazar breakpoints inválidos', () => {
    const breakpoints = { sm: '640px', md: '768px' };

    expect(isValidBreakpoint('xl', breakpoints)).toBe(false);
    expect(isValidBreakpoint('invalid', breakpoints)).toBe(false);
  });
});

describe('isValidColor', () => {
  test('debería validar colores válidos', () => {
    const colors = {
      primary: '#3b82f6',
      secondary: '#6366f1',
      slate: { 500: '#64748b' }
    };

    expect(isValidColor('primary', colors)).toBe(true);
    expect(isValidColor('secondary', colors)).toBe(true);
    expect(isValidColor('slate', colors)).toBe(true);
  });

  test('debería rechazar colores inválidos', () => {
    const colors = {
      primary: '#3b82f6'
    };

    expect(isValidColor('invalid', colors)).toBe(false);
    expect(isValidColor('nonexistent', colors)).toBe(false);
  });
});

describe('isValidSpacing', () => {
  test('debería validar valores de spacing válidos', () => {
    const spacing = {
      '1': '0.25rem',
      '2': '0.5rem',
      '4': '1rem'
    };

    expect(isValidSpacing('1', spacing)).toBe(true);
    expect(isValidSpacing('2', spacing)).toBe(true);
    expect(isValidSpacing('4', spacing)).toBe(true);
  });

  test('debería validar longitudes CSS como spacing válido', () => {
    expect(isValidSpacing('10px', {})).toBe(true);
    expect(isValidSpacing('1rem', {})).toBe(true);
  });

  test('debería rechazar spacing inválido', () => {
    const spacing = { '1': '0.25rem' };

    expect(isValidSpacing('99', spacing)).toBe(false);
    expect(isValidSpacing('invalid', spacing)).toBe(false);
  });
});
