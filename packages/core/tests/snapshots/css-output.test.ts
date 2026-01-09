import { describe, test, expect } from 'vitest';
import { createGenerator } from '../../src/engine/generator';

describe('CSS Output Snapshots', () => {
  let generator: ReturnType<typeof createGenerator>;

  beforeEach(() => {
    generator = createGenerator();
  });

  describe('Spacing Utilities', () => {
    test('debería generar CSS para padding', async () => {
      const result = await generator.generate('p-4');

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para padding direccional', async () => {
      const result = await generator.generate('px-4 py-2');

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para margin', async () => {
      const result = await generator.generate('m-4');

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para gap', async () => {
      const result = await generator.generate('gap-4');

      expect(result.css).toMatchSnapshot();
    });
  });

  describe('Layout Utilities', () => {
    test('debería generar CSS para display flex', async () => {
      const result = await generator.generate('flex items-center justify-between');

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para display grid', async () => {
      const result = await generator.generate('grid grid-cols-2 gap-4');

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para position', async () => {
      const result = await generator.generate('relative top-0 left-0');

      expect(result.css).toMatchSnapshot();
    });
  });

  describe('Color Utilities', () => {
    test('debería generar CSS para colores de texto', async () => {
      const result = await generator.generate('text-white text-primary text-secondary');

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para background colors', async () => {
      const result = await generator.generate('bg-white bg-primary bg-gray-100');

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para border colors', async () => {
      const result = await generator.generate('border border-primary border-gray-200');

      expect(result.css).toMatchSnapshot();
    });
  });

  describe('Typography Utilities', () => {
    test('debería generar CSS para font sizes', async () => {
      const result = await generator.generate('text-xs text-sm text-base text-lg text-xl');

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para font weights', async () => {
      const result = await generator.generate('font-normal font-medium font-semibold font-bold');

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para text alignment', async () => {
      const result = await generator.generate('text-left text-center text-right');

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para text decoration', async () => {
      const result = await generator.generate('underline line-through no-underline');

      expect(result.css).toMatchSnapshot();
    });
  });

  describe('Border Utilities', () => {
    test('debería generar CSS para border width', async () => {
      const result = await generator.generate('border border-0 border-2 border-4');

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para border radius', async () => {
      const result = await generator.generate('rounded rounded-sm rounded-md rounded-lg rounded-xl rounded-2xl rounded-full');

      expect(result.css).toMatchSnapshot();
    });
  });

  describe('Flexbox Utilities', () => {
    test('debería generar CSS para flex direction', async () => {
      const result = await generator.generate('flex-row flex-col flex-row-reverse');

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para flex wrap', async () => {
      const result = await generator.generate('flex-wrap flex-nowrap flex-wrap-reverse');

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para justify content', async () => {
      const result = await generator.generate('justify-start justify-end justify-center justify-between justify-around');

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para align items', async () => {
      const result = await generator.generate('items-start items-end items-center items-stretch');

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para flex utilities', async () => {
      const result = await generator.generate('flex-1 flex-auto flex-initial flex-none');

      expect(result.css).toMatchSnapshot();
    });
  });

  describe('Grid Utilities', () => {
    test('debería generar CSS para grid columns', async () => {
      const result = await generator.generate('grid-cols-1 grid-cols-2 grid-cols-3 grid-cols-4');

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para grid rows', async () => {
      const result = await generator.generate('grid-rows-1 grid-rows-2 grid-rows-3');

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para column span', async () => {
      const result = await generator.generate('col-span-1 col-span-2 col-span-full col-auto');

      expect(result.css).toMatchSnapshot();
    });
  });

  describe('State Variants', () => {
    test('debería generar CSS para hover variant', async () => {
      const result = await generator.generate('hover:bg-blue-500 hover:text-white');

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para focus variant', async () => {
      const result = await generator.generate('focus:ring-2 focus:outline-none');

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para active variant', async () => {
      const result = await generator.generate('active:scale-95 active:bg-blue-700');

      expect(result.css).toMatchSnapshot();
    });
  });

  describe('Dark Mode', () => {
    test('debería generar CSS para dark mode variant', async () => {
      const result = await generator.generate('dark:bg-gray-900 dark:text-white');

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para dark mode con state variants', async () => {
      const result = await generator.generate('dark:hover:bg-white dark:focus:text-black');

      expect(result.css).toMatchSnapshot();
    });
  });

  describe('Responsive Variants', () => {
    test('debería generar CSS para sm breakpoint', async () => {
      const result = await generator.generate('sm:p-4 sm:bg-white');

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para md breakpoint', async () => {
      const result = await generator.generate('md:grid-cols-2 md:gap-4');

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para lg breakpoint', async () => {
      const result = await generator.generate('lg:flex lg:items-center');

      expect(result.css).toMatchSnapshot();
    });
  });

  describe('Complex Scenarios', () => {
    test('debería generar CSS para card component', async () => {
      const result = await generator.generate(
        'bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition'
      );

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para button component', async () => {
      const result = await generator.generate(
        'px-4 py-2 bg-primary text-white rounded font-semibold hover:bg-primary-600 focus:ring-2'
      );

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para input component', async () => {
      const result = await generator.generate(
        'px-3 py-2 border rounded-md focus:outline-none focus:ring-2'
      );

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para responsive container', async () => {
      const result = await generator.generate(
        'container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl'
      );

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para grid layout', async () => {
      const result = await generator.generate(
        'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
      );

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para navbar', async () => {
      const result = await generator.generate(
        'flex items-center justify-between px-4 py-2 bg-white shadow'
      );

      expect(result.css).toMatchSnapshot();
    });
  });

  describe('Real-World HTML', () => {
    test('debería generar CSS desde HTML completo', async () => {
      const html = `
        <div class="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl">
          <div class="md:flex">
            <div class="md:shrink-0">
              <img class="h-48 w-full object-cover md:h-full md:w-48" src="/img/store.jpg" alt="Store">
            </div>
            <div class="p-8">
              <div class="uppercase tracking-wide text-sm text-primary font-semibold">Product</div>
              <h1 class="block mt-1 text-lg leading-tight font-bold text-black">Product Name</h1>
              <p class="mt-2 text-gray-500">$199.99</p>
              <button class="mt-4 px-4 py-2 bg-primary text-white rounded hover:bg-primary-600">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      `;

      const result = await generator.generateFromString(html);

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS para landing page hero', async () => {
      const html = `
        <section class="bg-primary text-white py-20 px-4">
          <div class="max-w-4xl mx-auto text-center">
            <h1 class="text-4xl md:text-6xl font-bold mb-6">Welcome</h1>
            <p class="text-lg md:text-xl mb-8">Description text here</p>
            <button class="px-8 py-3 bg-white text-primary rounded-lg font-semibold hover:bg-gray-100">
              Get Started
            </button>
          </div>
        </section>
      `;

      const result = await generator.generateFromString(html);

      expect(result.css).toMatchSnapshot();
    });
  });

  describe('Minified Output', () => {
    test('debería generar CSS minificado para padding', async () => {
      const result = await generator.generate('p-4 px-2 py-1', { minify: true });

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS minificado para colores', async () => {
      const result = await generator.generate('bg-white text-black', { minify: true });

      expect(result.css).toMatchSnapshot();
    });

    test('debería generar CSS minificado para componentes complejos', async () => {
      const result = await generator.generate(
        'flex items-center justify-between px-4 py-2 bg-white shadow hover:shadow-lg',
        { minify: true }
      );

      expect(result.css).toMatchSnapshot();
    });
  });
});
