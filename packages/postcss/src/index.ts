import type { Plugin } from 'postcss';
import type { UserConfig as StratoConfig } from '@strato-css/core';
import { createGenerator } from '@strato-css/core';

export interface StratoPostcssOptions extends StratoConfig {
  /**
   * Enable/disable the plugin
   * @default true
   */
  enabled?: boolean;

  /**
   * Include paths for scanning
   * @default ['src/**/*.{html,js,ts,jsx,tsx,vue,svelte}']
   */
  include?: string[];

  /**
   * Exclude paths from scanning
   * @default ['node_modules', 'dist', 'build']
   */
  exclude?: string[];

  /**
   * Minify output CSS
   * @default false
   */
  minify?: boolean;
}

/**
 * Strato CSS PostCSS plugin
 *
 * @example
 * ```js
 * module.exports = {
 *   plugins: {
 *     '@strato-css/postcss': {}
 *   }
 * };
 * ```
 */
export default function stratoPostcss(options: StratoPostcssOptions = {}): Plugin {
  const {
    enabled = true,
    include = ['src/**/*.{html,js,ts,jsx,tsx,vue,svelte}'],
    exclude = ['node_modules', 'dist', 'build'],
    minify = false,
    ...stratoConfig
  } = options;

  if (!enabled) {
    return {
      postcssPlugin: '@strato-css/postcss',
      Once(root, { result }) {
        // Plugin disabled, do nothing
      }
    };
  }

  const generator = createGenerator(stratoConfig);

  return {
    postcssPlugin: '@strato-css/postcss',

    async Once(root, { result }) {
      try {
        // Generate CSS from files
        const cssResult = await generator.generateFromFiles(include, exclude);

        // Parse the generated CSS and append to root
        const { parse } = await import('postcss');
        const generatedRoot = parse(cssResult.css, { from: result.opts.from });

        // Append all rules from generated CSS
        root.append(generatedRoot.nodes);
      } catch (error) {
        result.warn(`StratoCSS PostCSS plugin error: ${error}`);
      }
    },

    async Declaration(decl) {
      // Process declarations that might contain utility classes
      // This is useful for things like content: 'p-4 m-2';
      if (decl.prop === 'content' || decl.prop === 'class') {
        try {
          const value = decl.value;

          // Extract classes from the value
          const classMatch = value.match(/['"]([^'"]+)['"]/);
          if (classMatch) {
            const classes = classMatch[1];
            const result = await generator.generate(classes);

            // If we generated CSS for these classes, we could inject it
            // For now, we'll leave this as a placeholder for future enhancements
          }
        } catch (error) {
          // Silently ignore errors in declaration processing
        }
      }
    }
  };
}

// Export for PostCSS plugin detection
stratoPostcss.postcss = true;

export { stratoPostcss as default, createGenerator };
export type { StratoPostcssOptions, StratoConfig };
