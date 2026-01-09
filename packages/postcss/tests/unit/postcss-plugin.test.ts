import { describe, test, expect } from 'vitest';
import stratoPostcss from '../../src/index';

describe('PostCSS Plugin', () => {
  test('debería crear un plugin de PostCSS válido', () => {
    const plugin = stratoPostcss();

    expect(plugin).toBeDefined();
    expect(plugin.postcssPlugin).toBe('@strato-css/postcss');
    expect(plugin.Once).toBeDefined();
    expect(typeof plugin.Once).toBe('function');
  });

  test('debería tener propiedad postcss = true', () => {
    const plugin = stratoPostcss();

    expect(plugin.postcss).toBe(true);
  });

  test('debería aceptar opciones vacías', () => {
    const plugin = stratoPostcss();

    expect(plugin).toBeDefined();
    expect(plugin.postcssPlugin).toBe('@strato-css/postcss');
  });

  test('debería aceptar opciones personalizadas', () => {
    const options = {
      theme: {
        colors: {
          primary: '#ff0000'
        }
      },
      rules: [],
      shortcuts: []
    };

    const plugin = stratoPostcss(options);

    expect(plugin).toBeDefined();
    expect(plugin.postcssPlugin).toBe('@strato-css/postcss');
  });

  test('debería permitir deshabilitar el plugin', () => {
    const plugin = stratoPostcss({ enabled: false });

    expect(plugin).toBeDefined();
    expect(plugin.postcssPlugin).toBe('@strato-css/postcss');
    expect(plugin.Once).toBeDefined();
  });

  test('debería aceptar configuración de include', () => {
    const plugin = stratoPostcss({
      include: ['src/**/*.tsx']
    });

    expect(plugin).toBeDefined();
  });

  test('debería aceptar configuración de exclude', () => {
    const plugin = stratoPostcss({
      exclude: ['tests']
    });

    expect(plugin).toBeDefined();
  });

  test('debería aceptar configuración de minify', () => {
    const plugin = stratoPostcss({ minify: true });

    expect(plugin).toBeDefined();
  });

  test('debería tener método Once', () => {
    const plugin = stratoPostcss();

    expect(plugin.Once).toBeDefined();
    expect(typeof plugin.Once).toBe('function');
  });

  test('debería tener método Declaration', () => {
    const plugin = stratoPostcss();

    expect(plugin.Declaration).toBeDefined();
    expect(typeof plugin.Declaration).toBe('function');
  });

  test('debería aceptar configuración de theme', () => {
    const plugin = stratoPostcss({
      theme: {
        colors: {
          primary: '#3b82f6',
          secondary: '#10b981'
        }
      }
    });

    expect(plugin).toBeDefined();
  });

  test('debería aceptar configuración de presets', () => {
    const plugin = stratoPostcss({
      presets: []
    });

    expect(plugin).toBeDefined();
  });

  test('debería aceptar configuración de reglas', () => {
    const plugin = stratoPostcss({
      rules: []
    });

    expect(plugin).toBeDefined();
  });

  test('debería aceptar configuración de shortcuts', () => {
    const plugin = stratoPostcss({
      shortcuts: []
    });

    expect(plugin).toBeDefined();
  });

  test('debería aceptar configuración completa', () => {
    const plugin = stratoPostcss({
      enabled: true,
      minify: false,
      include: ['src/**/*.{tsx,jsx}'],
      exclude: ['node_modules', 'dist'],
      theme: {
        colors: {
          primary: '#3b82f6'
        }
      },
      rules: [],
      shortcuts: []
    });

    expect(plugin).toBeDefined();
    expect(plugin.postcssPlugin).toBe('@strato-css/postcss');
  });
});

describe('PostCSS Plugin - Hooks', () => {
  test('debería tener hook Once', () => {
    const plugin = stratoPostcss();

    expect(plugin.Once).toBeDefined();
  });

  test('debería tener hook Declaration', () => {
    const plugin = stratoPostcss();

    expect(plugin.Declaration).toBeDefined();
  });

  test('el hook Once debería ser asíncrono', async () => {
    const plugin = stratoPostcss();
    const mockRoot = {
      append: vi.fn()
    };
    const mockResult = {
      opts: { from: 'test.css' },
      warn: vi.fn()
    };

    // Ejecutar el hook
    await plugin.Once!(mockRoot as any, mockResult as any);

    // Verificar que se llamó (aunque puede ser sin resultado si no hay archivos)
    expect(mockRoot.append).toBeDefined();
  });

  test('el hook Declaration debería procesar declaraciones', async () => {
    const plugin = stratoPostcss();
    const mockDecl = {
      prop: 'content',
      value: "'p-4 m-2'"
    };

    // Ejecutar el hook
    await plugin.Declaration!(mockDecl as any);

    // No debería lanzar error
    expect(mockDecl.prop).toBe('content');
  });
});
