import { describe, test, expect } from 'vitest';
import { baseRules } from '../../src/rules/base';

describe('baseRules', () => {
  test('debería ser un array con reglas', () => {
    expect(Array.isArray(baseRules)).toBe(true);
    expect(baseRules.length).toBeGreaterThan(0);
  });

  test('cada regla debería tener matcher y body', () => {
    baseRules.forEach(rule => {
      expect(rule).toBeDefined();
      expect(rule.matcher).toBeDefined();
      expect(rule.body).toBeDefined();
    });
  });
});

describe('spacingRules', () => {
  const spacingRules = baseRules.filter(r =>
    r.matcher.toString().includes('p-') ||
    r.matcher.toString().includes('m-') ||
    r.matcher.toString().includes('gap')
  );

  test('debería tener regla para padding simple', () => {
    expect(spacingRules.length).toBeGreaterThan(0);
  });

  test('debería incluir dirección de padding', () => {
    // Verificar que hay regla con dirección x, y, t, b, l, r
    const hasDirectionalPadding = spacingRules.some(rule =>
      rule.matcher.toString().includes('x') ||
      rule.matcher.toString().includes('y') ||
      rule.matcher.toString().includes('t') ||
      rule.matcher.toString().includes('b') ||
      rule.matcher.toString().includes('l') ||
      rule.matcher.toString().includes('r')
    );
    expect(hasDirectionalPadding).toBe(true);
  });
});

describe('layoutRules', () => {
  test('debería incluir regla para display flex', () => {
    const flexRule = baseRules.find(r => r.matcher === 'flex');
    expect(flexRule).toBeDefined();
    expect(flexRule?.body).toEqual({ display: 'flex' });
  });

  test('debería incluir regla para display grid', () => {
    const gridRule = baseRules.find(r => r.matcher === 'grid');
    expect(gridRule).toBeDefined();
    expect(gridRule?.body).toEqual({ display: 'grid' });
  });

  test('debería incluir regla para display block', () => {
    const blockRule = baseRules.find(r => r.matcher === 'block');
    expect(blockRule).toBeDefined();
    expect(blockRule?.body).toEqual({ display: 'block' });
  });

  test('debería incluir regla para hidden', () => {
    const hiddenRule = baseRules.find(r => r.matcher === 'hidden');
    expect(hiddenRule).toBeDefined();
    expect(hiddenRule?.body).toEqual({ display: 'none' });
  });

  test('debería incluir reglas para position', () => {
    const staticRule = baseRules.find(r => r.matcher === 'static');
    const relativeRule = baseRules.find(r => r.matcher === 'relative');
    const absoluteRule = baseRules.find(r => r.matcher === 'absolute');
    const fixedRule = baseRules.find(r => r.matcher === 'fixed');

    expect(staticRule).toBeDefined();
    expect(relativeRule).toBeDefined();
    expect(absoluteRule).toBeDefined();
    expect(fixedRule).toBeDefined();
  });
});

describe('colorRules', () => {
  test('debería incluir regla para text color', () => {
    const textColorRule = baseRules.find(r =>
      typeof r.matcher === 'object' &&
      'test' in r.matcher &&
      r.matcher.test('text-primary')
    );

    expect(textColorRule).toBeDefined();
  });

  test('debería incluir regla para background color', () => {
    const bgColorRule = baseRules.find(r =>
      typeof r.matcher === 'object' &&
      'test' in r.matcher &&
      r.matcher.test('bg-primary')
    );

    expect(bgColorRule).toBeDefined();
  });

  test('debería incluir regla para border color', () => {
    const borderColorRule = baseRules.find(r =>
      typeof r.matcher === 'object' &&
      'test' in r.matcher &&
      r.matcher.test('border-primary')
    );

    expect(borderColorRule).toBeDefined();
  });
});

describe('typographyRules', () => {
  test('debería incluir reglas para font sizes', () => {
    const textSizeRule = baseRules.find(r =>
      typeof r.matcher === 'object' &&
      'test' in r.matcher &&
      r.matcher.test('text-xl')
    );

    expect(textSizeRule).toBeDefined();
  });

  test('debería incluir reglas para font weights', () => {
    const fontWeightRule = baseRules.find(r =>
      typeof r.matcher === 'object' &&
      'test' in r.matcher &&
      r.matcher.test('font-bold')
    );

    expect(fontWeightRule).toBeDefined();
  });

  test('debería incluir reglas para text align', () => {
    const textAlignRule = baseRules.find(r => r.matcher === 'text-center');
    expect(textAlignRule).toBeDefined();
    expect(textAlignRule?.body).toEqual({ 'text-align': 'center' });
  });

  test('debería incluir regla para underline', () => {
    const underlineRule = baseRules.find(r => r.matcher === 'underline');
    expect(underlineRule).toBeDefined();
    expect(underlineRule?.body).toEqual({ 'text-decoration': 'underline' });
  });
});

describe('borderRules', () => {
  test('debería incluir regla para border base', () => {
    const borderRule = baseRules.find(r => r.matcher === 'border');
    expect(borderRule).toBeDefined();
    expect(borderRule?.body).toEqual({
      'border-width': '1px',
      'border-style': 'solid'
    });
  });

  test('debería incluir regla para border-0', () => {
    const border0Rule = baseRules.find(r => r.matcher === 'border-0');
    expect(border0Rule).toBeDefined();
    expect(border0Rule?.body).toEqual({ 'border-width': '0' });
  });

  test('debería incluir reglas para border width', () => {
    const border2Rule = baseRules.find(r => r.matcher === 'border-2');
    const border4Rule = baseRules.find(r => r.matcher === 'border-4');

    expect(border2Rule).toBeDefined();
    expect(border4Rule).toBeDefined();
  });

  test('debería incluir reglas para border radius', () => {
    const roundedRule = baseRules.find(r => r.matcher === 'rounded');
    const roundedLgRule = baseRules.find(r => r.matcher === 'rounded-lg');
    const roundedFullRule = baseRules.find(r => r.matcher === 'rounded-full');

    expect(roundedRule).toBeDefined();
    expect(roundedLgRule).toBeDefined();
    expect(roundedFullRule).toBeDefined();
  });
});

describe('flexboxRules', () => {
  test('debería incluir reglas para flex direction', () => {
    const flexRowRule = baseRules.find(r => r.matcher === 'flex-row');
    const flexColRule = baseRules.find(r => r.matcher === 'flex-col');

    expect(flexRowRule).toBeDefined();
    expect(flexColRule).toBeDefined();
  });

  test('debería incluir reglas para justify content', () => {
    const justifyStartRule = baseRules.find(r => r.matcher === 'justify-start');
    const justifyCenterRule = baseRules.find(r => r.matcher === 'justify-center');
    const justifyBetweenRule = baseRules.find(r => r.matcher === 'justify-between');

    expect(justifyStartRule).toBeDefined();
    expect(justifyCenterRule).toBeDefined();
    expect(justifyBetweenRule).toBeDefined();
  });

  test('debería incluir reglas para align items', () => {
    const itemsStartRule = baseRules.find(r => r.matcher === 'items-start');
    const itemsCenterRule = baseRules.find(r => r.matcher === 'items-center');
    const itemsStretchRule = baseRules.find(r => r.matcher === 'items-stretch');

    expect(itemsStartRule).toBeDefined();
    expect(itemsCenterRule).toBeDefined();
    expect(itemsStretchRule).toBeDefined();
  });

  test('debería incluir reglas para flex', () => {
    const flex1Rule = baseRules.find(r => r.matcher === 'flex-1');
    const flexAutoRule = baseRules.find(r => r.matcher === 'flex-auto');

    expect(flex1Rule).toBeDefined();
    expect(flexAutoRule).toBeDefined();
  });
});

describe('gridRules', () => {
  test('debería incluir reglas para grid columns', () => {
    const gridCols2Rule = baseRules.find(r =>
      typeof r.matcher === 'object' &&
      'test' in r.matcher &&
      r.matcher.test('grid-cols-2')
    );

    expect(gridCols2Rule).toBeDefined();
  });

  test('debería incluir reglas para grid rows', () => {
    const gridRows3Rule = baseRules.find(r =>
      typeof r.matcher === 'object' &&
      'test' in r.matcher &&
      r.matcher.test('grid-rows-3')
    );

    expect(gridRows3Rule).toBeDefined();
  });

  test('debería incluir regla para col-span-full', () => {
    const colSpanFullRule = baseRules.find(r => r.matcher === 'col-span-full');
    expect(colSpanFullRule).toBeDefined();
  });

  test('debería incluir regla para col-auto', () => {
    const colAutoRule = baseRules.find(r => r.matcher === 'col-auto');
    expect(colAutoRule).toBeDefined();
  });
});

describe('Rule Types', () => {
  test('debería tener reglas estáticas (string matcher)', () => {
    const staticRules = baseRules.filter(r => typeof r.matcher === 'string');
    expect(staticRules.length).toBeGreaterThan(0);
  });

  test('debería tener reglas dinámicas (regex matcher)', () => {
    const dynamicRules = baseRules.filter(r => typeof r.matcher === 'object');
    expect(dynamicRules.length).toBeGreaterThan(0);
  });

  test('reglas dinámicas deberían tener body como función o objeto', () => {
    const dynamicRules = baseRules.filter(r => typeof r.matcher === 'object');

    dynamicRules.forEach(rule => {
      const isValid =
        typeof rule.body === 'object' ||
        typeof rule.body === 'function';
      expect(isValid).toBe(true);
    });
  });
});
