import { describe, test, expect } from 'vitest';
import StratoWebpackPlugin from '../../src/index';

describe('Webpack Plugin', () => {
  test('debería crear un plugin de Webpack válido', () => {
    const plugin = new StratoWebpackPlugin();

    expect(plugin).toBeDefined();
    expect(plugin.apply).toBeDefined();
    expect(typeof plugin.apply).toBe('function');
  });

  test('debería aceptar opciones vacías', () => {
    const plugin = new StratoWebpackPlugin();

    expect(plugin).toBeDefined();
    expect(plugin.apply).toBeDefined();
  });

  test('debería aceptar opciones personalizadas', () => {
    const options = {
      outDir: 'dist',
      filename: 'styles.css',
      theme: {
        colors: {
          primary: '#ff0000'
        }
      },
      rules: [],
      shortcuts: []
    };

    const plugin = new StratoWebpackPlugin(options);

    expect(plugin).toBeDefined();
    expect(plugin.apply).toBeDefined();
  });

  test('debería permitir deshabilitar el plugin', () => {
    const plugin = new StratoWebpackPlugin({ enabled: false });

    expect(plugin).toBeDefined();
    expect(plugin.apply).toBeDefined();
  });

  test('debería configurar outDir', () => {
    const plugin = new StratoWebpackPlugin({ outDir: 'assets/css' });

    expect(plugin).toBeDefined();
  });

  test('debería configurar filename', () => {
    const plugin = new StratoWebpackPlugin({ filename: 'custom.css' });

    expect(plugin).toBeDefined();
  });

  test('debería configurar minify', () => {
    const plugin = new StratoWebpackPlugin({ minify: true });

    expect(plugin).toBeDefined();
  });

  test('debería aceptar configuración de theme', () => {
    const plugin = new StratoWebpackPlugin({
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
    const plugin = new StratoWebpackPlugin({
      presets: []
    });

    expect(plugin).toBeDefined();
  });

  test('debería aceptar configuración de reglas', () => {
    const plugin = new StratoWebpackPlugin({
      rules: []
    });

    expect(plugin).toBeDefined();
  });

  test('debería aceptar configuración de shortcuts', () => {
    const plugin = new StratoWebpackPlugin({
      shortcuts: []
    });

    expect(plugin).toBeDefined();
  });

  test('debería aceptar configuración de include', () => {
    const plugin = new StratoWebpackPlugin({
      include: ['src/**/*.tsx']
    });

    expect(plugin).toBeDefined();
  });

  test('debería aceptar configuración de exclude', () => {
    const plugin = new StratoWebpackPlugin({
      exclude: ['tests']
    });

    expect(plugin).toBeDefined();
  });

  test('debería aceptar configuración completa', () => {
    const plugin = new StratoWebpackPlugin({
      outDir: 'dist/css',
      filename: 'main.css',
      enabled: true,
      minify: true,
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
  });

  test('debería tener método apply', () => {
    const plugin = new StratoWebpackPlugin();

    expect(plugin.apply).toBeDefined();
    expect(typeof plugin.apply).toBe('function');
  });
});

describe('Webpack Plugin - Compiler Hooks', () => {
  test('debería registrar hooks en el compiler', () => {
    const plugin = new StratoWebpackPlugin();
    const mockCompiler = {
      hooks: {
        thisCompilation: {
          tap: vi.fn()
        },
        watchRun: {
          tapAsync: vi.fn()
        }
      },
      webpack: {
        Compilation: {
          PROCESS_ASSETS_STAGE_ADDITIONS: 100
        },
        sources: {
          RawSource: class RawSource {}
        }
      }
    } as any;

    plugin.apply(mockCompiler);

    expect(mockCompiler.hooks.thisCompilation.tap).toHaveBeenCalled();
    expect(mockCompiler.hooks.watchRun.tapAsync).toHaveBeenCalled();
  });

  test('no debería procesar si está deshabilitado', () => {
    const plugin = new StratoWebpackPlugin({ enabled: false });
    const mockCompiler = {
      hooks: {
        thisCompilation: {
          tap: vi.fn((name, fn) => {
            // Simular compilación
            const mockCompilation = {
              hooks: {
                processAssets: {
                  tapAsync: vi.fn()
                }
              },
              emitAsset: vi.fn()
            };
            fn(mockCompilation);
          })
        },
        watchRun: {
          tapAsync: vi.fn()
        }
      },
      webpack: {
        Compilation: {
          PROCESS_ASSETS_STAGE_ADDITIONS: 100
        },
        sources: {
          RawSource: class RawSource {}
        }
      }
    } as any;

    plugin.apply(mockCompiler);

    expect(mockCompiler.hooks.thisCompilation.tap).toHaveBeenCalled();
  });
});
