import { describe, test, expect, beforeEach } from 'vitest';
import { useStore } from '../store/useStore';

describe('Playground Store', () => {
  beforeEach(() => {
    // Reset store before each test
    useStore.getState().reset();
  });

  test('has default HTML content', () => {
    const html = useStore.getState().html;
    expect(html).toContain('Hello, Strato CSS!');
    expect(html).toContain('flex items-center');
  });

  test('can update HTML', () => {
    useStore.getState().setHtml('<div>Test</div>');
    expect(useStore.getState().html).toBe('<div>Test</div>');
  });

  test('can update CSS', () => {
    useStore.getState().setCss('.test { color: red; }');
    expect(useStore.getState().css).toBe('.test { color: red; }');
  });

  test('can update JavaScript', () => {
    useStore.getState().setJs('console.log("test");');
    expect(useStore.getState().js).toBe('console.log("test");');
  });

  test('can update config', () => {
    const newConfig = 'export default { presets: [] };';
    useStore.getState().setConfig(newConfig);
    expect(useStore.getState().config).toBe(newConfig);
  });

  test('can toggle theme', () => {
    expect(useStore.getState().theme).toBe('light');
    useStore.getState().setTheme('dark');
    expect(useStore.getState().theme).toBe('dark');
    useStore.getState().setTheme('light');
    expect(useStore.getState().theme).toBe('light');
  });

  test('can reset store', () => {
    useStore.getState().setHtml('<div>Changed</div>');
    useStore.getState().setCss('test {}');
    useStore.getState().setJs('test');
    useStore.getState().setConfig('changed');
    useStore.getState().reset();

    const state = useStore.getState();
    expect(state.html).toContain('Hello, Strato CSS!');
    expect(state.css).toBe('');
    expect(state.js).toBe('');
    expect(state.config).toContain('presets');
  });

  test('generates CSS', async () => {
    await useStore.getState().generateCSS();
    const css = useStore.getState().generatedCSS;
    expect(css).toBeTruthy();
    expect(css.length).toBeGreaterThan(0);
  });

  test('saveToHash creates hash', () => {
    // Mock URL
    delete (window as any).location;
    (window as any).location = { href: 'http://localhost:3000' };

    useStore.getState().saveToHash();
    expect((window as any).location.hash).toBeTruthy();
  });
});
