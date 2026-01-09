import type { Action } from 'svelte/action';
import { createGenerator, type UserConfig } from '@strato-css/core';

/**
 * strato action
 *
 * Apply Strato CSS utility classes to elements.
 *
 * @example
 * ```svelte
 * <script>
 *   import { strato } from '@strato-css/svelte';
 *   let classes = 'p-4 bg-white';
 * </script>
 *
 * <div use:strato={classes}>Content</div>
 * ```
 */
export const strato: Action<HTMLElement, string> = (node, utilities) => {
  // Apply initial classes
  updateClasses(node, utilities);

  return {
    update(newUtilities) {
      updateClasses(node, newUtilities);
    }
  };
};

function updateClasses(node: HTMLElement, utilities: string | undefined) {
  if (!utilities) {
    node.className = '';
    return;
  }

  node.className = utilities;
}

/**
 * useStrato function
 *
 * Generate CSS classes from utility strings.
 *
 * @example
 * ```ts
 * const classes = useStrato('p-4 bg-white rounded');
 * ```
 */
export function useStrato(utilities: string | string[]): string {
  if (Array.isArray(utilities)) {
    return utilities.filter(Boolean).join(' ');
  }

  return utilities;
}

/**
 * Create a Strato CSS generator
 *
 * @example
 * ```ts
 * import { createStratoGenerator } from '@strato-css/svelte';
 *
 * const generator = createStratoGenerator({
 *   theme: {
 *     colors: { primary: '#3b82f6' }
 *   }
 * });
 * ```
 */
export function createStratoGenerator(config?: UserConfig) {
  return createGenerator(config);
}

export { createGenerator };
export type { UserConfig };
