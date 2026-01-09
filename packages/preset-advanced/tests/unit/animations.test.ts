import { describe, test, expect } from 'vitest';
import { animationRules, keyframes } from '../../src/rules/animations';

describe('Animation Rules', () => {
  test('debería tener reglas para animaciones básicas', () => {
    expect(animationRules.length).toBeGreaterThan(0);

    const spinRule = animationRules.find(r => r.matcher === 'animate-spin');
    expect(spinRule).toBeDefined();
    expect(spinRule?.body).toEqual({ animation: 'spin 1s linear infinite' });
  });

  test('debería tener animate-none', () => {
    const noneRule = animationRules.find(r => r.matcher === 'animate-none');
    expect(noneRule).toBeDefined();
    expect(noneRule?.body).toEqual({ animation: 'none' });
  });

  test('debería tener animaciones: spin, ping, pulse, bounce', () => {
    const spin = animationRules.find(r => r.matcher === 'animate-spin');
    const ping = animationRules.find(r => r.matcher === 'animate-ping');
    const pulse = animationRules.find(r => r.matcher === 'animate-pulse');
    const bounce = animationRules.find(r => r.matcher === 'animate-bounce');

    expect(spin).toBeDefined();
    expect(ping).toBeDefined();
    expect(pulse).toBeDefined();
    expect(bounce).toBeDefined();
  });

  test('debería tener utilidades de animation duration', () => {
    const durationRules = animationRules.filter(r =>
      typeof r.matcher === 'object' &&
      'test' in r.matcher &&
      r.matcher.test('animate-duration-100')
    );

    expect(durationRules.length).toBeGreaterThan(0);
  });

  test('debería tener utilidades de animation delay', () => {
    const delay75 = animationRules.find(r => r.matcher === 'animate-delay-75');
    const delay100 = animationRules.find(r => r.matcher === 'animate-delay-100');
    const delay500 = animationRules.find(r => r.matcher === 'animate-delay-500');

    expect(delay75).toBeDefined();
    expect(delay100).toBeDefined();
    expect(delay500).toBeDefined();
  });

  test('debería tener utilidades de animation timing function', () => {
    const linear = animationRules.find(r => r.matcher === 'animate-linear');
    const ease = animationRules.find(r => r.matcher === 'animate-ease');
    const easeIn = animationRules.find(r => r.matcher === 'animate-ease-in');
    const easeOut = animationRules.find(r => r.matcher === 'animate-ease-out');
    const easeInOut = animationRules.find(r => r.matcher === 'animate-ease-in-out');

    expect(linear).toBeDefined();
    expect(ease).toBeDefined();
    expect(easeIn).toBeDefined();
    expect(easeOut).toBeDefined();
    expect(easeInOut).toBeDefined();
  });

  test('debería tener utilidades de animation iteration count', () => {
    const once = animationRules.find(r => r.matcher === 'animate-once');
    const infinite = animationRules.find(r => r.matcher === 'animate-infinite');

    expect(once).toBeDefined();
    expect(infinite).toBeDefined();
  });

  test('debería tener utilidades de animation direction', () => {
    const normal = animationRules.find(r => r.matcher === 'animate-normal');
    const reverse = animationRules.find(r => r.matcher === 'animate-reverse');
    const alternate = animationRules.find(r => r.matcher === 'animate-alternate');
    const alternateReverse = animationRules.find(r => r.matcher === 'animate-alternate-reverse');

    expect(normal).toBeDefined();
    expect(reverse).toBeDefined();
    expect(alternate).toBeDefined();
    expect(alternateReverse).toBeDefined();
  });

  test('debería tener utilidades de animation fill mode', () => {
    const forwards = animationRules.find(r => r.matcher === 'animate-forwards');
    const backwards = animationRules.find(r => r.matcher === 'animate-backwards');
    const both = animationRules.find(r => r.matcher === 'animate-both');

    expect(forwards).toBeDefined();
    expect(backwards).toBeDefined();
    expect(both).toBeDefined();
  });

  test('debería tener utilidades de animation play state', () => {
    const running = animationRules.find(r => r.matcher === 'animate-running');
    const paused = animationRules.find(r => r.matcher === 'animate-paused');

    expect(running).toBeDefined();
    expect(paused).toBeDefined();
  });
});

describe('Keyframes', () => {
  test('debería tener keyframes para spin', () => {
    expect(keyframes.spin).toBeDefined();
    expect(keyframes.spin.from).toEqual({ transform: 'rotate(0deg)' });
    expect(keyframes.spin.to).toEqual({ transform: 'rotate(360deg)' });
  });

  test('debería tener keyframes para ping', () => {
    expect(keyframes.ping).toBeDefined();
    expect(keyframes.ping['75%, 100%']).toBeDefined();
    expect(keyframes.ping['75%, 100%'].transform).toBe('scale(2)');
    expect(keyframes.ping['75%, 100%'].opacity).toBe('0');
  });

  test('debería tener keyframes para pulse', () => {
    expect(keyframes.pulse).toBeDefined();
    expect(keyframes.pulse['0%, 100%']).toEqual({ opacity: '1' });
    expect(keyframes.pulse['50%']).toEqual({ opacity: '.5' });
  });

  test('debería tener keyframes para bounce', () => {
    expect(keyframes.bounce).toBeDefined();
    expect(keyframes.bounce['0%, 100%']).toBeDefined();
    expect(keyframes.bounce['50%']).toBeDefined();
    expect(keyframes.bounce['0%, 100%'].transform).toBe('translateY(-5%)');
    expect(keyframes.bounce['50%'].transform).toBe('translateY(0)');
  });
});
