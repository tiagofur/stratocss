import { describe, test, expect } from 'vitest';
import { transformRules } from '../../src/rules/transforms';

describe('Transform Rules', () => {
  test('debería tener reglas de scale', () => {
    expect(transformRules.length).toBeGreaterThan(0);

    const scale0 = transformRules.find(r => r.matcher === 'scale-0');
    const scale50 = transformRules.find(r => r.matcher === 'scale-50');
    const scale100 = transformRules.find(r => r.matcher === 'scale-100');
    const scale150 = transformRules.find(r => r.matcher === 'scale-150');

    expect(scale0).toBeDefined();
    expect(scale50).toBeDefined();
    expect(scale100).toBeDefined();
    expect(scale150).toBeDefined();
  });

  test('debería tener valores correctos para scale', () => {
    const scale50 = transformRules.find(r => r.matcher === 'scale-50');
    const scale100 = transformRules.find(r => r.matcher === 'scale-100');
    const scale150 = transformRules.find(r => r.matcher === 'scale-150');

    expect(scale50?.body).toEqual({ transform: 'scale(0.5)' });
    expect(scale100?.body).toEqual({ transform: 'scale(1)' });
    expect(scale150?.body).toEqual({ transform: 'scale(1.5)' });
  });

  test('debería tener reglas de scale-x', () => {
    const scaleX0 = transformRules.find(r => r.matcher === 'scale-x-0');
    const scaleX50 = transformRules.find(r => r.matcher === 'scale-x-50');
    const scaleX100 = transformRules.find(r => r.matcher === 'scale-x-100');
    const scaleX150 = transformRules.find(r => r.matcher === 'scale-x-150');

    expect(scaleX0).toBeDefined();
    expect(scaleX50).toBeDefined();
    expect(scaleX100).toBeDefined();
    expect(scaleX150).toBeDefined();
  });

  test('debería tener reglas de scale-y', () => {
    const scaleY0 = transformRules.find(r => r.matcher === 'scale-y-0');
    const scaleY50 = transformRules.find(r => r.matcher === 'scale-y-50');
    const scaleY100 = transformRules.find(r => r.matcher === 'scale-y-100');
    const scaleY150 = transformRules.find(r => r.matcher === 'scale-y-150');

    expect(scaleY0).toBeDefined();
    expect(scaleY50).toBeDefined();
    expect(scaleY100).toBeDefined();
    expect(scaleY150).toBeDefined();
  });

  test('debería tener reglas de rotate', () => {
    const rotate0 = transformRules.find(r => r.matcher === 'rotate-0');
    const rotate45 = transformRules.find(r => r.matcher === 'rotate-45');
    const rotate90 = transformRules.find(r => r.matcher === 'rotate-90');
    const rotate180 = transformRules.find(r => r.matcher === 'rotate-180');

    expect(rotate0).toBeDefined();
    expect(rotate45).toBeDefined();
    expect(rotate90).toBeDefined();
    expect(rotate180).toBeDefined();
  });

  test('debería tener valores correctos para rotate', () => {
    const rotate45 = transformRules.find(r => r.matcher === 'rotate-45');
    const rotate90 = transformRules.find(r => r.matcher === 'rotate-90');
    const rotate180 = transformRules.find(r => r.matcher === 'rotate-180');

    expect(rotate45?.body).toEqual({ transform: 'rotate(45deg)' });
    expect(rotate90?.body).toEqual({ transform: 'rotate(90deg)' });
    expect(rotate180?.body).toEqual({ transform: 'rotate(180deg)' });
  });

  test('debería tener rotaciones negativas', () => {
    const negRotate45 = transformRules.find(r => r.matcher === '-rotate-45');
    const negRotate90 = transformRules.find(r => r.matcher === '-rotate-90');
    const negRotate180 = transformRules.find(r => r.matcher === '-rotate-180');

    expect(negRotate45).toBeDefined();
    expect(negRotate90).toBeDefined();
    expect(negRotate180).toBeDefined();

    expect(negRotate45?.body).toEqual({ transform: 'rotate(-45deg)' });
    expect(negRotate90?.body).toEqual({ transform: 'rotate(-90deg)' });
    expect(negRotate180?.body).toEqual({ transform: 'rotate(-180deg)' });
  });

  test('debería tener reglas de translate-x', () => {
    const translateX0 = transformRules.find(r => r.matcher === 'translate-x-0');
    const translateX4 = transformRules.find(r => r.matcher === 'translate-x-4');
    const translateXFull = transformRules.find(r => r.matcher === 'translate-x-full');

    expect(translateX0).toBeDefined();
    expect(translateX4).toBeDefined();
    expect(translateXFull).toBeDefined();
  });

  test('debería tener traducciones negativas en X', () => {
    const negTranslateX1 = transformRules.find(r => r.matcher === '-translate-x-1');
    const negTranslateXFull = transformRules.find(r => r.matcher === '-translate-x-full');

    expect(negTranslateX1).toBeDefined();
    expect(negTranslateXFull).toBeDefined();
  });

  test('debería tener reglas de translate-y', () => {
    const translateY0 = transformRules.find(r => r.matcher === 'translate-y-0');
    const translateY4 = transformRules.find(r => r.matcher === 'translate-y-4');
    const translateYFull = transformRules.find(r => r.matcher === 'translate-y-full');

    expect(translateY0).toBeDefined();
    expect(translateY4).toBeDefined();
    expect(translateYFull).toBeDefined();
  });

  test('debería tener traducciones negativas en Y', () => {
    const negTranslateY1 = transformRules.find(r => r.matcher === '-translate-y-1');
    const negTranslateYFull = transformRules.find(r => r.matcher === '-translate-y-full');

    expect(negTranslateY1).toBeDefined();
    expect(negTranslateYFull).toBeDefined();
  });

  test('debería tener reglas de skew-x', () => {
    const skewX0 = transformRules.find(r => r.matcher === 'skew-x-0');
    const skewX6 = transformRules.find(r => r.matcher === 'skew-x-6');
    const skewX12 = transformRules.find(r => r.matcher === 'skew-x-12');

    expect(skewX0).toBeDefined();
    expect(skewX6).toBeDefined();
    expect(skewX12).toBeDefined();
  });

  test('debería tener skews negativos en X', () => {
    const negSkewX6 = transformRules.find(r => r.matcher === '-skew-x-6');
    const negSkewX12 = transformRules.find(r => r.matcher === '-skew-x-12');

    expect(negSkewX6).toBeDefined();
    expect(negSkewX12).toBeDefined();
  });

  test('debería tener reglas de skew-y', () => {
    const skewY0 = transformRules.find(r => r.matcher === 'skew-y-0');
    const skewY6 = transformRules.find(r => r.matcher === 'skew-y-6');
    const skewY12 = transformRules.find(r => r.matcher === 'skew-y-12');

    expect(skewY0).toBeDefined();
    expect(skewY6).toBeDefined();
    expect(skewY12).toBeDefined();
  });

  test('debería tener skews negativos en Y', () => {
    const negSkewY6 = transformRules.find(r => r.matcher === '-skew-y-6');
    const negSkewY12 = transformRules.find(r => r.matcher === '-skew-y-12');

    expect(negSkewY6).toBeDefined();
    expect(negSkewY12).toBeDefined();
  });

  test('debería tener reglas de transform origin', () => {
    const originCenter = transformRules.find(r => r.matcher === 'origin-center');
    const originTop = transformRules.find(r => r.matcher === 'origin-top');
    const originTopRight = transformRules.find(r => r.matcher === 'origin-top-right');
    const originRight = transformRules.find(r => r.matcher === 'origin-right');
    const originBottomRight = transformRules.find(r => r.matcher === 'origin-bottom-right');
    const originBottom = transformRules.find(r => r.matcher === 'origin-bottom');
    const originBottomLeft = transformRules.find(r => r.matcher === 'origin-bottom-left');
    const originLeft = transformRules.find(r => r.matcher === 'origin-left');
    const originTopLeft = transformRules.find(r => r.matcher === 'origin-top-left');

    expect(originCenter).toBeDefined();
    expect(originTop).toBeDefined();
    expect(originTopRight).toBeDefined();
    expect(originRight).toBeDefined();
    expect(originBottomRight).toBeDefined();
    expect(originBottom).toBeDefined();
    expect(originBottomLeft).toBeDefined();
    expect(originLeft).toBeDefined();
    expect(originTopLeft).toBeDefined();
  });

  test('debería soportar arbitrary values para transforms', () => {
    const arbitraryScale = transformRules.find(r =>
      typeof r.matcher === 'object' &&
      'test' in r.matcher &&
      r.matcher.test('scale-[2.5]')
    );

    const arbitraryRotate = transformRules.find(r =>
      typeof r.matcher === 'object' &&
      'test' in r.matcher &&
      r.matcher.test('rotate-[30deg]')
    );

    const arbitraryTranslateX = transformRules.find(r =>
      typeof r.matcher === 'object' &&
      'test' in r.matcher &&
      r.matcher.test('translate-x-[50%]')
    );

    expect(arbitraryScale).toBeDefined();
    expect(arbitraryRotate).toBeDefined();
    expect(arbitraryTranslateX).toBeDefined();
  });
});
