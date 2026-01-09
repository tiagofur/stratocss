import type { Rule } from '../types';
import { toPx, getColor } from '../utils/helpers';

/**
 * Base spacing rules (padding, margin, gap)
 */
export const spacingRules: Rule[] = [
  // Padding
  [/^p-?(x|y|t|b|r|l)?-?(.+)$/, ([, direction, value]) => {
    const props = {
      t: 'padding-top',
      b: 'padding-bottom',
      l: 'padding-left',
      r: 'padding-right',
      x: ['padding-left', 'padding-right'],
      y: ['padding-top', 'padding-bottom']
    };
    const prop = direction ? props[direction as keyof typeof props] : 'padding';
    return {
      [prop as string]: toPx(value)
    };
  }],

  // Margin
  [/^m-?(x|y|t|b|r|l)?-?(.+)$/, ([, direction, value]) => {
    const props = {
      t: 'margin-top',
      b: 'margin-bottom',
      l: 'margin-left',
      r: 'margin-right',
      x: ['margin-left', 'margin-right'],
      y: ['margin-top', 'margin-bottom']
    };
    const prop = direction ? props[direction as keyof typeof props] : 'margin';
    return {
      [prop as string]: toPx(value)
    };
  }],

  // Space between (for flex/grid gap)
  [/^space-?(x|y)?-?(.+)$/, ([, direction, value]) => {
    return {
      [`gap${direction || ''}`]: toPx(value)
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
  [/^text-(.+)$/, ([, color]) => ({
    color: getColor(color, { colors: {} }) || color
  })],

  // Background color
  [/^bg-(.+)$/, ([, color]) => ({
    'background-color': getColor(color, { colors: {} }) || color
  })],

  // Border color
  [/^border-(.+)$/, ([, color]) => ({
    'border-color': getColor(color, { colors: {} }) || color
  })]
];

/**
 * Base typography rules (font-size, font-weight, line-height, text-align)
 */
export const typographyRules: Rule[] = [
  // Font size
  [/^text-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|8xl|9xl)$/, ([, size]) => {
    return {
      'font-size': `var(--font-size-${size}, ${size})`
    };
  }],

  // Font weight
  [/^font-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)$/, ([, weight]) => {
    const weights: Record<string, string> = {
      thin: '100',
      extralight: '200',
      light: '300',
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800',
      black: '900'
    };
    return {
      'font-weight': weights[weight]
    };
  }],

  // Line height
  [/^leading-(none|tight|snug|normal|relaxed|loose)$/, ([, height]) => {
    const heights: Record<string, string> = {
      none: '1',
      tight: '1.25',
      snug: '1.375',
      normal: '1.5',
      relaxed: '1.625',
      loose: '2'
    };
    return {
      'line-height': heights[height]
    };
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
  [/^rounded-(none|sm|md|lg|xl|2xl|3xl|full)$/, ([, size]) => {
    const sizes: Record<string, string> = {
      none: '0',
      sm: '0.125rem',
      md: '0.375rem',
      lg: '0.5rem',
      xl: '0.75rem',
      '2xl': '1rem',
      '3xl': '1.5rem',
      full: '9999px'
    };
    return {
      'border-radius': sizes[size]
    };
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
 * All base rules combined
 */
export const baseRules: Rule[] = [
  ...spacingRules,
  ...layoutRules,
  ...colorRules,
  ...typographyRules,
  ...borderRules,
  ...flexboxRules,
  ...gridRules
];
