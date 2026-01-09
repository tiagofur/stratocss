import { describe, test, expect } from 'vitest';
import { defaultTheme } from '../../src/themes';

describe('defaultTheme', () => {
  test('debería tener definición de colores', () => {
    expect(defaultTheme.colors).toBeDefined();
    expect(typeof defaultTheme.colors).toBe('object');
  });

  test('debería incluir colores base', () => {
    expect(defaultTheme.colors.transparent).toBe('transparent');
    expect(defaultTheme.colors.current).toBe('currentColor');
    expect(defaultTheme.colors.white).toBe('#ffffff');
    expect(defaultTheme.colors.black).toBe('#000000');
  });

  test('debería incluir paleta de colores slate', () => {
    expect(defaultTheme.colors.slate).toBeDefined();
    expect(defaultTheme.colors.slate[50]).toBe('#f8fafc');
    expect(defaultTheme.colors.slate[500]).toBe('#64748b');
    expect(defaultTheme.colors.slate[900]).toBe('#0f172a');
  });

  test('debería incluir paleta de colores gray', () => {
    expect(defaultTheme.colors.gray).toBeDefined();
    expect(defaultTheme.colors.gray[100]).toBe('#f3f4f6');
    expect(defaultTheme.colors.gray[500]).toBe('#6b7280');
  });

  test('debería incluir paleta de colores blue', () => {
    expect(defaultTheme.colors.blue).toBeDefined();
    expect(defaultTheme.colors.blue[500]).toBe('#3b82f6');
    expect(defaultTheme.colors.blue[600]).toBe('#2563eb');
  });

  test('debería incluir colores semánticos', () => {
    expect(defaultTheme.colors.primary).toBeDefined();
    expect(defaultTheme.colors.success).toBeDefined();
    expect(defaultTheme.colors.warning).toBeDefined();
    expect(defaultTheme.colors.danger).toBeDefined();
  });

  test('debería tener primary color con todas las variantes', () => {
    expect(defaultTheme.colors.primary[50]).toBeDefined();
    expect(defaultTheme.colors.primary[500]).toBeDefined();
    expect(defaultTheme.colors.primary[900]).toBeDefined();
  });

  test('debería tener definición de spacing', () => {
    expect(defaultTheme.spacing).toBeDefined();
    expect(typeof defaultTheme.spacing).toBe('object');
  });

  test('debería incluir valores de spacing básicos', () => {
    expect(defaultTheme.spacing['0']).toBe('0');
    expect(defaultTheme.spacing['px']).toBe('1px');
    expect(defaultTheme.spacing['4']).toBe('1rem');
    expect(defaultTheme.spacing['8']).toBe('2rem');
  });

  test('debería tener spacing hasta 64', () => {
    expect(defaultTheme.spacing['64']).toBeDefined();
    expect(defaultTheme.spacing['64']).toBe('16rem');
  });

  test('debería tener definición de breakpoints', () => {
    expect(defaultTheme.breakpoints).toBeDefined();
    expect(typeof defaultTheme.breakpoints).toBe('object');
  });

  test('debería incluir breakpoints responsive', () => {
    expect(defaultTheme.breakpoints.sm).toBe('640px');
    expect(defaultTheme.breakpoints.md).toBe('768px');
    expect(defaultTheme.breakpoints.lg).toBe('1024px');
    expect(defaultTheme.breakpoints.xl).toBe('1280px');
    expect(defaultTheme.breakpoints['2xl']).toBe('1536px');
  });

  test('debería tener definición de font sizes', () => {
    expect(defaultTheme.fontSize).toBeDefined();
    expect(typeof defaultTheme.fontSize).toBe('object');
  });

  test('debería incluir font sizes base', () => {
    expect(defaultTheme.fontSize.xs).toBeDefined();
    expect(defaultTheme.fontSize.sm).toBeDefined();
    expect(defaultTheme.fontSize.base).toBeDefined();
    expect(defaultTheme.fontSize.lg).toBeDefined();
    expect(defaultTheme.fontSize.xl).toBeDefined();
  });

  test('debería tener font sizes hasta 9xl', () => {
    expect(defaultTheme.fontSize['9xl']).toBeDefined();
  });

  test('debería tener definición de border radius', () => {
    expect(defaultTheme.borderRadius).toBeDefined();
    expect(typeof defaultTheme.borderRadius).toBe('object');
  });

  test('debería incluir border radius comunes', () => {
    expect(defaultTheme.borderRadius.none).toBe('0');
    expect(defaultTheme.borderRadius.sm).toBe('0.125rem');
    expect(defaultTheme.borderRadius.DEFAULT).toBe('0.25rem');
    expect(defaultTheme.borderRadius.lg).toBe('0.5rem');
    expect(defaultTheme.borderRadius.full).toBe('9999px');
  });

  test('debería tener definición de font weights', () => {
    expect(defaultTheme.fontWeight).toBeDefined();
    expect(defaultTheme.fontWeight.thin).toBe('100');
    expect(defaultTheme.fontWeight.normal).toBe('400');
    expect(defaultTheme.fontWeight.bold).toBe('700');
    expect(defaultTheme.fontWeight.black).toBe('900');
  });

  test('debería tener definición de line heights', () => {
    expect(defaultTheme.lineHeight).toBeDefined();
    expect(defaultTheme.lineHeight.none).toBe('1');
    expect(defaultTheme.lineHeight.tight).toBe('1.25');
    expect(defaultTheme.lineHeight.normal).toBe('1.5');
    expect(defaultTheme.lineHeight.loose).toBe('2');
  });

  test('debería tener definición de letter spacing', () => {
    expect(defaultTheme.letterSpacing).toBeDefined();
    expect(defaultTheme.letterSpacing.tighter).toBe('-0.05em');
    expect(defaultTheme.letterSpacing.normal).toBe('0');
    expect(defaultTheme.letterSpacing.wider).toBe('0.05em');
  });

  test('debería tener definición de box shadows', () => {
    expect(defaultTheme.boxShadow).toBeDefined();
    expect(defaultTheme.boxShadow.sm).toBeDefined();
    expect(defaultTheme.boxShadow.DEFAULT).toBeDefined();
    expect(defaultTheme.boxShadow.lg).toBeDefined();
    expect(defaultTheme.boxShadow.none).toBe('none');
  });

  test('debería tener definición de z-index', () => {
    expect(defaultTheme.zIndex).toBeDefined();
    expect(defaultTheme.zIndex.auto).toBe('auto');
    expect(defaultTheme.zIndex['0']).toBe('0');
    expect(defaultTheme.zIndex['50']).toBe('50');
  });

  test('debería tener definición de transition duration', () => {
    expect(defaultTheme.transitionDuration).toBeDefined();
    expect(defaultTheme.transitionDuration['75']).toBeDefined();
    expect(defaultTheme.transitionDuration.DEFAULT).toBe('150ms');
    expect(defaultTheme.transitionDuration['1000']).toBe('1000ms');
  });

  test('debería tener definición de transition timing function', () => {
    expect(defaultTheme.transitionTimingFunction).toBeDefined();
    expect(defaultTheme.transitionTimingFunction.linear).toBe('linear');
    expect(defaultTheme.transitionTimingFunction.ease).toBe('ease');
    expect(defaultTheme.transitionTimingFunction.DEFAULT).toContain('cubic-bezier');
  });

  test('debería tener definición de animation duration', () => {
    expect(defaultTheme.animationDuration).toBeDefined();
    expect(defaultTheme.animationDuration.DEFAULT).toBe('150ms');
    expect(defaultTheme.animationDuration['1000']).toBe('1000ms');
  });

  test('debería tener todos los tokens requeridos para el framework', () => {
    // Verificar que todas las categorías principales existan
    expect(defaultTheme.colors).toBeDefined();
    expect(defaultTheme.spacing).toBeDefined();
    expect(defaultTheme.breakpoints).toBeDefined();
    expect(defaultTheme.fontSize).toBeDefined();
    expect(defaultTheme.borderRadius).toBeDefined();
    expect(defaultTheme.fontWeight).toBeDefined();
    expect(defaultTheme.lineHeight).toBeDefined();
    expect(defaultTheme.letterSpacing).toBeDefined();
    expect(defaultTheme.boxShadow).toBeDefined();
    expect(defaultTheme.zIndex).toBeDefined();
    expect(defaultTheme.transitionDuration).toBeDefined();
    expect(defaultTheme.transitionTimingFunction).toBeDefined();
    expect(defaultTheme.animationDuration).toBeDefined();
  });
});

describe('Theme Color Palettes', () => {
  test('slate palette debería tener 50-950', () => {
    const slate = defaultTheme.colors.slate;
    expect(slate[50]).toBeDefined();
    expect(slate[100]).toBeDefined();
    expect(slate[200]).toBeDefined();
    expect(slate[300]).toBeDefined();
    expect(slate[400]).toBeDefined();
    expect(slate[500]).toBeDefined();
    expect(slate[600]).toBeDefined();
    expect(slate[700]).toBeDefined();
    expect(slate[800]).toBeDefined();
    expect(slate[900]).toBeDefined();
    expect(slate[950]).toBeDefined();
  });

  test('primary palette debería extender de 50 a 900', () => {
    const primary = defaultTheme.colors.primary;
    expect(primary[50]).toBeDefined();
    expect(primary[500]).toBeDefined();
    expect(primary[900]).toBeDefined();
  });

  test('success palette debería tener colores de 50 a 900', () => {
    const success = defaultTheme.colors.success;
    expect(success[50]).toBeDefined();
    expect(success[500]).toBe('#22c55e');
    expect(success[900]).toBeDefined();
  });

  test('warning palette debería tener colores de 50 a 900', () => {
    const warning = defaultTheme.colors.warning;
    expect(warning[50]).toBeDefined();
    expect(warning[500]).toBe('#f59e0b');
    expect(warning[900]).toBeDefined();
  });

  test('danger palette debería tener colores de 50 a 900', () => {
    const danger = defaultTheme.colors.danger;
    expect(danger[50]).toBeDefined();
    expect(danger[500]).toBe('#ef4444');
    expect(danger[900]).toBeDefined();
  });
});

describe('Theme Spacing Scale', () => {
  test('debería tener spacing consistente en escala de powers of 2', () => {
    expect(defaultTheme.spacing['1']).toBe('0.25rem'); // 4px
    expect(defaultTheme.spacing['2']).toBe('0.5rem'); // 8px
    expect(defaultTheme.spacing['4']).toBe('1rem'); // 16px
    expect(defaultTheme.spacing['8']).toBe('2rem'); // 32px
    expect(defaultTheme.spacing['16']).toBe('4rem'); // 64px
    expect(defaultTheme.spacing['32']).toBe('8rem'); // 128px
    expect(defaultTheme.spacing['64']).toBe('16rem'); // 256px
  });
});

describe('Theme Breakpoints', () => {
  test('los breakpoints deberían ser ascendentes', () => {
    const bp = defaultTheme.breakpoints;
    const values = Object.values(bp);

    for (let i = 1; i < values.length; i++) {
      const prev = parseInt(values[i - 1]);
      const curr = parseInt(values[i]);
      expect(curr).toBeGreaterThan(prev);
    }
  });
});
