import type { Plugin, ResolvedConfig } from 'vite';
import type { UserConfig as StratoConfig } from '@strato-css/core';
import { createGenerator } from '@strato-css/core';
import path from 'node:path';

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
 */
export default function strato(options: StratoViteOptions = {}): Plugin {
  const {
    enabled = true,
    inject = true,
    include = ['src/**/*.{html,js,ts,jsx,tsx,vue,svelte,astro}'],
    exclude = ['node_modules', 'dist', 'build', '.astro', '.github'],
    ...stratoConfig
  } = options;

  if (!enabled) {
    return {
      name: '@strato-css/vite',
      apply: 'serve',
      enforce: 'pre'
    };
  }

  const generator = createGenerator(stratoConfig);
  const VIRTUAL_ID = 'virtual:strato.css';
  const RESOLVED_VIRTUAL_ID = '\0' + VIRTUAL_ID + '.css';
  let viteConfig: ResolvedConfig;
  let generatedCss = '';

  // Generate CSS on init
  const generateCss = async () => {
    const root = viteConfig ? viteConfig.root : process.cwd();
    const normalizePath = (p: string) => p.replace(/\\/g, '/');
    const absoluteInclude = include.map(p => {
      const joined = path.isAbsolute(p) ? p : path.resolve(root, p);
      return normalizePath(joined);
    });
    const result = await generator.generateFromFiles(absoluteInclude, exclude);
    generatedCss = result.css;
    console.log(`[strato:vite] Generated CSS length: ${result.css.length}`);
    return result.css;
  };

  return {
    name: '@strato-css/vite',
    enforce: 'pre',

    configResolved(config) {
      viteConfig = config;
      // Generate CSS initially when config is resolved
      generateCss();
    },

    transformIndexHtml: {
      enforce: 'pre',
      async transform(html) {
        // If CSS not generated yet, generate it now
        if (inject && !generatedCss) {
          await generateCss();
        }

        if (inject && generatedCss) {
          // Inject CSS into head
          return html.replace(
            '</head>',
            `  <style data-strato-css>${generatedCss}</style>\n</head>`
          );
        }
        return html;
      },
    },

    resolveId(id) {
      if (id === VIRTUAL_ID || id === `/${VIRTUAL_ID}` || id.startsWith(VIRTUAL_ID + '?')) {
        return RESOLVED_VIRTUAL_ID;
      }
      return null;
    },

    async load(id) {
      if (id === RESOLVED_VIRTUAL_ID) {
        // Resolve absolute paths for scanning
        const root = viteConfig ? viteConfig.root : process.cwd();

        // Fast-glob needs forward slashes even on Windows
        const normalizePath = (p: string) => p.replace(/\\/g, '/');
        const absoluteInclude = include.map(p => {
          const joined = path.isAbsolute(p) ? p : path.resolve(root, p);
          return normalizePath(joined);
        });

        // Generate CSS from scanned files
        const result = await generator.generateFromFiles(absoluteInclude, exclude);

        console.log(`[strato:vite] Generated CSS length: ${result.css.length}`);

        // Return JavaScript that injects the CSS
        return {
          code: `if (typeof document !== 'undefined') {
            const style = document.createElement('style');
            style.textContent = ${JSON.stringify(result.css)};
            document.head.appendChild(style);
          }`,
          map: null
        };
      }
      return null;
    },

    // Handle HMR
    async handleHotUpdate({ file, server }) {
      const isRelevant = /\.(html|js|ts|jsx|tsx|vue|svelte|astro)$/.test(file);
      if (isRelevant) {
        // Regenerate CSS
        await generateCss();

        // Invalidate virtual module
        const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_ID);
        if (mod) {
          server.moduleGraph.invalidateModule(mod);
        }

        // Force reload to ensure the injected CSS is updated
        server.ws.send({
          type: 'full-reload',
          path: '*'
        });
      }
    }
  };
}

export { createGenerator };
export type { StratoConfig };
