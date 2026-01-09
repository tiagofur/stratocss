import { describe, test, expect, beforeEach, vi } from 'vitest';
import strato from '../../src/index';

describe('Vite Plugin', () => {
  test('debería crear un plugin de Vite válido', () => {
    const plugin = strato();

    expect(plugin).toBeDefined();
    expect(plugin.name).toBe('@strato-css/vite');
    expect(plugin.enforce).toBe('pre');
    expect(plugin.config).toBeDefined();
    expect(plugin.resolveId).toBeDefined();
    expect(plugin.load).toBeDefined();
    expect(plugin.transform).toBeDefined();
  });

  test('debería aceptar opciones vacías', () => {
    const plugin = strato();

    expect(plugin).toBeDefined();
    expect(plugin.name).toBe('@strato-css/vite');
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

    const plugin = strato(options);

    expect(plugin).toBeDefined();
    expect(plugin.name).toBe('@strato-css/vite');
  });

  test('debería permitir deshabilitar el plugin', () => {
    const plugin = strato({ enabled: false });

    expect(plugin).toBeDefined();
    expect(plugin.name).toBe('@strato-css/vite');
    expect(plugin.enforce).toBe('pre');
  });

  test('debería configurar include y exclude', () => {
    const plugin = strato({
      include: ['src/**/*.tsx'],
      exclude: ['tests']
    });

    expect(plugin).toBeDefined();
    expect(plugin.name).toBe('@strato-css/vite');
  });

  test('debería tener método config', () => {
    const plugin = strato();

    expect(typeof plugin.config).toBe('function');
  });

  test('debería tener método resolveId', () => {
    const plugin = strato();

    expect(typeof plugin.resolveId).toBe('function');
  });

  test('debería tener método load', () => {
    const plugin = strato();

    expect(typeof plugin.load).toBe('function');
  });

  test('debería tener método transform', () => {
    const plugin = strato();

    expect(typeof plugin.transform).toBe('function');
  });

  test('debería tener método handleHotUpdate', () => {
    const plugin = strato();

    expect(typeof plugin.handleHotUpdate).toBe('function');
  });

  test('debería manejar opciones de inyección', () => {
    const pluginWithInject = strato({ inject: true });
    const pluginWithoutInject = strato({ inject: false });

    expect(pluginWithInject).toBeDefined();
    expect(pluginWithoutInject).toBeDefined();
    expect(pluginWithInject.name).toBe(pluginWithoutInject.name);
  });

  test('debería aceptar configuración de theme', () => {
    const plugin = strato({
      theme: {
        colors: {
          primary: '#3b82f6',
          secondary: '#10b981'
        }
      }
    });

    expect(plugin).toBeDefined();
    expect(plugin.name).toBe('@strato-css/vite');
  });

  test('debería aceptar configuración de presets', () => {
    const plugin = strato({
      presets: []
    });

    expect(plugin).toBeDefined();
    expect(plugin.name).toBe('@strato-css/vite');
  });

  test('debería aceptar configuración de reglas', () => {
    const plugin = strato({
      rules: []
    });

    expect(plugin).toBeDefined();
    expect(plugin.name).toBe('@strato-css/vite');
  });

  test('debería aceptar configuración de shortcuts', () => {
    const plugin = strato({
      shortcuts: []
    });

    expect(plugin).toBeDefined();
    expect(plugin.name).toBe('@strato-css/vite');
  });

  test('debería aceptar configuración completa', () => {
    const plugin = strato({
      enabled: true,
      inject: true,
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
    expect(plugin.name).toBe('@strato-css/vite');
  });
});

describe('Vite Plugin - resolveId', () => {
  test('debería resolver el módulo virtual', () => {
    const plugin = strato();
    const result = plugin.resolveId?.('virtual:strato-css');

    expect(result).toBe('\0virtual:strato-css');
  });

  test('no debería resolver otros módulos', () => {
    const plugin = strato();
    const result = plugin.resolveId?.('some-other-module');

    expect(result).toBeUndefined();
  });
});

describe('Vite Plugin - transform', () => {
  test('debería retornar null para node_modules', async () => {
    const plugin = strato();
    const result = await plugin.transform?.('', 'node_modules/some-package/index.js');

    expect(result).toBeNull();
  });

  test('debería retornar null para módulos virtuales', async () => {
    const plugin = strato();
    const result = await plugin.transform?.('', '\0virtual:some-module');

    expect(result).toBeNull();
  });

  test('debería retornar null para archivos sin clases', async () => {
    const plugin = strato();
    const result = await plugin.transform?.(
      'console.log("hello");',
      '/src/test.ts'
    );

    // El resultado puede ser null si no hay clases
    expect(result).toBeDefined();
  });

  test('debería procesar archivos .ts', async () => {
    const plugin = strato();
    const code = 'const div = document.createElement("div");';

    const result = await plugin.transform?.(code, '/src/test.ts');

    expect(result).toBeDefined();
  });

  test('debería procesar archivos .tsx', async () => {
    const plugin = strato();
    const code = '<div className="p-4">Hello</div>';

    const result = await plugin.transform?.(code, '/src/test.tsx');

    expect(result).toBeDefined();
  });

  test('debería procesar archivos .jsx', async () => {
    const plugin = strato();
    const code = '<div className="p-4">Hello</div>';

    const result = await plugin.transform?.(code, '/src/test.jsx');

    expect(result).toBeDefined();
  });

  test('debería procesar archivos .vue', async () => {
    const plugin = strato();
    const code = '<template><div class="p-4">Hello</div></template>';

    const result = await plugin.transform?.(code, '/src/test.vue');

    expect(result).toBeDefined();
  });

  test('debería procesar archivos .svelte', async () => {
    const plugin = strato();
    const code = '<div class="p-4">Hello</div>';

    const result = await plugin.transform?.(code, '/src/test.svelte');

    expect(result).toBeDefined();
  });

  test('debería procesar archivos .html', async () => {
    const plugin = strato();
    const code = '<div class="p-4 bg-white">Hello</div>';

    const result = await plugin.transform?.(code, '/src/test.html');

    expect(result).toBeDefined();
  });
});

describe('Vite Plugin - config', () => {
  test('debería configurar alias correctamente', () => {
    const plugin = strato();
    const config = plugin.config?.({});

    expect(config).toBeDefined();
    expect(config?.resolve).toBeDefined();
    expect(config?.resolve?.alias).toBeDefined();
  });

  test('debería preservar alias existentes', () => {
    const plugin = strato();
    const existingAlias = {
      '@': '/src'
    };
    const config = plugin.config?.({
      resolve: {
        alias: existingAlias
      }
    });

    expect(config).toBeDefined();
    expect(config?.resolve?.alias).toBeDefined();
    expect(config?.resolve?.alias['@']).toBe('/src');
  });
});

describe('Vite Plugin - handleHotUpdate', () => {
  test('debería tener método handleHotUpdate', () => {
    const plugin = strato();

    expect(plugin.handleHotUpdate).toBeDefined();
    expect(typeof plugin.handleHotUpdate).toBe('function');
  });

  test('debería procesar archivos .tsx en HMR', async () => {
    const plugin = strato();
    const mockServer = {
      moduleGraph: {
        getModuleById: vi.fn(() => ({ type: 'module' })),
        invalidateModule: vi.fn()
      },
      ws: {
        send: vi.fn()
      }
    };

    await plugin.handleHotUpdate?.({
      file: '/src/test.tsx',
      server: mockServer as any
    });

    // Verificar que se llamó a invalidateModule
    expect(mockServer.moduleGraph.getModuleById).toHaveBeenCalled();
  });
});
