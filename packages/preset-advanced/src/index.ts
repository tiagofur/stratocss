import type { Preset, PresetOptions } from '@strato-css/core';
import { animationRules, keyframes } from './rules/animations';
import { backdropFilterRules } from './rules/backdrop';
import { transformRules } from './rules/transforms';
import { tableRules } from './rules/tables';

export interface PresetAdvancedOptions extends PresetOptions {}

/**
 * Advanced preset for Strato CSS
 * Provides animation utilities, transform utilities, backdrop filters, and table utilities
 */
export default function presetAdvanced(options: PresetAdvancedOptions = {}): Preset {
  return {
    name: '@strato-css/preset-advanced',
    options,
    rules: [
      // Animation utilities
      ...animationRules,

      // Backdrop filter utilities
      ...backdropFilterRules,

      // Transform utilities
      ...transformRules,

      // Table utilities
      ...tableRules
    ],
    keyframes
  };
}

export { animationRules, backdropFilterRules, transformRules, tableRules, keyframes };
