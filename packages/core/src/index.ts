/**
 * Strato CSS - Core Engine
 *
 * Professional CSS framework built on UnoCSS
 */

// Core generator
export { createGenerator } from './engine/generator';
export type { StratoGenerator } from './engine/generator';

// Types
export type {
  UserConfig,
  StratoContext,
  GenerateResult,
  Rule,
  Variant,
  Shortcut,
  Shortcuts,
  Theme,
  Preset,
  PresetOptions
} from './types';

// Themes
export { defaultTheme } from './themes';

// Built-in Rules & Shortcuts
export { baseRules, spacingRules } from './rules/base';
export { commonShortcuts } from './shortcuts/common';

// Variants
export {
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
} from './variants';

// Helpers
export {
  toPx,
  parseUnit,
  remToPx,
  pxToRem,
  clamp,
  cssVar,
  escapeSelector,
  cn,
  isHexColor,
  hexToRgb,
  getColor
} from './utils/helpers';

// Validators
export {
  isLength,
  isNumber,
  isPercentage,
  isInteger,
  hasArbitraryValue,
  extractArbitraryValue,
  isValidBreakpoint,
  isValidColor,
  isValidSpacing
} from './utils/validators';

// Constants
export {
  VERSION,
  DEFAULT_LAYERS,
  DEFAULT_BREAKPOINTS,
  DEFAULT_SPACING,
  DEFAULT_COLORS,
  DEFAULT_FONT_SIZES
} from './constants';

// Re-export UnoCSS types for convenience
export type { UserConfig as UnoUserConfig } from '@unocss/core';
