import type { Accessor } from 'solid-js';
import { createGenerator, type UserConfig, type Theme } from '@strato-css/core';

/**
 * useStrato hook
 *
 * Generate CSS classes from utility strings or functions.
 *
 * @example
 * ```tsx
 * const classes = useStrato('p-4 bg-white rounded');
 * return <div class={classes()}>Content</div>;
 * ```
 *
 * With reactive accessors:
 * ```tsx
 * const classes = useStrato(() => [
 *   'p-4',
 *   isActive() && 'bg-primary'
 * ]);
 * ```
 */
export function useStrato(
  utilities: string | string[] | Accessor<string | string[]>
): Accessor<string> {
  if (typeof utilities === 'string') {
    // Return a constant accessor
    return () => utilities;
  }

  if (Array.isArray(utilities)) {
    const result = utilities.filter(Boolean).join(' ');
    return () => result;
  }

  // It's an Accessor<string | string[]>
  return () => {
    const value = utilities();

    if (typeof value === 'string') {
      return value;
    }

    if (Array.isArray(value)) {
      return value.filter(Boolean).join(' ');
    }

    return '';
  };
}

/**
 * useStratoTheme hook
 *
 * Access the Strato CSS theme.
 *
 * @example
 * ```tsx
 * const theme = useStratoTheme();
 * return <div style={{ color: theme().colors.primary }}>Themed</div>;
 * ```
 */
export function useStratoTheme(): Accessor<Theme> {
  // Return default theme
  // In production, this would be connected to a context/provider
  return () => ({}) as Theme;
}

/**
 * strato directive
 *
 * Apply Strato CSS utilities using Solid's use: directive.
 *
 * @example
 * ```tsx
 * <div use:strato="p-4 bg-white rounded">Content</div>
 * ```
 */
export function strato(element: HTMLElement, value:Accessor<string> | string) {
  const applyClasses = (classes:string) => {
    element.className = classes;
  };

  // Apply initial value
  if (typeof value === 'string') {
    applyClasses(value);
  } else {
    applyClasses(value());
  }

  // Return cleanup function
  return {
    // Solid will call this with the new value when it changes
    effect: (fn: () => void) => {
      // This is handled by Solid's reactivity system
      // The directive will be re-run when dependencies change
      fn();
    }
  };
}

/**
 * Create a Strato CSS generator
 *
 * @example
 * ```tsx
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
export type { UserConfig, Theme };
