import type {
  UnoGenerator,
  UserConfig as UnoConfig,
  Preset as UnoPreset,
  Rule as UnoRule,
  StaticRule as UnoStaticRule,
  DynamicRule as UnoDynamicRule,
  Shortcut as UnoShortcut
} from '@unocss/core';

export type Theme = Record<string, any>;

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
 * Preset definition
 */
export type Preset<T extends object = object> = UnoPreset<T>;

/**
 * Preset options
 */
export type PresetOptions = Record<string, any>;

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
export type Rule<T extends object = object> = UnoRule<T>;
export type StaticRule = UnoStaticRule;
export type DynamicRule<T extends object = object> = UnoDynamicRule<T>;

/**
 * Variant definition
 */
export type Variant = any;

/**
 * Shortcut definition
 */
export type Shortcut = UnoShortcut;

/**
 * Shortcuts map
 */
export interface Shortcuts {
  [name: string]: Shortcut;
}
