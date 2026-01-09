import type { Compiler, WebpackPluginInstance } from 'webpack';
import type { UserConfig as StratoConfig } from '@strato-css/core';
import { createGenerator } from '@strato-css/core';
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';

export interface StratoWebpackOptions extends StratoConfig {
  /**
   * Output CSS file path
   * @default 'strato.css'
   */
  outDir?: string;

  /**
   * Output CSS file name
   * @default 'strato.css'
   */
  filename?: string;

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
 * Strato CSS Webpack plugin
 *
 * @example
 * ```js
 * const StratoCSS = require('@strato-css/webpack');
 *
 * module.exports = {
 *   plugins: [new StratoCSS()]
 * };
 * ```
 */
class StratoWebpackPlugin implements WebpackPluginInstance {
  private options: Required<Omit<StratoWebpackOptions, 'theme' | 'rules' | 'shortcuts' | 'presets'>> & StratoWebpackOptions;
  private generator: ReturnType<typeof createGenerator>;

  constructor(options: StratoWebpackOptions = {}) {
    this.options = {
      outDir: options.outDir || '.',
      filename: options.filename || 'strato.css',
      enabled: options.enabled !== false,
      include: options.include || ['src/**/*.{html,js,ts,jsx,tsx,vue,svelte}'],
      exclude: options.exclude || ['node_modules', 'dist', 'build'],
      minify: options.minify || false,
      ...options
    };

    // Create generator with Strato config
    const { outDir, filename, enabled, include, exclude, minify, ...stratoConfig } = this.options;
    this.generator = createGenerator(stratoConfig);
  }

  apply(compiler: Compiler) {
    const pluginName = 'StratoCSSWebpackPlugin';

    compiler.hooks.thisCompilation.tap(pluginName, (compilation) => {
      compilation.hooks.processAssets.tapAsync(
        {
          name: pluginName,
          stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_ADDITIONS
        },
        async (_assets, callback) => {
          try {
            if (!this.options.enabled) {
              callback();
              return;
            }

            // Generate CSS
            const result = await this.generator.generateFromFiles(
              this.options.include,
              this.options.exclude
            );

            // Create output directory if it doesn't exist
            const outputPath = join(compiler.options.output?.path || '', this.options.outDir);
            if (!existsSync(outputPath)) {
              mkdirSync(outputPath, { recursive: true });
            }

            // Write CSS file
            const cssFilePath = join(outputPath, this.options.filename);
            writeFileSync(cssFilePath, result.css);

            // Add to compilation assets
            if (compilation.emitAsset) {
              compilation.emitAsset(this.options.filename, new compiler.webpack.sources.RawSource(result.css));
            }

            callback();
          } catch (error) {
            compilation.errors.push(
              new compiler.webpack.WebpackError(`StratoCSSWebpackPlugin error: ${error}`)
            );
            callback();
          }
        }
      );
    });

    // Watch mode support
    compiler.hooks.watchRun.tapAsync(pluginName, (_compiler, callback) => {
      if (!this.options.enabled) {
        callback();
        return;
      }

      // Trigger regeneration in watch mode
      this.generator.generateFromFiles(this.options.include, this.options.exclude).then(() => {
        callback();
      }).catch((error) => {
        _compiler.warnings?.push(new Error(`StratoCSSWebpackPlugin watch error: ${error}`));
        callback();
      });
    });
  }
}

export default StratoWebpackPlugin;

export { StratoWebpackPlugin, createGenerator };
export type { StratoWebpackOptions, StratoConfig };
