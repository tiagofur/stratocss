import { createGenerator as createUnoGenerator, UserConfig as UnoConfig } from '@unocss/core';
import fg from 'fast-glob';
import fs from 'node:fs/promises';
import type { GenerateResult, StratoContext, UserConfig } from '../types';
import { defaultTheme } from '../themes';
import { baseRules, spacingRules, effectsRules, transitionRules } from '../rules/base';
import { commonShortcuts } from '../shortcuts/common';
import { stateVariants, createResponsiveVariants, darkModeVariant } from '../variants';

/**
 * Create Strato CSS generator
 *
 * @param config - User configuration
 * @returns Generator instance with methods for CSS generation
 */
export function createGenerator(userConfig: UserConfig = {}): StratoGenerator {
  // Merge user config with defaults
  const config: UnoConfig = {
    rules: [...baseRules, ...spacingRules, ...effectsRules, ...transitionRules],
    shortcuts: commonShortcuts,
    variants: [
      ...stateVariants,
      ...createResponsiveVariants(userConfig.theme?.breakpoints || defaultTheme.breakpoints),
      darkModeVariant
    ],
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
    generateFromFiles,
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
      matched: Array.from(result.matched),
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
    // Generate CSS using UnoCSS extractor (passing whole content)
    const result = await uno.generate(content, {
      preflights: false,
      minify: options?.minify ?? false
    });

    return {
      css: result.css,
      matched: Array.from(result.matched),
      timestamp: Date.now()
    };
  }

  /**
   * Generate CSS from files matching glob patterns
   */
  async function generateFromFiles(
    patterns: string | string[],
    exclude: string | string[] = []
  ): Promise<GenerateResult> {
    const files = await fg(patterns, {
      ignore: Array.isArray(exclude) ? exclude : [exclude],
      absolute: true
    });

    console.log(`[strato:core] Found ${files.length} files matching patterns`);

    const contents = await Promise.all(
      files.map(async (file) => {
        try {
          return await fs.readFile(file, 'utf-8');
        } catch (error) {
          console.error(`[strato:core] Error reading file ${file}:`, error);
          return '';
        }
      })
    );

    // Scan all file contents for classes and generate CSS
    const allContent = contents.join(' ');
    return generateFromString(allContent);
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

  /**
   * Generate CSS from files matching glob patterns
   *
   * @param patterns - Glob patterns for files to scan
   * @param exclude - Glob patterns for files to exclude
   * @returns Generated CSS and metadata
   */
  generateFromFiles(patterns: string | string[], exclude?: string | string[]): Promise<GenerateResult>;
}
