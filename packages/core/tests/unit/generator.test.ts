import { describe, test, expect, beforeEach } from 'vitest';
import { createGenerator } from '../src/engine/generator';
import type { UserConfig } from '../src/types';

describe('createGenerator', () => {
  let generator: ReturnType<typeof createGenerator>;

  beforeEach(() => {
    generator = createGenerator();
  });

  test('debería crear un generador con configuración por defecto', () => {
    expect(generator).toBeDefined();
    expect(generator.context).toBeDefined();
    expect(generator.context.config).toBeDefined();
    expect(generator.context.uno).toBeDefined();
  });

  test('debería aceptar configuración personalizada', () => {
    const customConfig: UserConfig = {
      theme: {
        colors: {
          primary: '#ff0000'
        }
      }
    };

    const customGenerator = createGenerator(customConfig);
    expect(customGenerator.context.config.theme.colors.primary).toBe('#ff0000');
  });

  test('debería tener método generate', () => {
    expect(typeof generator.generate).toBe('function');
  });

  test('debería tener método generateFromString', () => {
    expect(typeof generator.generateFromString).toBe('function');
  });
});

describe('Generator.generate', () => {
  let generator: ReturnType<typeof createGenerator>;

  beforeEach(() => {
    generator = createGenerator();
  });

  test('debería generar CSS desde string de utilidades', async () => {
    const result = await generator.generate('p-4 bg-white');

    expect(result).toBeDefined();
    expect(result.css).toBeDefined();
    expect(typeof result.css).toBe('string');
    expect(result.matched).toBeDefined();
    expect(Array.isArray(result.matched)).toBe(true);
    expect(result.timestamp).toBeDefined();
    expect(typeof result.timestamp).toBe('number');
  });

  test('debería generar CSS desde array de utilidades', async () => {
    const utilities = ['p-4', 'bg-white', 'text-black'];
    const result = await generator.generate(utilities);

    expect(result.css).toBeTruthy();
    expect(result.matched.length).toBeGreaterThan(0);
  });

  test('debería manejar string vacío', async () => {
    const result = await generator.generate('');

    expect(result.css).toBeDefined();
  });

  test('debería aceptar opción minify', async () => {
    const result = await generator.generate('p-4 bg-white', { minify: true });

    expect(result.css).toBeDefined();
    // Minified CSS debería no tener espacios extra
    expect(result.css).not.toContain('  ');
  });

  test('debería aceptar opción scope', async () => {
    const result = await generator.generate('p-4', {
      scope: '.my-scope'
    });

    expect(result.css).toBeDefined();
  });
});

describe('Generator.generateFromString', () => {
  let generator: ReturnType<typeof createGenerator>;

  beforeEach(() => {
    generator = createGenerator();
  });

  test('debería escanear HTML y extraer clases', async () => {
    const html = '<div class="p-4 bg-white text-black">Content</div>';
    const result = await generator.generateFromString(html);

    expect(result.css).toBeDefined();
    expect(result.matched.length).toBeGreaterThan(0);
  });

  test('debería extraer múltiples clases del mismo elemento', async () => {
    const html = '<div class="p-4 m-2 bg-white">Content</div>';
    const result = await generator.generateFromString(html);

    expect(result.matched.length).toBeGreaterThanOrEqual(3);
  });

  test('debería extraer clases de múltiples elementos', async () => {
    const html = `
      <div class="p-4 bg-white">
        <h1 class="text-2xl font-bold">Title</h1>
        <p class="text-body text-muted">Description</p>
      </div>
    `;
    const result = await generator.generateFromString(html);

    expect(result.matched.length).toBeGreaterThan(0);
  });

  test('debería manejar HTML sin clases', async () => {
    const html = '<div id="my-div">Content</div>';
    const result = await generator.generateFromString(html);

    expect(result.css).toBeDefined();
  });

  test('debería manejar string vacío', async () => {
    const result = await generator.generateFromString('');

    expect(result.css).toBeDefined();
  });

  test('debería aceptar opción minify', async () => {
    const html = '<div class="p-4">Content</div>';
    const result = await generator.generateFromString(html, { minify: true });

    expect(result.css).toBeDefined();
  });
});

describe('Generator Integration', () => {
  test('debería mantener contexto entre llamadas', async () => {
    const generator = createGenerator({
      theme: {
        colors: {
          primary: '#custom'
        }
      }
    });

    const result1 = await generator.generate('text-primary');
    const result2 = await generator.generate('bg-primary');

    expect(result1.css).toBeDefined();
    expect(result2.css).toBeDefined();
  });

  test('debería generar CSS diferente para diferentes inputs', async () => {
    const generator = createGenerator();

    const result1 = await generator.generate('p-4');
    const result2 = await generator.generate('p-8');

    expect(result1.css).not.toBe(result2.css);
  });

  test('debería generar timestamp único para cada llamada', async () => {
    const generator = createGenerator();

    const result1 = await generator.generate('p-4');
    await new Promise(resolve => setTimeout(resolve, 10)); // Small delay
    const result2 = await generator.generate('p-4');

    expect(result1.timestamp).toBeLessThan(result2.timestamp);
  });
});
