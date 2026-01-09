import type { Rule } from '@strato-css/core';

/**
 * Table utilities
 * Includes: table layout, border collapse, caption side, and display types
 */

export const tableRules: Rule[] = [
  // Table layout utilities
  {
    matcher: 'table-auto',
    body: { 'table-layout': 'auto' }
  },
  {
    matcher: 'table-fixed',
    body: { 'table-layout': 'fixed' }
  },

  // Border collapse utilities
  {
    matcher: 'border-collapse',
    body: { 'border-collapse': 'collapse' }
  },
  {
    matcher: 'border-separate',
    body: { 'border-collapse': 'separate' }
  },

  // Caption side utilities
  {
    matcher: 'caption-top',
    body: { 'caption-side': 'top' }
  },
  {
    matcher: 'caption-bottom',
    body: { 'caption-side': 'bottom' }
  },

  // Table display utilities
  {
    matcher: 'table',
    body: { display: 'table' }
  },
  {
    matcher: 'table-caption',
    body: { display: 'table-caption' }
  },
  {
    matcher: 'table-cell',
    body: { display: 'table-cell' }
  },
  {
    matcher: 'table-column',
    body: { display: 'table-column' }
  },
  {
    matcher: 'table-column-group',
    body: { display: 'table-column-group' }
  },
  {
    matcher: 'table-footer-group',
    body: { display: 'table-footer-group' }
  },
  {
    matcher: 'table-header-group',
    body: { display: 'table-header-group' }
  },
  {
    matcher: 'table-row',
    body: { display: 'table-row' }
  },
  {
    matcher: 'table-row-group',
    body: { display: 'table-row-group' }
  },

  // Border spacing utilities (for border-separate)
  {
    matcher: 'border-spacing-0',
    body: { 'border-spacing': '0px' }
  },
  {
    matcher: 'border-spacing-px',
    body: { 'border-spacing': '1px' }
  },
  {
    matcher: 'border-spacing-0.5',
    body: { 'border-spacing': '0.125rem' }
  },
  {
    matcher: 'border-spacing-1',
    body: { 'border-spacing': '0.25rem' }
  },
  {
    matcher: 'border-spacing-1.5',
    body: { 'border-spacing': '0.375rem' }
  },
  {
    matcher: 'border-spacing-2',
    body: { 'border-spacing': '0.5rem' }
  },
  {
    matcher: 'border-spacing-2.5',
    body: { 'border-spacing': '0.625rem' }
  },
  {
    matcher: 'border-spacing-3',
    body: { 'border-spacing': '0.75rem' }
  },
  {
    matcher: 'border-spacing-3.5',
    body: { 'border-spacing': '0.875rem' }
  },
  {
    matcher: 'border-spacing-4',
    body: { 'border-spacing': '1rem' }
  },
  {
    matcher: 'border-spacing-5',
    body: { 'border-spacing': '1.25rem' }
  },
  {
    matcher: 'border-spacing-6',
    body: { 'border-spacing': '1.5rem' }
  },
  {
    matcher: 'border-spacing-7',
    body: { 'border-spacing': '1.75rem' }
  },
  {
    matcher: 'border-spacing-8',
    body: { 'border-spacing': '2rem' }
  },
  {
    matcher: 'border-spacing-9',
    body: { 'border-spacing': '2.25rem' }
  },
  {
    matcher: 'border-spacing-10',
    body: { 'border-spacing': '2.5rem' }
  },
  {
    matcher: 'border-spacing-11',
    body: { 'border-spacing': '2.75rem' }
  },
  {
    matcher: 'border-spacing-12',
    body: { 'border-spacing': '3rem' }
  },
  {
    matcher: 'border-spacing-14',
    body: { 'border-spacing': '3.5rem' }
  },
  {
    matcher: 'border-spacing-16',
    body: { 'border-spacing': '4rem' }
  },
  {
    matcher: 'border-spacing-20',
    body: { 'border-spacing': '5rem' }
  },
  {
    matcher: 'border-spacing-24',
    body: { 'border-spacing': '6rem' }
  },
  {
    matcher: 'border-spacing-28',
    body: { 'border-spacing': '7rem' }
  },
  {
    matcher: 'border-spacing-32',
    body: { 'border-spacing': '8rem' }
  },
  {
    matcher: 'border-spacing-36',
    body: { 'border-spacing': '9rem' }
  },
  {
    matcher: 'border-spacing-40',
    body: { 'border-spacing': '10rem' }
  },
  {
    matcher: 'border-spacing-44',
    body: { 'border-spacing': '11rem' }
  },
  {
    matcher: 'border-spacing-48',
    body: { 'border-spacing': '12rem' }
  },
  {
    matcher: 'border-spacing-52',
    body: { 'border-spacing': '13rem' }
  },
  {
    matcher: 'border-spacing-56',
    body: { 'border-spacing': '14rem' }
  },
  {
    matcher: 'border-spacing-60',
    body: { 'border-spacing': '15rem' }
  },
  {
    matcher: 'border-spacing-64',
    body: { 'border-spacing': '16rem' }
  },
  {
    matcher: 'border-spacing-72',
    body: { 'border-spacing': '18rem' }
  },
  {
    matcher: 'border-spacing-80',
    body: { 'border-spacing': '20rem' }
  },
  {
    matcher: 'border-spacing-96',
    body: { 'border-spacing': '24rem' }
  },
  [/^border-spacing-\[(.+)\]$/, ([, value]) => ({ 'border-spacing': value })],

  // Empty cells utility
  {
    matcher: 'empty-cells-visible',
    body: { 'empty-cells': 'show' }
  },
  {
    matcher: 'empty-cells-hidden',
    body: { 'empty-cells': 'hide' }
  }
];
