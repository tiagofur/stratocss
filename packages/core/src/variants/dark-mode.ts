import type { Variant } from '../types';

/**
 * Dark mode variant
 * Example: dark:text-white
 */
export const darkModeVariant: Variant = (input: string) => {
  if (input.startsWith('dark:')) {
    return {
      matcher: input.slice(5),
      selector: (s: string) => `@media (prefers-color-scheme: dark) { ${s} }`
    };
  }
};

/**
 * Class-based dark mode variant
 * Requires .dark class on parent
 * Example: dark:text-white
 */
export const darkModeClassVariant: Variant = (input: string) => {
  if (input.startsWith('dark:')) {
    return {
      matcher: input.slice(5),
      selector: (s: string) => `.dark ${s}`
    };
  }
};
