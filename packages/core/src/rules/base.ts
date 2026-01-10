import type { Rule } from '../types';
import { toPx, getColor } from '../utils/helpers';
import { isValidSpacing } from '../utils/validators';

/**
 * Base spacing rules (padding, margin, gap)
 */
export const spacingRules: Rule[] = [
  // Padding
  [/^p-?(x|y|t|b|r|l)?-?(.+)$/, ([, direction, value], { theme }) => {
    if (!isValidSpacing(value, (theme as any).spacing || {})) return undefined;
    
    const props = {
      t: 'padding-top',
      b: 'padding-bottom',
      l: 'padding-left',
      r: 'padding-right',
      x: ['padding-left', 'padding-right'],
      y: ['padding-top', 'padding-bottom']
    };
    const prop = direction ? props[direction as keyof typeof props] : 'padding';
    const finalValue = (theme as any).spacing?.[value] || toPx(value);

    if (Array.isArray(prop)) {
      const result: any = {};
      prop.forEach(p => result[p] = finalValue);
      return result;
    }

    return {
      [prop as string]: finalValue
    };
  }],

  // Margin
  [/^m-?(x|y|t|b|r|l)?-?(.+)$/, ([, direction, value], { theme }) => {
    if (!isValidSpacing(value, (theme as any).spacing || {})) return undefined;

    const props = {
      t: 'margin-top',
      b: 'margin-bottom',
      l: 'margin-left',
      r: 'margin-right',
      x: ['margin-left', 'margin-right'],
      y: ['margin-top', 'margin-bottom']
    };
    const prop = direction ? props[direction as keyof typeof props] : 'margin';
    const finalValue = (theme as any).spacing?.[value] || toPx(value);

    if (Array.isArray(prop)) {
      const result: any = {};
      prop.forEach(p => result[p] = finalValue);
      return result;
    }

    return {
      [prop as string]: finalValue
    };
  }],

  // Gap
  [/^gap-?(.+)$/, ([, value], { theme }) => {
    if (!isValidSpacing(value, (theme as any).spacing || {})) return undefined;
    return {
      'gap': (theme as any).spacing?.[value] || toPx(value)
    };
  }],
  [/^gap-(x|y)-?(.+)$/, ([, direction, value], { theme }) => {
    if (!isValidSpacing(value, (theme as any).spacing || {})) return undefined;
    return {
      [`column-gap`]: direction === 'x' ? ((theme as any).spacing?.[value] || toPx(value)) : undefined,
      [`row-gap`]: direction === 'y' ? ((theme as any).spacing?.[value] || toPx(value)) : undefined
    };
  }],

  // Space between (for flex/grid gap)
  [/^space-?(x|y)?-?(.+)$/, ([, direction, value], { theme }) => {
    if (!isValidSpacing(value, (theme as any).spacing || {})) return undefined;
    return {
      [`gap${direction || ''}`]: (theme as any).spacing?.[value] || toPx(value)
    };
  }]
];

/**
 * Base layout rules (display, position, overflow)
 */
export const layoutRules: Rule[] = [
  // Display
  ['block', { display: 'block' }],
  ['inline-block', { display: 'inline-block' }],
  ['inline', { display: 'inline' }],
  ['flex', { display: 'flex' }],
  ['inline-flex', { display: 'inline-flex' }],
  ['grid', { display: 'grid' }],
  ['inline-grid', { display: 'inline-grid' }],
  ['hidden', { display: 'none' }],

  // Position
  ['static', { position: 'static' }],
  ['fixed', { position: 'fixed' }],
  ['absolute', { position: 'absolute' }],
  ['relative', { position: 'relative' }],
  ['sticky', { position: 'sticky' }],

  // Overflow
  ['overflow-auto', { overflow: 'auto' }],
  ['overflow-hidden', { overflow: 'hidden' }],
  ['overflow-visible', { overflow: 'visible' }],
  ['overflow-scroll', { overflow: 'scroll' }],
  ['overflow-x-auto', { 'overflow-x': 'auto' }],
  ['overflow-y-auto', { 'overflow-y': 'auto' }]
];

/**
 * Base color rules (text, background, border)
 */
export const colorRules: Rule[] = [
  // Text color
  [/^text-(.+)$/, ([, color], { theme }) => {
    const value = getColor(color, theme);
    if (!value) return undefined;
    return { color: value };
  }],

  // Background color
  [/^bg-(.+)$/, ([, color], { theme }) => {
    const value = getColor(color, theme);
    if (!value) return undefined;
    return { 'background-color': value };
  }],

  // Border color
  [/^border-(.+)$/, ([, color], { theme }) => {
    const value = getColor(color, theme);
    if (!value) return undefined;
    return { 'border-color': value };
  }]
];

/**
 * Base typography rules (font-size, font-weight, line-height, text-align)
 */
export const typographyRules: Rule[] = [
  // Font size
  [/^text-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|8xl|9xl)$/, ([, size], { theme }) => {
    const fontSize = (theme as any).fontSize?.[size];
    if (fontSize) {
      if (Array.isArray(fontSize)) {
        const [sizeValue, options] = fontSize;
        const styles: any = { 'font-size': sizeValue };
        if (options?.lineHeight) {
          styles['line-height'] = options.lineHeight;
        }
        return styles;
      }
      return { 'font-size': fontSize };
    }
  }],

  // Font weight
  [/^font-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)$/, ([, weight], { theme }) => {
    const fontWeight = (theme as any).fontWeight?.[weight];
    if (fontWeight) {
      return { 'font-weight': fontWeight };
    }
  }],

  // Line height
  [/^leading-(none|tight|snug|normal|relaxed|loose)$/, ([, height], { theme }) => {
    const lineHeight = (theme as any).lineHeight?.[height];
    if (lineHeight) {
      return { 'line-height': lineHeight };
    }
  }],

  // Text align
  ['text-left', { 'text-align': 'left' }],
  ['text-center', { 'text-align': 'center' }],
  ['text-right', { 'text-align': 'right' }],
  ['text-justify', { 'text-align': 'justify' }],

  // Text decoration
  ['underline', { 'text-decoration': 'underline' }],
  ['line-through', { 'text-decoration': 'line-through' }],
  ['no-underline', { 'text-decoration': 'none' }]
];

/**
 * Base border rules (border-width, border-radius)
 */
export const borderRules: Rule[] = [
  // Border width
  ['border', { 'border-width': '1px', 'border-style': 'solid' }],
  ['border-0', { 'border-width': '0' }],
  ['border-2', { 'border-width': '2px', 'border-style': 'solid' }],
  ['border-4', { 'border-width': '4px', 'border-style': 'solid' }],
  ['border-8', { 'border-width': '8px', 'border-style': 'solid' }],

  // Border radius
  [/^rounded-?(none|sm|md|lg|xl|2xl|3xl|full)?$/, ([, size], { theme }) => {
    const value = (theme as any).borderRadius?.[size || 'DEFAULT'];
    if (value) {
      return { 'border-radius': value };
    }
  }]
];

/**
 * Base flexbox rules
 */
export const flexboxRules: Rule[] = [
  // Flex direction
  ['flex-row', { 'flex-direction': 'row' }],
  ['flex-row-reverse', { 'flex-direction': 'row-reverse' }],
  ['flex-col', { 'flex-direction': 'column' }],
  ['flex-col-reverse', { 'flex-direction': 'column-reverse' }],

  // Flex wrap
  ['flex-wrap', { 'flex-wrap': 'wrap' }],
  ['flex-nowrap', { 'flex-wrap': 'nowrap' }],
  ['flex-wrap-reverse', { 'flex-wrap': 'wrap-reverse' }],

  // Justify content
  ['justify-start', { 'justify-content': 'flex-start' }],
  ['justify-end', { 'justify-content': 'flex-end' }],
  ['justify-center', { 'justify-content': 'center' }],
  ['justify-between', { 'justify-content': 'space-between' }],
  ['justify-around', { 'justify-content': 'space-around' }],
  ['justify-evenly', { 'justify-content': 'space-evenly' }],

  // Align items
  ['items-start', { 'align-items': 'flex-start' }],
  ['items-end', { 'align-items': 'flex-end' }],
  ['items-center', { 'align-items': 'center' }],
  ['items-baseline', { 'align-items': 'baseline' }],
  ['items-stretch', { 'align-items': 'stretch' }],

  // Align self
  ['self-auto', { 'align-self': 'auto' }],
  ['self-start', { 'align-self': 'flex-start' }],
  ['self-end', { 'align-self': 'flex-end' }],
  ['self-center', { 'align-self': 'center' }],
  ['self-stretch', { 'align-self': 'stretch' }],

  // Flex grow/shrink
  ['flex-1', { flex: '1 1 0%' }],
  ['flex-auto', { flex: '1 1 auto' }],
  ['flex-initial', { flex: '0 1 auto' }],
  ['flex-none', { flex: 'none' }]
];

/**
 * Base grid rules
 */
export const gridRules: Rule[] = [
  // Grid template columns
  [/^grid-cols-(\d+)$/, ([, cols]) => ({
    'grid-template-columns': `repeat(${cols}, minmax(0, 1fr))`
  })],

  // Grid column
  [/^col-(start|end)-(\d+)$/, ([_, prop, value]) => ({
    [`grid-column-${prop}`]: value
  })],
  ['col-span-full', { 'grid-column': '1 / -1' }],
  ['col-auto', { 'grid-column': 'auto' }],

  // Grid template rows
  [/^grid-rows-(\d+)$/, ([, rows]) => ({
    'grid-template-rows': `repeat(${rows}, minmax(0, 1fr))`
  })],

  // Grid row
  [/^row-(start|end)-(\d+)$/, ([_, prop, value]) => ({
    [`grid-row-${prop}`]: value
  })],
  ['row-span-full', { 'grid-row': '1 / -1' }],
  ['row-auto', { 'grid-row': 'auto' }]
];

/**
 * Base effects rules (shadow, opacity)
 */
export const effectsRules: Rule[] = [
  [/^shadow-?(.*)$/, ([, value], { theme }) => {
    const shadowValue = (theme as any).boxShadow?.[value || 'DEFAULT'] || (theme as any).boxShadow?.[value];
    if (shadowValue) {
      return { 'box-shadow': shadowValue };
    }
    // If it's a specific value not in theme, try to use it directly
    if (value && value.startsWith('[') && value.endsWith(']')) {
      return { 'box-shadow': value.slice(1, -1) };
    }
  }],
  [/^opacity-(.+)$/, ([, value]) => ({
    opacity: parseFloat(value) / 100
  })]
];

/**
 * Base transition rules
 */
export const transitionRules: Rule[] = [
  [/^transition-?(.*)$/, ([, value]) => {
    const props: any = {
      all: 'all',
      none: 'none',
      DEFAULT: 'color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter',
      colors: 'color, background-color, border-color, text-decoration-color, fill, stroke',
      opacity: 'opacity',
      shadow: 'box-shadow',
      transform: 'transform'
    };
    return {
      'transition-property': props[value || 'DEFAULT'] || value,
      'transition-timing-function': 'cubic-bezier(0.4, 0, 0.2, 1)',
      'transition-duration': '150ms'
    };
  }],
  [/^duration-(.+)$/, ([, value]) => ({
    'transition-duration': value.endsWith('ms') ? value : `${value}ms`
  })],
  [/^ease-(linear|in|out|in-out)$/, ([, value]) => {
    const eases: any = {
      linear: 'linear',
      in: 'cubic-bezier(0.4, 0, 1, 1)',
      out: 'cubic-bezier(0, 0, 0.2, 1)',
      'in-out': 'cubic-bezier(0.4, 0, 0.2, 1)'
    };
    return {
      'transition-timing-function': eases[value]
    };
  }]
];

/**
 * All base rules combined
 */
export const baseRules: Rule[] = [
  ...spacingRules,
  ...layoutRules,
  ...colorRules,
  ...typographyRules,
  ...borderRules,
  ...flexboxRules,
  ...gridRules,
  ...effectsRules,
  ...transitionRules
];
