import type { App, Directive, Plugin } from 'vue';
import { createGenerator, type UserConfig, type Theme } from '@strato-css/core';

interface StratoVueOptions extends UserConfig {}

let globalGenerator: ReturnType<typeof createGenerator> | null = null;
let globalConfig: UserConfig = {};

/**
 * v-strato directive
 *
 * Apply Strato CSS utility classes to elements.
 *
 * @example
 * ```vue
 * <div v-strato="'p-4 bg-white'">Content</div>
 * <div v-strato="['p-4', isActive && 'bg-primary']">Content</div>
 * ```
 */
const StratoDirective: Directive<HTMLElement, string | string[]> = {
  mounted(el, binding) {
    applyClasses(el, binding.value);
  },
  updated(el, binding) {
    applyClasses(el, binding.value);
  }
};

function applyClasses(el: HTMLElement, value: string | string[] | undefined) {
  if (!value) {
    el.className = '';
    return;
  }

  const classes = typeof value === 'string' ? value : value.filter(Boolean).join(' ');
  el.className = classes;
}

/**
 * useStrato composable
 *
 * Generate CSS classes from utility strings.
 *
 * @example
 * ```ts
 * const classes = useStrato('p-4 bg-white rounded');
 * ```
 */
export function useStrato(
  utilities: string | string[] | ReturnType<typeof import('vue')['ref']> | ReturnType<typeof import('vue')['computed']>
): ReturnType<typeof import('vue')['ref'<string>> {
  // Import Vue functions dynamically to avoid dependency issues
  const { ref, computed, unref } = require('vue');

  if (typeof utilities === 'string') {
    return ref(utilities);
  }

  if (Array.isArray(utilities)) {
    return ref(utilities.filter(Boolean).join(' '));
  }

  // Handle ref or computed
  return computed(() => {
    const value = unref(utilities);

    if (typeof value === 'string') {
      return value;
    }

    if (Array.isArray(value)) {
      return value.filter(Boolean).join(' ');
    }

    return '';
  });
}

/**
 * useStratoTheme composable
 *
 * Access the Strato CSS theme.
 *
 * @example
 * ```ts
 * const theme = useStratoTheme();
 * console.log(theme.value.colors.primary);
 * ```
 */
export function useStratoTheme(): ReturnType<typeof import('vue')['ref'<Theme>> {
  // Import Vue functions dynamically
  const { ref } = require('vue');

  // Return theme from global generator
  // @ts-ignore
  const theme = globalGenerator?.context?.config?.theme || {};

  return ref(theme);
}

/**
 * Strato CSS Vue plugin
 *
 * @example
 * ```ts
 * import { createApp } from 'vue';
 * import { StratoPlugin } from '@strato-css/vue';
 *
 * const app = createApp(App);
 * app.use(StratoPlugin, {
 *   theme: {
 *     colors: { primary: '#3b82f6' }
 *   }
 * });
 * ```
 */
export const StratoPlugin: Plugin = {
  install(app: App, options: StratoVueOptions = {}) {
    // Store global config
    globalConfig = options;

    // Create global generator
    globalGenerator = createGenerator(options);

    // Register directive
    app.directive('strato', StratoDirective);

    // Provide generator and config to child components
    app.provide('stratoGenerator', globalGenerator);
    app.provide('stratoConfig', globalConfig);
  }
};

export { StratoDirective as vStrato };
export type { StratoVueOptions };
