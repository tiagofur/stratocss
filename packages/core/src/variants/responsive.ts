import type { Variant } from '../types';
import { DEFAULT_BREAKPOINTS } from '../constants';

/**
 * Create responsive variants for breakpoints
 * Example: md:, lg:, xl:
 */
export function createResponsiveVariants(breakpoints = DEFAULT_BREAKPOINTS): Variant[] {
  return Object.entries(breakpoints).map(([point, size]) => ({
    match: (input: string) => {
      if (input.startsWith(`${point}:`)) {
        return {
          input: input.slice(point.length + 1),
          matcher: input,
          selector: `@media (min-width: ${size})`,
          layer: 'utilities'
        };
      }
    }
  }));
}
