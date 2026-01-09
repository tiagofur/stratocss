import { describe, test, expect } from 'vitest';
import {
  createResponsiveVariants,
  darkModeVariant,
  darkModeClassVariant,
  hoverVariant,
  focusVariant,
  focusWithinVariant,
  activeVariant,
  disabledVariant,
  groupHoverVariant,
  peerCheckedVariant,
  stateVariants
} from '../../src/variants';

describe('createResponsiveVariants', () => {
  test('debería crear variants para breakpoints por defecto', () => {
    const variants = createResponsiveVariants();
    expect(Array.isArray(variants)).toBe(true);
    expect(variants).toHaveLength(5); // sm, md, lg, xl, 2xl
  });

  test('debería crear variants para breakpoints custom', () => {
    const customBreakpoints = {
      xs: '480px',
      sm: '640px'
    };
    const variants = createResponsiveVariants(customBreakpoints);
    expect(variants).toHaveLength(2);
  });

  test('cada variant debería tener método match', () => {
    const variants = createResponsiveVariants();
    expect(typeof variants[0].match).toBe('function');
  });

  test('debería matchear responsive variants', () => {
    const variants = createResponsiveVariants();
    const smVariant = variants[0];

    const result = smVariant.match('sm:p-4');
    expect(result).toBeDefined();
    expect(result?.input).toBe('p-4');
    expect(result?.matcher).toBe('sm:p-4');
  });

  test('debería incluir media query en selector', () => {
    const variants = createResponsiveVariants();
    const smVariant = variants[0];

    const result = smVariant.match('sm:bg-white');
    expect(result?.selector).toContain('@media');
    expect(result?.selector).toContain('min-width');
  });
});

describe('darkModeVariant', () => {
  test('debería matchear dark: prefix', () => {
    const result = darkModeVariant.match('dark:bg-white');

    expect(result).toBeDefined();
    expect(result?.input).toBe('bg-white');
    expect(result?.matcher).toBe('dark:bg-white');
  });

  test('debería incluir media query para prefers-color-scheme', () => {
    const result = darkModeVariant.match('dark:text-white');

    expect(result?.selector).toContain('@media');
    expect(result?.selector).toContain('prefers-color-scheme: dark');
  });

  test('no debería matchear sin dark: prefix', () => {
    const result = darkModeVariant.match('bg-white');
    expect(result).toBeUndefined();
  });
});

describe('darkModeClassVariant', () => {
  test('debería matchear dark: prefix', () => {
    const result = darkModeClassVariant.match('dark:bg-white');

    expect(result).toBeDefined();
    expect(result?.input).toBe('bg-white');
  });

  test('debería usar .dark class selector', () => {
    const result = darkModeClassVariant.match('dark:text-white');

    expect(result?.selector).toContain('.dark');
    expect(result?.selector).toContain('&');
  });

  test('debería usar selector combinator correcto', () => {
    const result = darkModeClassVariant.match('dark:bg-white');

    expect(result?.selector).toBe('.dark &');
  });
});

describe('hoverVariant', () => {
  test('debería matchear hover: prefix', () => {
    const result = hoverVariant.match('hover:bg-blue-500');

    expect(result).toBeDefined();
    expect(result?.input).toBe('bg-blue-500');
    expect(result?.matcher).toBe('hover:bg-blue-500');
  });

  test('debería incluir &:hover selector', () => {
    const result = hoverVariant.match('hover:text-white');

    expect(result?.selector).toBe('&:hover');
  });
});

describe('focusVariant', () => {
  test('debería matchear focus: prefix', () => {
    const result = focusVariant.match('focus:ring-2');

    expect(result).toBeDefined();
    expect(result?.input).toBe('ring-2');
  });

  test('debería incluir &:focus selector', () => {
    const result = focusVariant.match('focus:outline-none');

    expect(result?.selector).toBe('&:focus');
  });
});

describe('focusWithinVariant', () => {
  test('debería matchear focus-within: prefix', () => {
    const result = focusWithinVariant.match('focus-within:text-blue');

    expect(result).toBeDefined();
    expect(result?.input).toBe('text-blue');
  });

  test('debería incluir &:focus-within selector', () => {
    const result = focusWithinVariant.match('focus-within:bg-red');

    expect(result?.selector).toBe('&:focus-within');
  });
});

describe('activeVariant', () => {
  test('debería matchear active: prefix', () => {
    const result = activeVariant.match('active:bg-blue-700');

    expect(result).toBeDefined();
    expect(result?.input).toBe('bg-blue-700');
  });

  test('debería incluir &:active selector', () => {
    const result = activeVariant.match('active:scale-95');

    expect(result?.selector).toBe('&:active');
  });
});

describe('disabledVariant', () => {
  test('debería matchear disabled: prefix', () => {
    const result = disabledVariant.match('disabled:opacity-50');

    expect(result).toBeDefined();
    expect(result?.input).toBe('opacity-50');
  });

  test('debería incluir &:disabled selector', () => {
    const result = disabledVariant.match('disabled:cursor-not-allowed');

    expect(result?.selector).toBe('&:disabled');
  });
});

describe('groupHoverVariant', () => {
  test('debería matchear group-hover: prefix', () => {
    const result = groupHoverVariant.match('group-hover:text-white');

    expect(result).toBeDefined();
    expect(result?.input).toBe('text-white');
  });

  test('debería incluir :merge(.group):hover selector', () => {
    const result = groupHoverVariant.match('group-hover:bg-blue');

    expect(result?.selector).toContain(':merge(.group)');
    expect(result?.selector).toContain(':hover');
  });
});

describe('peerCheckedVariant', () => {
  test('debería matchear peer-checked: prefix', () => {
    const result = peerCheckedVariant.match('peer-checked:bg-blue');

    expect(result).toBeDefined();
    expect(result?.input).toBe('bg-blue');
  });

  test('debería incluir :merge(.peer):checked selector', () => {
    const result = peerCheckedVariant.match('peer-checked:text-white');

    expect(result?.selector).toContain(':merge(.peer)');
    expect(result?.selector).toContain(':checked');
  });
});

describe('stateVariants', () => {
  test('debería incluir todos los state variants', () => {
    expect(stateVariants).toHaveLength(7);
  });

  test('debería incluir hover variant', () => {
    expect(stateVariants).toContain(hoverVariant);
  });

  test('debería incluir focus variant', () => {
    expect(stateVariants).toContain(focusVariant);
  });

  test('debería incluir active variant', () => {
    expect(stateVariants).toContain(activeVariant);
  });

  test('debería incluir disabled variant', () => {
    expect(stateVariants).toContain(disabledVariant);
  });

  test('debería incluir group-hover variant', () => {
    expect(stateVariants).toContain(groupHoverVariant);
  });

  test('debería incluir peer-checked variant', () => {
    expect(stateVariants).toContain(peerCheckedVariant);
  });
});

describe('Variant Stacking', () => {
  test('debería poder combinar responsive con state variants', () => {
    const responsiveVariants = createResponsiveVariants();
    const mdVariant = responsiveVariants[1]; // md

    const result = mdVariant.match('md:hover:bg-blue');

    expect(result).toBeDefined();
    expect(result?.input).toBe('hover:bg-blue');
  });

  test('debería poder combinar dark mode con state variants', () => {
    const result = darkModeVariant.match('dark:hover:bg-white');

    expect(result).toBeDefined();
    expect(result?.input).toBe('hover:bg-white');
  });

  test('debería manejar múltiples variants anidados', () => {
    const result = hoverVariant.match('hover:focus:bg-blue');

    // Focus variant on hover:bg-blue input
    expect(result).toBeUndefined(); // No matchea hover:focus: directamente
  });
});
