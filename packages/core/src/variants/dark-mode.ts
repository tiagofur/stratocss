import type { Variant } from '../types';

/**
 * Dark mode variant
 * Example: dark:text-white
 */
export const darkModeVariant: Variant = {
  match: (input: string) => {
    if (input.startsWith('dark:')) {
      return {
        input: input.slice(5),
        matcher: input,
        selector: '@media (prefers-color-scheme: dark)',
        layer: 'utilities'
      };
    }
  }
};

/**
 * Class-based dark mode variant
 * Requires .dark class on parent
 * Example: dark:text-white
 */
export const darkModeClassVariant: Variant = {
  match: (input: string) => {
    if (input.startsWith('dark:')) {
      return {
        input: input.slice(5),
        matcher: input,
        selector: '.dark &',
        layer: 'utilities'
      };
    }
  }
};
