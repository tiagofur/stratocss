import React, { createContext, useContext, useMemo, useCallback, type ReactNode } from 'react';
import { createGenerator, type UserConfig, type Theme } from '@strato-css/core';

interface StratoContextValue {
  generator: ReturnType<typeof createGenerator>;
  config: UserConfig;
}

const StratoContext = createContext<StratoContextValue | null>(null);

interface StratoProviderProps {
  children: ReactNode;
  config?: UserConfig;
}

/**
 * Strato CSS Provider
 *
 * Provides Strato CSS configuration to all child components.
 *
 * @example
 * ```tsx
 * <StratoProvider theme={{ colors: { primary: '#3b82f6' }}}>
 *   <App />
 * </StratoProvider>
 * ```
 */
export function StratoProvider({ children, config = {} }: StratoProviderProps) {
  const generator = useMemo(() => createGenerator(config), [config]);

  const value = useMemo(
    () => ({
      generator,
      config
    }),
    [generator, config]
  );

  return <StratoContext.Provider value={value}>{children}</StratoContext.Provider>;
}

/**
 * Hook to access the Strato CSS generator and configuration
 */
function useStratoContext() {
  const context = useContext(StratoContext);

  if (!context) {
    // Return default generator if no provider
    return {
      generator: createGenerator(),
      config: {}
    };
  }

  return context;
}

/**
 * Generate CSS classes from utility strings
 *
 * @example
 * ```tsx
 * const classes = useStrato('p-4 bg-white rounded');
 * return <div className={classes}>Hello</div>;
 * ```
 */
export function useStrato(
  utilities: string | string[] | undefined
): string {
  const { generator } = useStratoContext();

  const utilitiesArray = useMemo(
    () => (typeof utilities === 'string' ? utilities.split(' ') : utilities || []),
    [utilities]
  );

  const result = useMemo(
    () => {
      if (!utilitiesArray.length) return '';

      return utilitiesArray.join(' ');
    },
    [utilitiesArray]
  );

  return result;
}

/**
 * Access the Strato CSS theme
 *
 * @example
 * ```tsx
 * const theme = useStratoTheme();
 * return <div style={{ color: theme.colors.primary }}>Hello</div>;
 * ```
 */
export function useStratoTheme(): Theme {
  const { generator } = useStratoContext();

  // Return default theme from generator
  // @ts-ignore - accessing internal property
  const theme = generator.context?.config?.theme || {};

  return theme as Theme;
}

/**
 * Generate inline styles from utility strings
 *
 * @example
 * ```tsx
 * const style = useStratoStyle('p-4 m-2 bg-white');
 * return <div style={style}>Hello</div>;
 * ```
 */
export function useStratoStyle(
  utilities: string | string[] | undefined
): React.CSSProperties {
  const { generator } = useStratoContext();

  const utilitiesArray = useMemo(
    () => (typeof utilities === 'string' ? utilities.split(' ') : utilities || []),
    [utilities]
  );

  const styles = useMemo(() => {
    if (!utilitiesArray.length) return {};

    // Generate CSS and parse into inline styles
    // This is a simplified version - in production you'd want more sophisticated parsing
    const styles: React.CSSProperties = {};

    // Common utility mappings
    utilitiesArray.forEach(util => {
      // Padding
      const pMatch = util.match(/^p-(\d+)$/);
      if (pMatch) {
        const spacing = ['0', '1', '2', '4', '8', '16'];
        styles.padding = `${spacing[parseInt(pMatch[1])] || pMatch[1]}px`;
      }

      // Margin
      const mMatch = util.match(/^m-(\d+)$/);
      if (mMatch) {
        const spacing = ['0', '1', '2', '4', '8', '16'];
        styles.margin = `${spacing[parseInt(mMatch[1])] || mMatch[1]}px`;
      }

      // Background color
      if (util.startsWith('bg-')) {
        const color = util.replace('bg-', '');
        if (color === 'white') styles.backgroundColor = '#ffffff';
        if (color === 'black') styles.backgroundColor = '#000000';
      }

      // Text color
      if (util.startsWith('text-') && !util.includes('size')) {
        const color = util.replace('text-', '');
        if (color === 'white') styles.color = '#ffffff';
        if (color === 'black') styles.color = '#000000';
      }

      // Display
      if (util === 'flex') styles.display = 'flex';
      if (util === 'grid') styles.display = 'grid';
      if (util === 'block') styles.display = 'block';
      if (util === 'hidden') styles.display = 'none';

      // Flex
      if (util === 'items-center') styles.alignItems = 'center';
      if (util === 'justify-center') styles.justifyContent = 'center';
      if (util === 'justify-between') styles.justifyContent = 'space-between';

      // Rounded
      if (util === 'rounded') styles.borderRadius = '0.25rem';
      if (util === 'rounded-lg') styles.borderRadius = '0.5rem';
      if (util === 'rounded-full') styles.borderRadius = '9999px';
    });

    return styles;
  }, [utilitiesArray, generator]);

  return styles;
}

/**
 * Combine multiple class names
 *
 * @example
 * ```tsx
 * const classes = useStratoClasses('p-4', isActive && 'bg-primary', 'rounded');
 * return <div className={classes}>Hello</div>;
 * ```
 */
export function useStratoClasses(
  ...classes: (string | undefined | null | false)[[]
): string {
  const result = useMemo(
    () => classes.filter(Boolean).join(' '),
    [classes]
  );

  return result;
}

export { StratoContext, useStratoContext };
