import type { Plugin, UserConfig } from 'vite';
import type { UserConfig as StratoConfig } from '@strato-css/core';
import { createGenerator } from '@strato-css/core';

export interface StratoViteOptions extends StratoConfig {
  /**
   * Enable/disable the plugin
   * @default true
   */
  enabled?: boolean;

  /**
   * Inject CSS into head
   * @default true
   */
  inject?: boolean;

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
}

/**
 * Strato CSS Vite plugin
 *
 * @example
 * ```ts
 * import { defineConfig } from 'vite';
 * import strato from '@strato-css/vite';
 *
 * export default defineConfig({
 *   plugins: [strato()]
 * });
 * ```
 */
export default function strato(options: StratoViteOptions = {}): Plugin {
  const {
    enabled = true,
    inject = true,
    include = ['src/**/*.{html,js,ts,jsx,tsx,vue,svelte}'],
    exclude = ['node_modules', 'dist', 'build'],
    ...stratoConfig
  } = options;

  if (!enabled) {
    return {
      name: '@strato-css/vite',
      apply: 'serve',
      enforce: 'pre',
      transform(_code, _id) {
        return null;
      }
    };
  }

  const generator = createGenerator(stratoConfig);
  const virtualModuleId = 'virtual:strato-css';
  const resolvedVirtualModuleId = '\0' + virtualModuleId;

  return {
    name: '@strato-css/vite',

    // Run before other plugins
    enforce: 'pre',

    // Configure Vite resolve
    config(config: UserConfig) {
      return {
        resolve: {
          alias: {
            ...config.resolve?.alias,
            [virtualModuleId]: resolvedVirtualModuleId
          }
        }
      };
    },

    // Resolve virtual module
    resolveId(id) {
      if (id === virtualModuleId) {
        return resolvedVirtualModuleId;
      }
    },

    // Load virtual module
    async load(id) {
      if (id === resolvedVirtualModuleId) {
        // Generate CSS from scanned files
        const result = await generator.generateFromFiles(include, exclude);

        // Return the CSS as a module
        return `
          const css = ${JSON.stringify(result.css)};
          const style = document.createElement('style');
          style.textContent = css;
          document.head.appendChild(style);

          export default css;
        `;
      }
    },

    // Transform files to extract classes
    async transform(code, id) {
      // Skip virtual modules and node_modules
      if (id.includes('node_modules') || id.startsWith('\0')) {
        return null;
      }

      // Check if file should be processed
      const shouldProcess =
        (id.match(/\.(html|js|ts|jsx|tsx|vue|svelte)$/) && !id.match(/node_modules/));

      if (!shouldProcess) {
        return null;
      }

      // Generate CSS from the file
      const result = await generator.generateFromString(code);

      if (result.matched.length === 0) {
        return null;
      }

      // Inject the CSS import if enabled
      if (inject) {
        const importStatement = `import '${virtualModuleId}';`;

        // Add import to the file
        if (code.includes('import ') || code.includes('export ')) {
          return {
            code: importStatement + '\n' + code,
            map: null
          };
        } else {
          return {
            code: importStatement + '\n' + code,
            map: null
          };
        }
      }

      return null;
    },

    // Handle HMR
    handleHotUpdate({ file, server }) {
      // Check if file should trigger CSS regeneration
      const shouldProcess =
        (file.match(/\.(html|js|ts|jsx|tsx|vue|svelte)$/) && !file.match(/node_modules/));

      if (shouldProcess) {
        // Invalidate the virtual module
        const module = server.moduleGraph.getModuleById(resolvedVirtualModuleId);
        if (module) {
          server.moduleGraph.invalidateModule(module);
        }

        // Send HMR update
        server.ws.send({
          type: 'full-reload',
          path: '*'
        });
      }
    }
  };
}

export { strato as default, createGenerator };
export type { StratoViteOptions, StratoConfig };
