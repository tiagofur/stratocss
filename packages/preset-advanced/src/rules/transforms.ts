import type { Rule } from '@strato-css/core';

/**
 * Transform utilities
 * Includes: scale, rotate, translate, skew, transform origin
 */

export const transformRules: Rule[] = [
  // Scale transforms
  {
    matcher: 'scale-0',
    body: { transform: 'scale(0)' }
  },
  {
    matcher: 'scale-50',
    body: { transform: 'scale(0.5)' }
  },
  {
    matcher: 'scale-75',
    body: { transform: 'scale(0.75)' }
  },
  {
    matcher: 'scale-90',
    body: { transform: 'scale(0.9)' }
  },
  {
    matcher: 'scale-95',
    body: { transform: 'scale(0.95)' }
  },
  {
    matcher: 'scale-100',
    body: { transform: 'scale(1)' }
  },
  {
    matcher: 'scale-105',
    body: { transform: 'scale(1.05)' }
  },
  {
    matcher: 'scale-110',
    body: { transform: 'scale(1.1)' }
  },
  {
    matcher: 'scale-125',
    body: { transform: 'scale(1.25)' }
  },
  {
    matcher: 'scale-150',
    body: { transform: 'scale(1.5)' }
  },
  [/^scale-\[(.+)\]$/, ([, value]) => ({ transform: `scale(${value})` })],

  // Scale X axis
  {
    matcher: 'scale-x-0',
    body: { transform: 'scaleX(0)' }
  },
  {
    matcher: 'scale-x-50',
    body: { transform: 'scaleX(0.5)' }
  },
  {
    matcher: 'scale-x-75',
    body: { transform: 'scaleX(0.75)' }
  },
  {
    matcher: 'scale-x-90',
    body: { transform: 'scaleX(0.9)' }
  },
  {
    matcher: 'scale-x-95',
    body: { transform: 'scaleX(0.95)' }
  },
  {
    matcher: 'scale-x-100',
    body: { transform: 'scaleX(1)' }
  },
  {
    matcher: 'scale-x-105',
    body: { transform: 'scaleX(1.05)' }
  },
  {
    matcher: 'scale-x-110',
    body: { transform: 'scaleX(1.1)' }
  },
  {
    matcher: 'scale-x-125',
    body: { transform: 'scaleX(1.25)' }
  },
  {
    matcher: 'scale-x-150',
    body: { transform: 'scaleX(1.5)' }
  },
  [/^scale-x-\[(.+)\]$/, ([, value]) => ({ transform: `scaleX(${value})` })],

  // Scale Y axis
  {
    matcher: 'scale-y-0',
    body: { transform: 'scaleY(0)' }
  },
  {
    matcher: 'scale-y-50',
    body: { transform: 'scaleY(0.5)' }
  },
  {
    matcher: 'scale-y-75',
    body: { transform: 'scaleY(0.75)' }
  },
  {
    matcher: 'scale-y-90',
    body: { transform: 'scaleY(0.9)' }
  },
  {
    matcher: 'scale-y-95',
    body: { transform: 'scaleY(0.95)' }
  },
  {
    matcher: 'scale-y-100',
    body: { transform: 'scaleY(1)' }
  },
  {
    matcher: 'scale-y-105',
    body: { transform: 'scaleY(1.05)' }
  },
  {
    matcher: 'scale-y-110',
    body: { transform: 'scaleY(1.1)' }
  },
  {
    matcher: 'scale-y-125',
    body: { transform: 'scaleY(1.25)' }
  },
  {
    matcher: 'scale-y-150',
    body: { transform: 'scaleY(1.5)' }
  },
  [/^scale-y-\[(.+)\]$/, ([, value]) => ({ transform: `scaleY(${value})` })],

  // Rotate transforms
  {
    matcher: 'rotate-0',
    body: { transform: 'rotate(0deg)' }
  },
  {
    matcher: 'rotate-1',
    body: { transform: 'rotate(1deg)' }
  },
  {
    matcher: 'rotate-2',
    body: { transform: 'rotate(2deg)' }
  },
  {
    matcher: 'rotate-3',
    body: { transform: 'rotate(3deg)' }
  },
  {
    matcher: 'rotate-6',
    body: { transform: 'rotate(6deg)' }
  },
  {
    matcher: 'rotate-12',
    body: { transform: 'rotate(12deg)' }
  },
  {
    matcher: 'rotate-45',
    body: { transform: 'rotate(45deg)' }
  },
  {
    matcher: 'rotate-90',
    body: { transform: 'rotate(90deg)' }
  },
  {
    matcher: 'rotate-180',
    body: { transform: 'rotate(180deg)' }
  },
  // Negative rotations
  {
    matcher: '-rotate-45',
    body: { transform: 'rotate(-45deg)' }
  },
  {
    matcher: '-rotate-90',
    body: { transform: 'rotate(-90deg)' }
  },
  {
    matcher: '-rotate-180',
    body: { transform: 'rotate(-180deg)' }
  },
  [/^rotate-\[(.+)\]$/, ([, value]) => ({ transform: `rotate(${value})` })],
  [/^-rotate-\[(.+)\]$/, ([, value]) => ({ transform: `rotate(-${value})` })],

  // Translate X
  {
    matcher: 'translate-x-0',
    body: { transform: 'translateX(0)' }
  },
  {
    matcher: 'translate-x-px',
    body: { transform: 'translateX(1px)' }
  },
  {
    matcher: 'translate-x-0.5',
    body: { transform: 'translateX(0.125rem)' }
  },
  {
    matcher: 'translate-x-1',
    body: { transform: 'translateX(0.25rem)' }
  },
  {
    matcher: 'translate-x-1.5',
    body: { transform: 'translateX(0.375rem)' }
  },
  {
    matcher: 'translate-x-2',
    body: { transform: 'translateX(0.5rem)' }
  },
  {
    matcher: 'translate-x-2.5',
    body: { transform: 'translateX(0.625rem)' }
  },
  {
    matcher: 'translate-x-3',
    body: { transform: 'translateX(0.75rem)' }
  },
  {
    matcher: 'translate-x-3.5',
    body: { transform: 'translateX(0.875rem)' }
  },
  {
    matcher: 'translate-x-4',
    body: { transform: 'translateX(1rem)' }
  },
  {
    matcher: 'translate-x-5',
    body: { transform: 'translateX(1.25rem)' }
  },
  {
    matcher: 'translate-x-6',
    body: { transform: 'translateX(1.5rem)' }
  },
  {
    matcher: 'translate-x-7',
    body: { transform: 'translateX(1.75rem)' }
  },
  {
    matcher: 'translate-x-8',
    body: { transform: 'translateX(2rem)' }
  },
  {
    matcher: 'translate-x-9',
    body: { transform: 'translateX(2.25rem)' }
  },
  {
    matcher: 'translate-x-10',
    body: { transform: 'translateX(2.5rem)' }
  },
  {
    matcher: 'translate-x-11',
    body: { transform: 'translateX(2.75rem)' }
  },
  {
    matcher: 'translate-x-12',
    body: { transform: 'translateX(3rem)' }
  },
  {
    matcher: 'translate-x-14',
    body: { transform: 'translateX(3.5rem)' }
  },
  {
    matcher: 'translate-x-16',
    body: { transform: 'translateX(4rem)' }
  },
  {
    matcher: 'translate-x-20',
    body: { transform: 'translateX(5rem)' }
  },
  {
    matcher: 'translate-x-24',
    body: { transform: 'translateX(6rem)' }
  },
  {
    matcher: 'translate-x-28',
    body: { transform: 'translateX(7rem)' }
  },
  {
    matcher: 'translate-x-32',
    body: { transform: 'translateX(8rem)' }
  },
  {
    matcher: 'translate-x-36',
    body: { transform: 'translateX(9rem)' }
  },
  {
    matcher: 'translate-x-40',
    body: { transform: 'translateX(10rem)' }
  },
  {
    matcher: 'translate-x-44',
    body: { transform: 'translateX(11rem)' }
  },
  {
    matcher: 'translate-x-48',
    body: { transform: 'translateX(12rem)' }
  },
  {
    matcher: 'translate-x-52',
    body: { transform: 'translateX(13rem)' }
  },
  {
    matcher: 'translate-x-56',
    body: { transform: 'translateX(14rem)' }
  },
  {
    matcher: 'translate-x-60',
    body: { transform: 'translateX(15rem)' }
  },
  {
    matcher: 'translate-x-64',
    body: { transform: 'translateX(16rem)' }
  },
  {
    matcher: 'translate-x-72',
    body: { transform: 'translateX(18rem)' }
  },
  {
    matcher: 'translate-x-80',
    body: { transform: 'translateX(20rem)' }
  },
  {
    matcher: 'translate-x-96',
    body: { transform: 'translateX(24rem)' }
  },
  {
    matcher: 'translate-x-full',
    body: { transform: 'translateX(100%)' }
  },
  // Negative translate X
  {
    matcher: '-translate-x-px',
    body: { transform: 'translateX(-1px)' }
  },
  {
    matcher: '-translate-x-0.5',
    body: { transform: 'translateX(-0.125rem)' }
  },
  {
    matcher: '-translate-x-1',
    body: { transform: 'translateX(-0.25rem)' }
  },
  {
    matcher: '-translate-x-1.5',
    body: { transform: 'translateX(-0.375rem)' }
  },
  {
    matcher: '-translate-x-2',
    body: { transform: 'translateX(-0.5rem)' }
  },
  {
    matcher: '-translate-x-2.5',
    body: { transform: 'translateX(-0.625rem)' }
  },
  {
    matcher: '-translate-x-3',
    body: { transform: 'translateX(-0.75rem)' }
  },
  {
    matcher: '-translate-x-3.5',
    body: { transform: 'translateX(-0.875rem)' }
  },
  {
    matcher: '-translate-x-4',
    body: { transform: 'translateX(-1rem)' }
  },
  {
    matcher: '-translate-x-5',
    body: { transform: 'translateX(-1.25rem)' }
  },
  {
    matcher: '-translate-x-6',
    body: { transform: 'translateX(-1.5rem)' }
  },
  {
    matcher: '-translate-x-7',
    body: { transform: 'translateX(-1.75rem)' }
  },
  {
    matcher: '-translate-x-8',
    body: { transform: 'translateX(-2rem)' }
  },
  {
    matcher: '-translate-x-9',
    body: { transform: 'translateX(-2.25rem)' }
  },
  {
    matcher: '-translate-x-10',
    body: { transform: 'translateX(-2.5rem)' }
  },
  {
    matcher: '-translate-x-11',
    body: { transform: 'translateX(-2.75rem)' }
  },
  {
    matcher: '-translate-x-12',
    body: { transform: 'translateX(-3rem)' }
  },
  {
    matcher: '-translate-x-full',
    body: { transform: 'translateX(-100%)' }
  },
  [/^translate-x-\[(.+)\]$/, ([, value]) => ({ transform: `translateX(${value})` })],
  [/^-translate-x-\[(.+)\]$/, ([, value]) => ({ transform: `translateX(-${value})` })],

  // Translate Y
  {
    matcher: 'translate-y-0',
    body: { transform: 'translateY(0)' }
  },
  {
    matcher: 'translate-y-px',
    body: { transform: 'translateY(1px)' }
  },
  {
    matcher: 'translate-y-0.5',
    body: { transform: 'translateY(0.125rem)' }
  },
  {
    matcher: 'translate-y-1',
    body: { transform: 'translateY(0.25rem)' }
  },
  {
    matcher: 'translate-y-1.5',
    body: { transform: 'translateY(0.375rem)' }
  },
  {
    matcher: 'translate-y-2',
    body: { transform: 'translateY(0.5rem)' }
  },
  {
    matcher: 'translate-y-2.5',
    body: { transform: 'translateY(0.625rem)' }
  },
  {
    matcher: 'translate-y-3',
    body: { transform: 'translateY(0.75rem)' }
  },
  {
    matcher: 'translate-y-3.5',
    body: { transform: 'translateY(0.875rem)' }
  },
  {
    matcher: 'translate-y-4',
    body: { transform: 'translateY(1rem)' }
  },
  {
    matcher: 'translate-y-5',
    body: { transform: 'translateY(1.25rem)' }
  },
  {
    matcher: 'translate-y-6',
    body: { transform: 'translateY(1.5rem)' }
  },
  {
    matcher: 'translate-y-7',
    body: { transform: 'translateY(1.75rem)' }
  },
  {
    matcher: 'translate-y-8',
    body: { transform: 'translateY(2rem)' }
  },
  {
    matcher: 'translate-y-9',
    body: { transform: 'translateY(2.25rem)' }
  },
  {
    matcher: 'translate-y-10',
    body: { transform: 'translateY(2.5rem)' }
  },
  {
    matcher: 'translate-y-11',
    body: { transform: 'translateY(2.75rem)' }
  },
  {
    matcher: 'translate-y-12',
    body: { transform: 'translateY(3rem)' }
  },
  {
    matcher: 'translate-y-14',
    body: { transform: 'translateY(3.5rem)' }
  },
  {
    matcher: 'translate-y-16',
    body: { transform: 'translateY(4rem)' }
  },
  {
    matcher: 'translate-y-20',
    body: { transform: 'translateY(5rem)' }
  },
  {
    matcher: 'translate-y-24',
    body: { transform: 'translateY(6rem)' }
  },
  {
    matcher: 'translate-y-28',
    body: { transform: 'translateY(7rem)' }
  },
  {
    matcher: 'translate-y-32',
    body: { transform: 'translateY(8rem)' }
  },
  {
    matcher: 'translate-y-36',
    body: { transform: 'translateY(9rem)' }
  },
  {
    matcher: 'translate-y-40',
    body: { transform: 'translateY(10rem)' }
  },
  {
    matcher: 'translate-y-44',
    body: { transform: 'translateY(11rem)' }
  },
  {
    matcher: 'translate-y-48',
    body: { transform: 'translateY(12rem)' }
  },
  {
    matcher: 'translate-y-52',
    body: { transform: 'translateY(13rem)' }
  },
  {
    matcher: 'translate-y-56',
    body: { transform: 'translateY(14rem)' }
  },
  {
    matcher: 'translate-y-60',
    body: { transform: 'translateY(15rem)' }
  },
  {
    matcher: 'translate-y-64',
    body: { transform: 'translateY(16rem)' }
  },
  {
    matcher: 'translate-y-72',
    body: { transform: 'translateY(18rem)' }
  },
  {
    matcher: 'translate-y-80',
    body: { transform: 'translateY(20rem)' }
  },
  {
    matcher: 'translate-y-96',
    body: { transform: 'translateY(24rem)' }
  },
  {
    matcher: 'translate-y-full',
    body: { transform: 'translateY(100%)' }
  },
  // Negative translate Y
  {
    matcher: '-translate-y-px',
    body: { transform: 'translateY(-1px)' }
  },
  {
    matcher: '-translate-y-0.5',
    body: { transform: 'translateY(-0.125rem)' }
  },
  {
    matcher: '-translate-y-1',
    body: { transform: 'translateY(-0.25rem)' }
  },
  {
    matcher: '-translate-y-1.5',
    body: { transform: 'translateY(-0.375rem)' }
  },
  {
    matcher: '-translate-y-2',
    body: { transform: 'translateY(-0.5rem)' }
  },
  {
    matcher: '-translate-y-2.5',
    body: { transform: 'translateY(-0.625rem)' }
  },
  {
    matcher: '-translate-y-3',
    body: { transform: 'translateY(-0.75rem)' }
  },
  {
    matcher: '-translate-y-3.5',
    body: { transform: 'translateY(-0.875rem)' }
  },
  {
    matcher: '-translate-y-4',
    body: { transform: 'translateY(-1rem)' }
  },
  {
    matcher: '-translate-y-5',
    body: { transform: 'translateY(-1.25rem)' }
  },
  {
    matcher: '-translate-y-6',
    body: { transform: 'translateY(-1.5rem)' }
  },
  {
    matcher: '-translate-y-7',
    body: { transform: 'translateY(-1.75rem)' }
  },
  {
    matcher: '-translate-y-8',
    body: { transform: 'translateY(-2rem)' }
  },
  {
    matcher: '-translate-y-9',
    body: { transform: 'translateY(-2.25rem)' }
  },
  {
    matcher: '-translate-y-10',
    body: { transform: 'translateY(-2.5rem)' }
  },
  {
    matcher: '-translate-y-11',
    body: { transform: 'translateY(-2.75rem)' }
  },
  {
    matcher: '-translate-y-12',
    body: { transform: 'translateY(-3rem)' }
  },
  {
    matcher: '-translate-y-full',
    body: { transform: 'translateY(-100%)' }
  },
  [/^translate-y-\[(.+)\]$/, ([, value]) => ({ transform: `translateY(${value})` })],
  [/^-translate-y-\[(.+)\]$/, ([, value]) => ({ transform: `translateY(-${value})` })],

  // Skew X
  {
    matcher: 'skew-x-0',
    body: { transform: 'skewX(0deg)' }
  },
  {
    matcher: 'skew-x-1',
    body: { transform: 'skewX(1deg)' }
  },
  {
    matcher: 'skew-x-2',
    body: { transform: 'skewX(2deg)' }
  },
  {
    matcher: 'skew-x-3',
    body: { transform: 'skewX(3deg)' }
  },
  {
    matcher: 'skew-x-6',
    body: { transform: 'skewX(6deg)' }
  },
  {
    matcher: 'skew-x-12',
    body: { transform: 'skewX(12deg)' }
  },
  // Negative skew X
  {
    matcher: '-skew-x-1',
    body: { transform: 'skewX(-1deg)' }
  },
  {
    matcher: '-skew-x-2',
    body: { transform: 'skewX(-2deg)' }
  },
  {
    matcher: '-skew-x-3',
    body: { transform: 'skewX(-3deg)' }
  },
  {
    matcher: '-skew-x-6',
    body: { transform: 'skewX(-6deg)' }
  },
  {
    matcher: '-skew-x-12',
    body: { transform: 'skewX(-12deg)' }
  },
  [/^skew-x-\[(.+)\]$/, ([, value]) => ({ transform: `skewX(${value})` })],
  [/^-skew-x-\[(.+)\]$/, ([, value]) => ({ transform: `skewX(-${value})` })],

  // Skew Y
  {
    matcher: 'skew-y-0',
    body: { transform: 'skewY(0deg)' }
  },
  {
    matcher: 'skew-y-1',
    body: { transform: 'skewY(1deg)' }
  },
  {
    matcher: 'skew-y-2',
    body: { transform: 'skewY(2deg)' }
  },
  {
    matcher: 'skew-y-3',
    body: { transform: 'skewY(3deg)' }
  },
  {
    matcher: 'skew-y-6',
    body: { transform: 'skewY(6deg)' }
  },
  {
    matcher: 'skew-y-12',
    body: { transform: 'skewY(12deg)' }
  },
  // Negative skew Y
  {
    matcher: '-skew-y-1',
    body: { transform: 'skewY(-1deg)' }
  },
  {
    matcher: '-skew-y-2',
    body: { transform: 'skewY(-2deg)' }
  },
  {
    matcher: '-skew-y-3',
    body: { transform: 'skewY(-3deg)' }
  },
  {
    matcher: '-skew-y-6',
    body: { transform: 'skewY(-6deg)' }
  },
  {
    matcher: '-skew-y-12',
    body: { transform: 'skewY(-12deg)' }
  },
  [/^skew-y-\[(.+)\]$/, ([, value]) => ({ transform: `skewY(${value})` })],
  [/^-skew-y-\[(.+)\]$/, ([, value]) => ({ transform: `skewY(-${value})` })],

  // Transform origin utilities
  {
    matcher: 'origin-center',
    body: { 'transform-origin': 'center' }
  },
  {
    matcher: 'origin-top',
    body: { 'transform-origin': 'top' }
  },
  {
    matcher: 'origin-top-right',
    body: { 'transform-origin': 'top right' }
  },
  {
    matcher: 'origin-right',
    body: { 'transform-origin': 'right' }
  },
  {
    matcher: 'origin-bottom-right',
    body: { 'transform-origin': 'bottom right' }
  },
  {
    matcher: 'origin-bottom',
    body: { 'transform-origin': 'bottom' }
  },
  {
    matcher: 'origin-bottom-left',
    body: { 'transform-origin': 'bottom left' }
  },
  {
    matcher: 'origin-left',
    body: { 'transform-origin': 'left' }
  },
  {
    matcher: 'origin-top-left',
    body: { 'transform-origin': 'top left' }
  }
];
