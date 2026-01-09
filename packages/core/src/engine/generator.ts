import { createGenerator as createUnoGenerator, UserConfig as UnoConfig } from '@unocss/core';
import type { GenerateResult, StratoContext, UserConfig } from '../types';
import { defaultTheme } from '../themes';

/**
 * Create Strato CSS generator
 *
 * @param config - User configuration
 * @returns Generator instance with methods for CSS generation
 *
 * @example
 * ```typescript
 * const generator = createGenerator({
 *   theme: {
 *     colors: {
 *       primary: '#3b82f6'
 *     }
 *   }
 * });
 *
 * const result = await generator.generate('text-primary bg-white');
 * console.log(result.css);
 * ```
 */
export function createGenerator(userConfig: UserConfig = {}): StratoGenerator {
  // Merge user config with defaults
  const config: UnoConfig = {
    ...userConfig,
    theme: {
      ...defaultTheme,
      ...userConfig.theme
    }
  };

  // Create UnoCSS generator
  const uno = createUnoGenerator(config);

  // Return generator interface
  return {
    generate,
    generateFromString,
    context: {
      uno,
      config: userConfig
    }
  };

  /**
   * Generate CSS from utility classes
   */
  async function generate(
    input: string | string[],
    options?: { minify?: boolean; scope?: string }
  ): Promise<GenerateResult> {
    const inputStr = Array.isArray(input) ? input.join(' ') : input;

    // Generate CSS using UnoCSS
    const result = await uno.generate(inputStr, {
      preflights: false,
      minify: options?.minify ?? false,
      scope: options?.scope
    });

    return {
      css: result.css,
      matched: result.matched,
      timestamp: Date.now()
    };
  }

  /**
   * Generate CSS from string content
   * Scans the string for utility classes and generates CSS
   */
  async function generateFromString(
    content: string,
    options?: { minify?: boolean }
  ): Promise<GenerateResult> {
    const result = await uno.generate('', {
      preflights: false,
      minify: options?.minify ?? false,
      scope: undefined
    });

    // Extract utility classes from content
    const classRegex = /\bclass=["']([^"']+)["']/gi;
    const classes: string[] = [];
    let match;

    while ((match = classRegex.exec(content)) !== null) {
      classes.push(...match[1].trim().split(/\s+/));
    }

    // Generate CSS from found classes
    if (classes.length > 0) {
      return generate(classes, options);
    }

    return {
      css: result.css,
      matched: result.matched,
      timestamp: Date.now()
    };
  }
}

/**
 * Strato CSS generator interface
 */
export interface StratoGenerator {
  /**
   * Generator context
   */
  context: StratoContext;

  /**
   * Generate CSS from utility classes
   *
   * @param input - Utility class(es) to generate
   * @param options - Generation options
   * @returns Generated CSS and metadata
   */
  generate(input: string | string[], options?: { minify?: boolean; scope?: string }): Promise<GenerateResult>;

  /**
   * Generate CSS from string content
   *
   * @param content - HTML/string content to scan for classes
   * @param options - Generation options
   * @returns Generated CSS and metadata
   */
  generateFromString(content: string, options?: { minify?: boolean }): Promise<GenerateResult>;
}
