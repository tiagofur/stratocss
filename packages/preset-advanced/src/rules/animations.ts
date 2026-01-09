import type { Rule, Theme } from '@strato-css/core';

/**
 * Animation utilities with keyframes
 * Includes: spin, ping, pulse, bounce animations
 */

// Keyframe definitions for animations
export const keyframes = {
  spin: {
    'from': { transform: 'rotate(0deg)' },
    'to': { transform: 'rotate(360deg)' }
  },
  ping: {
    '75%, 100%': {
      transform: 'scale(2)',
      opacity: '0'
    }
  },
  pulse: {
    '0%, 100%': { opacity: '1' },
    '50%': { opacity: '.5' }
  },
  bounce: {
    '0%, 100%': {
      transform: 'translateY(-5%)',
      'animation-timing-function': 'cubic-bezier(0.8,0,1,1)'
    },
    '50%': {
      transform: 'translateY(0)',
      'animation-timing-function': 'cubic-bezier(0,0,0.2,1)'
    }
  }
};

// Animation utilities
export const animationRules: Rule[] = [
  // Animation base utilities
  {
    matcher: 'animate-none',
    body: { animation: 'none' }
  },
  {
    matcher: 'animate-spin',
    body: { animation: 'spin 1s linear infinite' }
  },
  {
    matcher: 'animate-ping',
    body: { animation: 'ping 1s cubic-bezier(0, 0, 0.2, 1) infinite' }
  },
  {
    matcher: 'animate-pulse',
    body: { animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }
  },
  {
    matcher: 'animate-bounce',
    body: { animation: 'bounce 1s infinite' }
  },

  // Animation duration utilities
  [/^animate-(\d+)$/, ([, value]) => ({ animation: `${value}ms` })],
  [/^animate-duration-(\d+)$/, ([, value]) => ({ 'animation-duration': `${value}ms` })],

  // Animation delay utilities
  [/^animate-delay-(\d+)$/, ([, value]) => ({ 'animation-delay': `${value}ms` })],
  {
    matcher: 'animate-delay-75',
    body: { 'animation-delay': '75ms' }
  },
  {
    matcher: 'animate-delay-100',
    body: { 'animation-delay': '100ms' }
  },
  {
    matcher: 'animate-delay-150',
    body: { 'animation-delay': '150ms' }
  },
  {
    matcher: 'animate-delay-200',
    body: { 'animation-delay': '200ms' }
  },
  {
    matcher: 'animate-delay-300',
    body: { 'animation-delay': '300ms' }
  },
  {
    matcher: 'animate-delay-500',
    body: { 'animation-delay': '500ms' }
  },
  {
    matcher: 'animate-delay-700',
    body: { 'animation-delay': '700ms' }
  },
  {
    matcher: 'animate-delay-1000',
    body: { 'animation-delay': '1000ms' }
  },

  // Animation timing function utilities
  {
    matcher: 'animate-linear',
    body: { 'animation-timing-function': 'linear' }
  },
  {
    matcher: 'animate-ease',
    body: { 'animation-timing-function': 'ease' }
  },
  {
    matcher: 'animate-ease-in',
    body: { 'animation-timing-function': 'ease-in' }
  },
  {
    matcher: 'animate-ease-out',
    body: { 'animation-timing-function': 'ease-out' }
  },
  {
    matcher: 'animate-ease-in-out',
    body: { 'animation-timing-function': 'ease-in-out' }
  },

  // Animation iteration count
  {
    matcher: 'animate-once',
    body: { 'animation-iteration-count': '1' }
  },
  {
    matcher: 'animate-infinite',
    body: { 'animation-iteration-count': 'infinite' }
  },
  [/^animate-repeat-(\d+)$/, ([, value]) => ({ 'animation-iteration-count': value })],
  [/^animate-iteration-count-(\d+)$/, ([, value]) => ({ 'animation-iteration-count': value })],

  // Animation direction
  {
    matcher: 'animate-normal',
    body: { 'animation-direction': 'normal' }
  },
  {
    matcher: 'animate-reverse',
    body: { 'animation-direction': 'reverse' }
  },
  {
    matcher: 'animate-alternate',
    body: { 'animation-direction': 'alternate' }
  },
  {
    matcher: 'animate-alternate-reverse',
    body: { 'animation-direction': 'alternate-reverse' }
  },

  // Animation fill mode
  {
    matcher: 'animate-forwards',
    body: { 'animation-fill-mode': 'forwards' }
  },
  {
    matcher: 'animate-backwards',
    body: { 'animation-fill-mode': 'backwards' }
  },
  {
    matcher: 'animate-both',
    body: { 'animation-fill-mode': 'both' }
  },

  // Animation play state
  {
    matcher: 'animate-running',
    body: { 'animation-play-state': 'running' }
  },
  {
    matcher: 'animate-paused',
    body: { 'animation-play-state': 'paused' }
  }
];
