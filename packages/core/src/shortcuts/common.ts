/**
 * Common component shortcuts
 * These are pre-built combinations of utilities for common UI patterns
 */
export const commonShortcuts = {
  // Buttons
  'btn': 'px-4 py-2 rounded font-semibold',
  'btn-primary': 'btn bg-primary text-white hover:bg-primary-600',
  'btn-secondary': 'btn bg-gray-200 text-gray-800 hover:bg-gray-300',
  'btn-success': 'btn bg-success text-white hover:bg-success-600',
  'btn-danger': 'btn bg-danger text-white hover:bg-danger-600',
  'btn-sm': 'px-3 py-1.5 text-sm',
  'btn-lg': 'px-6 py-3 text-lg',

  // Cards
  'card': 'bg-white rounded-lg shadow-md p-6',
  'card-dark': 'bg-gray-800 rounded-lg shadow-md p-6 text-white',

  // Inputs
  'input': 'px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary',
  'input-primary': 'input border-primary',
  'input-error': 'input border-danger',

  // Container
  'container': 'mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl',

  // Flex layouts
  'flex-center': 'flex items-center justify-center',
  'flex-between': 'flex items-center justify-between',
  'flex-col-center': 'flex flex-col items-center justify-center',

  // Grid layouts
  'grid-2': 'grid grid-cols-1 md:grid-cols-2 gap-4',
  'grid-3': 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4',
  'grid-4': 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4',

  // Spacing
  'section': 'py-12 lg:py-16',
  'gap-2': 'gap-0.5rem',
  'gap-4': 'gap-1rem',
  'gap-6': 'gap-1.5rem',
  'gap-8': 'gap-2rem',

  // Typography
  'heading-1': 'text-4xl font-bold',
  'heading-2': 'text-3xl font-bold',
  'heading-3': 'text-2xl font-bold',
  'heading-4': 'text-xl font-bold',
  'text-body': 'text-base leading-normal',
  'text-small': 'text-sm',
  'text-muted': 'text-gray-500',

  // Shadows
  'shadow': 'shadow-md',
  'shadow-lg': 'shadow-lg',
  'shadow-xl': 'shadow-xl',
  'shadow-none': 'shadow-none',

  // Rounded
  'rounded': 'rounded-md',
  'rounded-lg': 'rounded-lg',
  'rounded-full': 'rounded-full',

  // Transitions
  'transition': 'transition-all duration-200',
  'transition-fast': 'transition-all duration-150',
  'transition-slow': 'transition-all duration-300'
};
