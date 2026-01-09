import { describe, test, expect } from 'vitest';
import { backdropFilterRules } from '../../src/rules/backdrop';

describe('Backdrop Filter Rules', () => {
  test('debería tener reglas de backdrop blur', () => {
    expect(backdropFilterRules.length).toBeGreaterThan(0);

    const blurNone = backdropFilterRules.find(r => r.matcher === 'backdrop-blur-none');
    const blurSm = backdropFilterRules.find(r => r.matcher === 'backdrop-blur-sm');
    const blurMd = backdropFilterRules.find(r => r.matcher === 'backdrop-blur-md');
    const blurLg = backdropFilterRules.find(r => r.matcher === 'backdrop-blur-lg');

    expect(blurNone).toBeDefined();
    expect(blurSm).toBeDefined();
    expect(blurMd).toBeDefined();
    expect(blurLg).toBeDefined();
  });

  test('debería tener backdrop-blur con valores correctos', () => {
    const blurSm = backdropFilterRules.find(r => r.matcher === 'backdrop-blur-sm');
    const blurMd = backdropFilterRules.find(r => r.matcher === 'backdrop-blur-md');
    const blurLg = backdropFilterRules.find(r => r.matcher === 'backdrop-blur-lg');

    expect(blurSm?.body).toEqual({ 'backdrop-filter': 'blur(4px)' });
    expect(blurMd?.body).toEqual({ 'backdrop-filter': 'blur(12px)' });
    expect(blurLg?.body).toEqual({ 'backdrop-filter': 'blur(16px)' });
  });

  test('debería tener reglas de backdrop brightness', () => {
    const brightness0 = backdropFilterRules.find(r => r.matcher === 'backdrop-brightness-0');
    const brightness100 = backdropFilterRules.find(r => r.matcher === 'backdrop-brightness-100');
    const brightness150 = backdropFilterRules.find(r => r.matcher === 'backdrop-brightness-150');

    expect(brightness0).toBeDefined();
    expect(brightness100).toBeDefined();
    expect(brightness150).toBeDefined();
  });

  test('debería tener reglas de backdrop contrast', () => {
    const contrast0 = backdropFilterRules.find(r => r.matcher === 'backdrop-contrast-0');
    const contrast100 = backdropFilterRules.find(r => r.matcher === 'backdrop-contrast-100');
    const contrast200 = backdropFilterRules.find(r => r.matcher === 'backdrop-contrast-200');

    expect(contrast0).toBeDefined();
    expect(contrast100).toBeDefined();
    expect(contrast200).toBeDefined();
  });

  test('debería tener reglas de backdrop grayscale', () => {
    const grayscale0 = backdropFilterRules.find(r => r.matcher === 'backdrop-grayscale-0');
    const grayscale = backdropFilterRules.find(r => r.matcher === 'backdrop-grayscale');

    expect(grayscale0).toBeDefined();
    expect(grayscale).toBeDefined();
  });

  test('debería tener reglas de backdrop hue-rotate', () => {
    const hue0 = backdropFilterRules.find(r => r.matcher === 'backdrop-hue-rotate-0');
    const hue90 = backdropFilterRules.find(r => r.matcher === 'backdrop-hue-rotate-90');
    const hue180 = backdropFilterRules.find(r => r.matcher === 'backdrop-hue-rotate-180');

    expect(hue0).toBeDefined();
    expect(hue90).toBeDefined();
    expect(hue180).toBeDefined();
  });

  test('debería tener reglas de backdrop invert', () => {
    const invert0 = backdropFilterRules.find(r => r.matcher === 'backdrop-invert-0');
    const invert = backdropFilterRules.find(r => r.matcher === 'backdrop-invert');

    expect(invert0).toBeDefined();
    expect(invert).toBeDefined();
  });

  test('debería tener reglas de backdrop saturate', () => {
    const saturate0 = backdropFilterRules.find(r => r.matcher === 'backdrop-saturate-0');
    const saturate100 = backdropFilterRules.find(r => r.matcher === 'backdrop-saturate-100');
    const saturate200 = backdropFilterRules.find(r => r.matcher === 'backdrop-saturate-200');

    expect(saturate0).toBeDefined();
    expect(saturate100).toBeDefined();
    expect(saturate200).toBeDefined();
  });

  test('debería tener reglas de backdrop sepia', () => {
    const sepia0 = backdropFilterRules.find(r => r.matcher === 'backdrop-sepia-0');
    const sepia = backdropFilterRules.find(r => r.matcher === 'backdrop-sepia');

    expect(sepia0).toBeDefined();
    expect(sepia).toBeDefined();
  });

  test('debería tener backdrop-filter-none', () => {
    const none = backdropFilterRules.find(r => r.matcher === 'backdrop-filter-none');
    expect(none).toBeDefined();
    expect(none?.body).toEqual({ 'backdrop-filter': 'none' });
  });

  test('debería soportar arbitrary values para backdrop-blur', () => {
    const arbitraryRule = backdropFilterRules.find(r =>
      typeof r.matcher === 'object' &&
      'test' in r.matcher &&
      r.matcher.test('backdrop-blur-[10px]')
    );

    expect(arbitraryRule).toBeDefined();
  });
});
