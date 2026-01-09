import type { Preset } from '@unocss/core';
import { baseRules } from '@strato-css/core';
import { commonShortcuts } from '@strato-css/core';
import { defaultTheme } from '@strato-css/core';
import {
  createResponsiveVariants,
  darkModeVariant,
  stateVariants
} from '@strato-css/core';

/**
 * Base preset for Strato CSS
 *
 * Provides Tailwind-compatible utilities including:
 * - Spacing (padding, margin, gap)
 * - Layout (display, position, flex, grid)
 * - Colors (text, background, border)
 * - Typography (font-size, font-weight, line-height)
 * - Borders (border-width, border-radius)
 * - Responsive variants (sm:, md:, lg:, xl:, 2xl:)
 * - Dark mode variant (dark:)
 * - State variants (hover:, focus:, active:, etc.)
 * - Common shortcuts (btn, card, input, etc.)
 */
export default function presetBase(): Preset {
  return {
    name: '@strato-css/preset-base',
    theme: defaultTheme as any,
    rules: baseRules as any,
    shortcuts: commonShortcuts as any,
    variants: [
      ...createResponsiveVariants(),
      darkModeVariant,
      ...stateVariants
    ] as any
  };
}
