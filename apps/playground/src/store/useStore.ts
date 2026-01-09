import { create } from 'zustand';
import { createGenerator } from '@strato-css/core';

export interface PlaygroundState {
  // Editor content
  html: string;
  css: string;
  js: string;
  config: string;

  // Generated output
  generatedCSS: string;

  // UI state
  theme: 'light' | 'dark';

  // Actions
  setHtml: (html: string) => void;
  setCss: (css: string) => void;
  setJs: (js: string) => void;
  setConfig: (config: string) => void;
  setGeneratedCSS: (css: string) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  reset: () => void;

  // Generate CSS
  generateCSS: () => Promise<void>;

  // URL state
  loadFromHash: () => void;
  saveToHash: () => void;
}

const defaultHtml = `<div class="flex items-center justify-center min-h-screen bg-gray-100">
  <div class="bg-white rounded-lg shadow-lg p-8 max-w-md">
    <h1 class="text-3xl font-bold text-gray-900 mb-4">
      Hello, Strato CSS!
    </h1>
    <p class="text-gray-600 mb-6">
      Start editing to see the magic happen.
    </p>
    <button class="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
      Get Started
    </button>
  </div>
</div>`;

const defaultCss = ``;

const defaultJs = ``;

const defaultConfig = `export default {
  presets: [
    require('@strato-css/preset-base')
  ],
  theme: {
    colors: {
      primary: '#3b82f6',
    }
  }
};`;

export const useStore = create<PlaygroundState>((set, get) => ({
  html: defaultHtml,
  css: defaultCss,
  js: defaultJs,
  config: defaultConfig,
  generatedCSS: '',
  theme: 'light',

  setHtml: (html) => set({ html }),
  setCss: (css) => set({ css }),
  setJs: (js) => set({ js }),
  setConfig: (config) => set({ config }),
  setGeneratedCSS: (generatedCSS) => set({ generatedCSS }),
  setTheme: (theme) => set({ theme }),

  reset: () => set({
    html: defaultHtml,
    css: defaultCss,
    js: defaultJs,
    config: defaultConfig,
    generatedCSS: '',
  }),

  generateCSS: async () => {
    const { html, css, config } = get();

    try {
      // Parse config
      let userConfig = {};
      try {
        // Safe eval for config
        const configFn = new Function('require', `return ${config}`);
        userConfig = configFn(() => ({ '@strato-css/preset-base': {} }));
      } catch (e) {
        console.warn('Config parse error, using defaults:', e);
      }

      // Create generator
      const generator = createGenerator(userConfig);

      // Generate from HTML
      const result = await generator.generateFromString(html);

      // Combine with custom CSS
      const fullCSS = result.css + (css ? `\n/* Custom CSS */\n${css}` : '');

      set({ generatedCSS: fullCSS });
    } catch (error) {
      console.error('CSS generation error:', error);
      set({ generatedCSS: `/* Error: ${error} */` });
    }
  },

  loadFromHash: () => {
    if (typeof window === 'undefined') return;

    const hash = window.location.hash.slice(1);
    if (!hash) return;

    try {
      const decompressed = atob(decodeURIComponent(hash));
      const data = JSON.parse(decompressed);

      if (data.html) set({ html: data.html });
      if (data.css) set({ css: data.css });
      if (data.js) set({ js: data.js });
      if (data.config) set({ config: data.config });
    } catch (e) {
      console.warn('Failed to load from hash:', e);
    }
  },

  saveToHash: () => {
    if (typeof window === 'undefined') return;

    const { html, css, js, config } = get();

    const data = { html, css, js, config };
    const compressed = btoa(JSON.stringify(data));
    const hash = `#${compressed}`;

    window.history.replaceState(null, '', hash);
  },
}));
