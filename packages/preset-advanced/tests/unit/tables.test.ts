import { describe, test, expect } from 'vitest';
import { tableRules } from '../../src/rules/tables';

describe('Table Rules', () => {
  test('debería tener reglas de table layout', () => {
    expect(tableRules.length).toBeGreaterThan(0);

    const tableAuto = tableRules.find(r => r.matcher === 'table-auto');
    const tableFixed = tableRules.find(r => r.matcher === 'table-fixed');

    expect(tableAuto).toBeDefined();
    expect(tableFixed).toBeDefined();

    expect(tableAuto?.body).toEqual({ 'table-layout': 'auto' });
    expect(tableFixed?.body).toEqual({ 'table-layout': 'fixed' });
  });

  test('debería tener reglas de border collapse', () => {
    const borderCollapse = tableRules.find(r => r.matcher === 'border-collapse');
    const borderSeparate = tableRules.find(r => r.matcher === 'border-separate');

    expect(borderCollapse).toBeDefined();
    expect(borderSeparate).toBeDefined();

    expect(borderCollapse?.body).toEqual({ 'border-collapse': 'collapse' });
    expect(borderSeparate?.body).toEqual({ 'border-collapse': 'separate' });
  });

  test('debería tener reglas de caption side', () => {
    const captionTop = tableRules.find(r => r.matcher === 'caption-top');
    const captionBottom = tableRules.find(r => r.matcher === 'caption-bottom');

    expect(captionTop).toBeDefined();
    expect(captionBottom).toBeDefined();

    expect(captionTop?.body).toEqual({ 'caption-side': 'top' });
    expect(captionBottom?.body).toEqual({ 'caption-side': 'bottom' });
  });

  test('debería tener display utilities para table', () => {
    const table = tableRules.find(r => r.matcher === 'table');
    const tableCaption = tableRules.find(r => r.matcher === 'table-caption');
    const tableCell = tableRules.find(r => r.matcher === 'table-cell');
    const tableColumn = tableRules.find(r => r.matcher === 'table-column');
    const tableColumnGroup = tableRules.find(r => r.matcher === 'table-column-group');
    const tableFooterGroup = tableRules.find(r => r.matcher === 'table-footer-group');
    const tableHeaderGroup = tableRules.find(r => r.matcher === 'table-header-group');
    const tableRow = tableRules.find(r => r.matcher === 'table-row');
    const tableRowGroup = tableRules.find(r => r.matcher === 'table-row-group');

    expect(table).toBeDefined();
    expect(tableCaption).toBeDefined();
    expect(tableCell).toBeDefined();
    expect(tableColumn).toBeDefined();
    expect(tableColumnGroup).toBeDefined();
    expect(tableFooterGroup).toBeDefined();
    expect(tableHeaderGroup).toBeDefined();
    expect(tableRow).toBeDefined();
    expect(tableRowGroup).toBeDefined();

    expect(table?.body).toEqual({ display: 'table' });
    expect(tableCell?.body).toEqual({ display: 'table-cell' });
    expect(tableRow?.body).toEqual({ display: 'table-row' });
  });

  test('debería tener reglas de border spacing', () => {
    const spacing0 = tableRules.find(r => r.matcher === 'border-spacing-0');
    const spacing1 = tableRules.find(r => r.matcher === 'border-spacing-1');
    const spacing4 = tableRules.find(r => r.matcher === 'border-spacing-4');
    const spacing8 = tableRules.find(r => r.matcher === 'border-spacing-8');

    expect(spacing0).toBeDefined();
    expect(spacing1).toBeDefined();
    expect(spacing4).toBeDefined();
    expect(spacing8).toBeDefined();

    expect(spacing0?.body).toEqual({ 'border-spacing': '0px' });
    expect(spacing1?.body).toEqual({ 'border-spacing': '0.25rem' });
    expect(spacing4?.body).toEqual({ 'border-spacing': '1rem' });
    expect(spacing8?.body).toEqual({ 'border-spacing': '2rem' });
  });

  test('debería tener valores de border spacing completos', () => {
    const spacings = tableRules.filter(r =>
      typeof r.matcher === 'string' &&
      r.matcher.startsWith('border-spacing-') &&
      r.matcher !== 'border-spacing-0' &&
      r.matcher !== 'border-spacing-px'
    );

    // Debería tener al menos las variantes comunes
    const hasBasicSpacings = spacings.some(r => r.matcher === 'border-spacing-2') &&
                              spacings.some(r => r.matcher === 'border-spacing-12');

    expect(hasBasicSpacings).toBe(true);
  });

  test('debería tener reglas de empty cells', () => {
    const emptyCellsVisible = tableRules.find(r => r.matcher === 'empty-cells-visible');
    const emptyCellsHidden = tableRules.find(r => r.matcher === 'empty-cells-hidden');

    expect(emptyCellsVisible).toBeDefined();
    expect(emptyCellsHidden).toBeDefined();

    expect(emptyCellsVisible?.body).toEqual({ 'empty-cells': 'show' });
    expect(emptyCellsHidden?.body).toEqual({ 'empty-cells': 'hide' });
  });

  test('debería soportar arbitrary values para border-spacing', () => {
    const arbitraryRule = tableRules.find(r =>
      typeof r.matcher === 'object' &&
      'test' in r.matcher &&
      r.matcher.test('border-spacing-[15px]')
    );

    expect(arbitraryRule).toBeDefined();
  });
});
