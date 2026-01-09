import type { UnoGenerator, UserConfig as UnoConfig, Theme } from '@unocss/core';

/**
 * Strato CSS main configuration options
 */
export interface UserConfig extends Partial<UnoConfig> {
  /**
   * Theme configuration with design tokens
   */
  theme?: Theme;

  /**
   * Custom presets to include
   */
  presets?: any[];

  /**
   * Whether to include default preset
   * @default true
   */
  includeDefaultPreset?: boolean;
}

/**
 * Context object passed through the generation pipeline
 */
export interface StratoContext {
  /**
   * UnoCSS generator instance
   */
  uno: UnoGenerator;

  /**
   * User configuration
   */
  config: UserConfig;
}

/**
 * CSS generation result
 */
export interface GenerateResult {
  /**
   * Generated CSS
   */
  css: string;

  /**
   * List of matched utilities
   */
  matched: string[];

  /**
   * Generation timestamp
   */
  timestamp: number;
}

/**
 * Utility rule definition
 */
export interface Rule {
  /**
   * Rule matcher - can be a string, regex, or function
   */
  matcher: string | RegExp | ((input: string) => boolean);

  /**
   * CSS properties to generate
   */
  body: Record<string, string> | ((match: RegExpMatchArray) => Record<string, string>);

  /**
   * Rule layer
   */
  layer?: string;

  /**
   * Rule variants
   */
  variants?: string[];
}

/**
 * Variant definition
 */
export interface Variant {
  /**
   * Variant matcher function
   */
  match: (input: string) => VariantMatched | undefined;

  /**
   * Variant layer
   */
  layer?: string;
}

/**
 * Result of variant matching
 */
export interface VariantMatched {
  /**
   * Matched input string
   */
  input: string;

  /**
   * Matched utility
   */
  matcher: string;

  /**
   * Selector to apply
   */
  selector?: ((input: string) => string) | string;

  /**
   * Variant layer
   */
  layer?: string;
}

/**
 * Shortcut definition
 */
export type Shortcut = string | string[];

/**
 * Shortcuts map
 */
export interface Shortcuts {
  [name: string]: Shortcut;
}
