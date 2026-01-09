/**
 * Check if value is a valid CSS length
 */
export function isLength(value: string): boolean {
  return /^(-?[\d.]+)(px|rem|em|ex|%|in|cm|mm|pt|pc|vh|vw|vmin|vmax|ch|deg|rad|turn|s|ms)?$/.test(
    value
  );
}

/**
 * Check if value is a valid number
 */
export function isNumber(value: string): boolean {
  return /^-?[\d.]+$/.test(value);
}

/**
 * Check if value is a valid percentage
 */
export function isPercentage(value: string): boolean {
  return /^-?[\d.]+%$/.test(value);
}

/**
 * Check if value is a valid integer
 */
export function isInteger(value: string): boolean {
  return /^-?\d+$/.test(value);
}

/**
 * Check if class name contains arbitrary value
 * Example: text-[14px] contains arbitrary value [14px]
 */
export function hasArbitraryValue(className: string): boolean {
  return /\[.+\]/.test(className);
}

/**
 * Extract arbitrary value from class name
 * Example: text-[14px] => 14px
 */
export function extractArbitraryValue(className: string): string | null {
  const match = className.match(/\[(.+)\]/);
  return match ? match[1] : null;
}

/**
 * Validate breakpoint name
 */
export function isValidBreakpoint(name: string, breakpoints: Record<string, string>): boolean {
  return Object.keys(breakpoints).includes(name);
}

/**
 * Validate color name
 */
export function isValidColor(name: string, colors: Record<string, any>): boolean {
  return Object.keys(colors).includes(name);
}

/**
 * Validate spacing value
 */
export function isValidSpacing(value: string, spacing: Record<string, string>): boolean {
  return Object.keys(spacing).includes(value) || isLength(value);
}
