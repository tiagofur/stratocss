import type { Variant } from '../types';
import { DEFAULT_BREAKPOINTS } from '../constants';

/**
 * Create responsive variants for breakpoints
 * Example: md:, lg:, xl:
 */
export function createResponsiveVariants(breakpoints = DEFAULT_BREAKPOINTS): Variant[] {
  return Object.entries(breakpoints).map(([point, size]) => {
    return (input: string) => {
      if (input.startsWith(`${point}:`)) {
        return {
          matcher: input.slice(point.length + 1),
          handle: (input: any, next: any) => next({
            ...input,
            parent: `${input.parent ? `${input.parent} $$ ` : ''}@media (min-width: ${size})`
          })
        };
      }
    };
  });
}
