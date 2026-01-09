import type { Rule } from '@strato-css/core';

/**
 * Backdrop filter utilities
 * Includes: blur, brightness, contrast, grayscale, hue-rotate, invert, saturate, sepia
 */

export const backdropFilterRules: Rule[] = [
  // Backdrop blur utilities
  {
    matcher: 'backdrop-blur-none',
    body: { 'backdrop-filter': 'blur(0)' }
  },
  {
    matcher: 'backdrop-blur-sm',
    body: { 'backdrop-filter': 'blur(4px)' }
  },
  {
    matcher: 'backdrop-blur',
    body: { 'backdrop-filter': 'blur(8px)' }
  },
  {
    matcher: 'backdrop-blur-md',
    body: { 'backdrop-filter': 'blur(12px)' }
  },
  {
    matcher: 'backdrop-blur-lg',
    body: { 'backdrop-filter': 'blur(16px)' }
  },
  {
    matcher: 'backdrop-blur-xl',
    body: { 'backdrop-filter': 'blur(24px)' }
  },
  {
    matcher: 'backdrop-blur-2xl',
    body: { 'backdrop-filter': 'blur(40px)' }
  },
  {
    matcher: 'backdrop-blur-3xl',
    body: { 'backdrop-filter': 'blur(64px)' }
  },
  [/^backdrop-blur-\[(.+)\]$/, ([, value]) => ({ 'backdrop-filter': `blur(${value})` })],

  // Backdrop brightness utilities
  {
    matcher: 'backdrop-brightness-0',
    body: { 'backdrop-filter': 'brightness(0)' }
  },
  {
    matcher: 'backdrop-brightness-50',
    body: { 'backdrop-filter': 'brightness(0.5)' }
  },
  {
    matcher: 'backdrop-brightness-75',
    body: { 'backdrop-filter': 'brightness(0.75)' }
  },
  {
    matcher: 'backdrop-brightness-90',
    body: { 'backdrop-filter': 'brightness(0.9)' }
  },
  {
    matcher: 'backdrop-brightness-95',
    body: { 'backdrop-filter': 'brightness(0.95)' }
  },
  {
    matcher: 'backdrop-brightness-100',
    body: { 'backdrop-filter': 'brightness(1)' }
  },
  {
    matcher: 'backdrop-brightness-105',
    body: { 'backdrop-filter': 'brightness(1.05)' }
  },
  {
    matcher: 'backdrop-brightness-110',
    body: { 'backdrop-filter': 'brightness(1.1)' }
  },
  {
    matcher: 'backdrop-brightness-125',
    body: { 'backdrop-filter': 'brightness(1.25)' }
  },
  {
    matcher: 'backdrop-brightness-150',
    body: { 'backdrop-filter': 'brightness(1.5)' }
  },
  {
    matcher: 'backdrop-brightness-200',
    body: { 'backdrop-filter': 'brightness(2)' }
  },
  [/^backdrop-brightness-\[(.+)\]$/, ([, value]) => ({ 'backdrop-filter': `brightness(${value})` })],

  // Backdrop contrast utilities
  {
    matcher: 'backdrop-contrast-0',
    body: { 'backdrop-filter': 'contrast(0)' }
  },
  {
    matcher: 'backdrop-contrast-50',
    body: { 'backdrop-filter': 'contrast(0.5)' }
  },
  {
    matcher: 'backdrop-contrast-75',
    body: { 'backdrop-filter': 'contrast(0.75)' }
  },
  {
    matcher: 'backdrop-contrast-100',
    body: { 'backdrop-filter': 'contrast(1)' }
  },
  {
    matcher: 'backdrop-contrast-125',
    body: { 'backdrop-filter': 'contrast(1.25)' }
  },
  {
    matcher: 'backdrop-contrast-150',
    body: { 'backdrop-filter': 'contrast(1.5)' }
  },
  {
    matcher: 'backdrop-contrast-200',
    body: { 'backdrop-filter': 'contrast(2)' }
  },
  [/^backdrop-contrast-\[(.+)\]$/, ([, value]) => ({ 'backdrop-filter': `contrast(${value})` })],

  // Backdrop grayscale utilities
  {
    matcher: 'backdrop-grayscale-0',
    body: { 'backdrop-filter': 'grayscale(0)' }
  },
  {
    matcher: 'backdrop-grayscale',
    body: { 'backdrop-filter': 'grayscale(1)' }
  },
  [/^backdrop-grayscale-\[(.+)\]$/, ([, value]) => ({ 'backdrop-filter': `grayscale(${value})` })],

  // Backdrop hue-rotate utilities
  {
    matcher: 'backdrop-hue-rotate-0',
    body: { 'backdrop-filter': 'hue-rotate(0deg)' }
  },
  {
    matcher: 'backdrop-hue-rotate-15',
    body: { 'backdrop-filter': 'hue-rotate(15deg)' }
  },
  {
    matcher: 'backdrop-hue-rotate-30',
    body: { 'backdrop-filter': 'hue-rotate(30deg)' }
  },
  {
    matcher: 'backdrop-hue-rotate-60',
    body: { 'backdrop-filter': 'hue-rotate(60deg)' }
  },
  {
    matcher: 'backdrop-hue-rotate-90',
    body: { 'backdrop-filter': 'hue-rotate(90deg)' }
  },
  {
    matcher: 'backdrop-hue-rotate-180',
    body: { 'backdrop-filter': 'hue-rotate(180deg)' }
  },
  [/^backdrop-hue-rotate-\[(.+)\]$/, ([, value]) => ({ 'backdrop-filter': `hue-rotate(${value})` })],

  // Backdrop invert utilities
  {
    matcher: 'backdrop-invert-0',
    body: { 'backdrop-filter': 'invert(0)' }
  },
  {
    matcher: 'backdrop-invert',
    body: { 'backdrop-filter': 'invert(1)' }
  },
  [/^backdrop-invert-\[(.+)\]$/, ([, value]) => ({ 'backdrop-filter': `invert(${value})` })],

  // Backdrop saturate utilities
  {
    matcher: 'backdrop-saturate-0',
    body: { 'backdrop-filter': 'saturate(0)' }
  },
  {
    matcher: 'backdrop-saturate-50',
    body: { 'backdrop-filter': 'saturate(0.5)' }
  },
  {
    matcher: 'backdrop-saturate-100',
    body: { 'backdrop-filter': 'saturate(1)' }
  },
  {
    matcher: 'backdrop-saturate-150',
    body: { 'backdrop-filter': 'saturate(1.5)' }
  },
  {
    matcher: 'backdrop-saturate-200',
    body: { 'backdrop-filter': 'saturate(2)' }
  },
  [/^backdrop-saturate-\[(.+)\]$/, ([, value]) => ({ 'backdrop-filter': `saturate(${value})` })],

  // Backdrop sepia utilities
  {
    matcher: 'backdrop-sepia-0',
    body: { 'backdrop-filter': 'sepia(0)' }
  },
  {
    matcher: 'backdrop-sepia',
    body: { 'backdrop-filter': 'sepia(1)' }
  },
  [/^backdrop-sepia-\[(.+)\]$/, ([, value]) => ({ 'backdrop-filter': `sepia(${value})` })],

  // Backdrop filter none utility
  {
    matcher: 'backdrop-filter-none',
    body: { 'backdrop-filter': 'none' }
  }
];
