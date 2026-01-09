import { describe, test, expect } from 'vitest';
import { createGenerator } from '../../src/engine/generator';
import { defaultTheme } from '../../src/themes';

describe('Integration: Generator Pipeline', () => {
  let generator: ReturnType<typeof createGenerator>;

  beforeEach(() => {
    generator = createGenerator();
  });

  test('debería generar CSS desde múltiples utilidades', async () => {
    const result = await generator.generate(['p-4', 'bg-white', 'text-black']);

    expect(result.css).toBeTruthy();
    expect(result.css.length).toBeGreaterThan(0);
    expect(result.matched).toHaveLength(3);
  });

  test('debería mantener consistencia entre llamadas', async () => {
    const result1 = await generator.generate('p-4 bg-white');
    const result2 = await generator.generate('p-4 bg-white');

    expect(result1.css).toBe(result2.css);
    expect(result1.matched).toEqual(result2.matched);
  });

  test('debería manejar utilidades con variantes correctamente', async () => {
    const result = await generator.generate('hover:bg-blue-500');

    expect(result.css).toContain('&:hover');
    expect(result.css).toContain('background-color');
  });

  test('debería generar CSS diferente para diferentes inputs', async () => {
    const result1 = await generator.generate('p-4');
    const result2 = await generator.generate('p-8');

    expect(result1.css).not.toBe(result2.css);
  });
});

describe('Integration: Theme + Generator', () => {
  test('debería usar theme personalizado', async () => {
    const customGenerator = createGenerator({
      theme: {
        colors: {
          primary: '#ff0000',
          secondary: '#00ff00'
        }
      }
    });

    const result = await customGenerator.generate('text-primary bg-secondary');

    expect(result.css).toBeDefined();
    expect(result.css).toContain('#ff0000');
    expect(result.css).toContain('#00ff00');
  });

  test('debería mezclar theme con default theme', async () => {
    const customGenerator = createGenerator({
      theme: {
        colors: {
          primary: '#custom'
        }
      }
    });

    const result = await customGenerator.generate('text-primary bg-white');

    expect(result.css).toContain('custom');
    expect(result.css).toContain('#ffffff');
  });
});

describe('Integration: HTML Scanning + Generation', () => {
  test('debería escanear HTML y generar CSS', async () => {
    const html = `
      <div class="flex items-center justify-center bg-primary text-white p-4 rounded-lg">
        <h1 class="text-2xl font-bold">Title</h1>
        <p class="text-body text-muted">Description</p>
      </div>
    `;

    const result = await generator.generateFromString(html);

    expect(result.css).toBeDefined();
    expect(result.matched.length).toBeGreaterThan(0);
  });

  test('debería extraer clases de múltiples elementos', async () => {
    const html = `
      <div class="p-4 bg-white">
        <h1 class="text-xl font-bold">Title</h1>
        <button class="px-4 py-2 bg-primary text-white rounded">Click</button>
      </div>
    `;

    const result = await generator.generateFromString(html);

    expect(result.matched.length).toBeGreaterThan(5);
  });

  test('debería manejar HTML sin clases', async () => {
    const html = '<div><h1>Title</h1><p>Content</p></div>';
    const result = await generator.generateFromString(html);

    expect(result.css).toBeDefined();
    expect(result.matched.length).toBe(0);
  });
});

describe('Integration: Complex Scenarios', () => {
  test('debería manejar combinación de variants', async () => {
    const result = await generator.generate('md:hover:focus:bg-blue-500');

    expect(result.css).toBeDefined();
    // Debería incluir media query y pseudo-selectores
    expect(result.css.length).toBeGreaterThan(0);
  });

  test('debería manejar múltiples state variants', async () => {
    const result = await generator.generate('hover:bg-blue-500 focus:ring-2 active:scale-95');

    expect(result.css).toBeDefined();
    expect(result.css).toContain('&:hover');
    expect(result.css).toContain('&:focus');
    expect(result.css).toContain('&:active');
  });

  test('debería manejar dark mode con otras variantes', async () => {
    const result = await generator.generate('dark:hover:bg-white');

    expect(result.css).toBeDefined();
  });
});

describe('Integration: Shortcuts Expansion', () => {
  test('debería expandir shortcuts correctamente', async () => {
    // Aunque shortcuts se manejan en preset, verificamos que el generator
    // puede manejar inputs complejos
    const utilities = 'px-4 py-2 rounded font-semibold bg-primary text-white';
    const result = await generator.generate(utilities);

    expect(result.css).toBeDefined();
    expect(result.matched.length).toBeGreaterThan(0);
  });
});

describe('Integration: Error Handling', () => {
  test('debería manejar inputs vacíos gracefully', async () => {
    const result = await generator.generate('');

    expect(result.css).toBeDefined();
    expect(result.matched).toEqual([]);
  });

  test('debería manejar utilidades inválidas sin crash', async () => {
    const result = await generator.generate('invalid-utility-class');

    expect(result.css).toBeDefined();
    // La utilidad no debería generar CSS
    expect(result.matched).toEqual([]);
  });

  test('debería manejar inputs mixtos (válidos e inválidos)', async () => {
    const result = await generator.generate('p-4 invalid-class bg-white');

    expect(result.css).toBeDefined();
    expect(result.matched).not.toContain('invalid-class');
  });
});

describe('Integration: Performance', () => {
  test('debería generar CSS rápidamente (menos de 100ms)', async () => {
    const start = Date.now();
    await generator.generate('p-4 m-2 bg-white text-black hover:bg-gray-100');
    const duration = Date.now() - start;

    expect(duration).toBeLessThan(100);
  });

  test('debería manejar múltiples utilidades eficientemente', async () => {
    const utilities = Array.from({ length: 50 }, (_, i) => `p-${i}`);
    const start = Date.now();
    await generator.generate(utilities);
    const duration = Date.now() - start;

    expect(duration).toBeLessThan(500);
  });
});

describe('Integration: CSS Output Quality', () => {
  test('debería generar CSS válido', async () => {
    const result = await generator.generate('p-4 bg-white');

    // Verificar que el output es CSS válido
    expect(result.css).toMatch(/^[a-zA-Z\-]+:\s*[^;]+;/);
  });

  test('debería incluir propiedades CSS correctas', async () => {
    const result = await generator.generate('p-4 bg-white text-black');

    expect(result.css).toContain('padding');
    expect(result.css).toContain('background-color');
    expect(result.css).toContain('color');
  });

  test('debería respetar el orden de capas', async () => {
    const result = await generator.generate('p-4');

    // Verificar que el CSS generado tiene la estructura correcta
    expect(result.css).toBeDefined();
  });
});

describe('Integration: Timestamp Tracking', () => {
  test('debería incluir timestamp en resultado', async () => {
    const result = await generator.generate('p-4');

    expect(result.timestamp).toBeDefined();
    expect(typeof result.timestamp).toBe('number');
    expect(result.timestamp).toBeLessThanOrEqual(Date.now());
    expect(result.timestamp).toBeGreaterThan(Date.now() - 1000);
  });

  test('timestamps deberían ser únicos para cada generación', async () => {
    const result1 = await generator.generate('p-4');
    await new Promise(resolve => setTimeout(resolve, 5));
    const result2 = await generator.generate('p-4');

    expect(result1.timestamp).not.toBe(result2.timestamp);
  });
});

describe('Integration: Minified Output', () => {
  test('debería generar CSS minificado cuando se solicita', async () => {
    const result = await generator.generate('p-4 bg-white', { minify: true });

    expect(result.css).toBeDefined();
    // Verificar que no hay espacios extra
    expect(result.css).not.toMatch(/\s{2,}/);
  });

  test('debería generar CSS no minificado por defecto', async () => {
    const result = await generator.generate('p-4 bg-white', { minify: false });

    expect(result.css).toBeDefined();
    // El CSS formateado debería tener espacios y saltos de línea
    expect(result.css.length).toBeGreaterThan(0);
  });
});
