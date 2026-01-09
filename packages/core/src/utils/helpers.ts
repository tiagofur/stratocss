/**
 * Convert value to pixels if numeric
 */
export function toPx(value: string | number): string {
  if (typeof value === 'number') {
    return `${value}px`;
  }
  return value;
}

/**
 * Parse a number with unit suffix
 */
export function parseUnit(value: string): { value: number; unit: string } {
  const match = value.match(/^(-?[\d.]+)(px|rem|em|%)?$/);
  if (!match) {
    return { value: 0, unit: 'px' };
  }
  return {
    value: parseFloat(match[1]),
    unit: match[2] || 'px'
  };
}

/**
 * Convert rem to pixels (assuming 1rem = 16px)
 */
export function remToPx(rem: string | number): string {
  const value = typeof rem === 'number' ? rem : parseFloat(rem);
  return `${value * 16}px`;
}

/**
 * Convert pixels to rem
 */
export function pxToRem(px: string | number): string {
  const value = typeof px === 'number' ? px : parseFloat(px);
  return `${value / 16}rem`;
}

/**
 * Clamp a value between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Generate CSS variable string
 */
export function cssVar(name: string, fallback?: string): string {
  return fallback ? `var(--${name}, ${fallback})` : `var(--${name})`;
}

/**
 * Escape CSS selector special characters
 */
export function escapeSelector(str: string): string {
  return str.replace(/([/:!"#$%&'()*+,.\/;<=>?@[\\\]^`{|}~])/g, '\\$1');
}

/**
 * Merge class names
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * Check if value is a hex color
 */
export function isHexColor(value: string): boolean {
  return /^#([0-9A-Fa-f]{3}){1,2}$/.test(value);
}

/**
 * Convert hex to RGB
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      }
    : null;
}

/**
 * Get color from theme by path
 * Example: getColor('blue-500', theme) => theme.colors.blue[500]
 */
export function getColor(path: string, theme: any): string | undefined {
  const parts = path.split('-');
  let value = theme?.colors;

  for (const part of parts) {
    value = value?.[part];
    if (value === undefined) {
      return undefined;
    }
  }

  return value;
}
