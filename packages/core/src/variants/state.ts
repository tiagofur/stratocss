import type { Variant } from '../types';

/**
 * Hover state variant
 * Example: hover:bg-blue-500
 */
export const hoverVariant: Variant = {
  match: (input: string) => {
    if (input.startsWith('hover:')) {
      return {
        input: input.slice(6),
        matcher: input,
        selector: '&:hover',
        layer: 'utilities'
      };
    }
  }
};

/**
 * Focus state variant
 * Example: focus:ring-2
 */
export const focusVariant: Variant = {
  match: (input: string) => {
    if (input.startsWith('focus:')) {
      return {
        input: input.slice(6),
        matcher: input,
        selector: '&:focus',
        layer: 'utilities'
      };
    }
  }
};

/**
 * Focus-within variant
 * Example: focus-within:text-blue-500
 */
export const focusWithinVariant: Variant = {
  match: (input: string) => {
    if (input.startsWith('focus-within:')) {
      return {
        input: input.slice(13),
        matcher: input,
        selector: '&:focus-within',
        layer: 'utilities'
      };
    }
  }
};

/**
 * Active state variant
 * Example: active:bg-blue-700
 */
export const activeVariant: Variant = {
  match: (input: string) => {
    if (input.startsWith('active:')) {
      return {
        input: input.slice(7),
        matcher: input,
        selector: '&:active',
        layer: 'utilities'
      };
    }
  }
};

/**
 * Disabled state variant
 * Example: disabled:opacity-50
 */
export const disabledVariant: Variant = {
  match: (input: string) => {
    if (input.startsWith('disabled:')) {
      return {
        input: input.slice(9),
        matcher: input,
        selector: '&:disabled',
        layer: 'utilities'
      };
    }
  }
};

/**
 * Group hover variant
 * Example: group-hover:bg-blue-500
 */
export const groupHoverVariant: Variant = {
  match: (input: string) => {
    if (input.startsWith('group-hover:')) {
      return {
        input: input.slice(12),
        matcher: input,
        selector: ':merge(.group):hover &',
        layer: 'utilities'
      };
    }
  }
};

/**
 * Peer variants
 * Example: peer-checked:bg-blue-500
 */
export const peerCheckedVariant: Variant = {
  match: (input: string) => {
    if (input.startsWith('peer-checked:')) {
      return {
        input: input.slice(13),
        matcher: input,
        selector: ':merge(.peer):checked + &',
        layer: 'utilities'
      };
    }
  }
};

/**
 * All state variants combined
 */
export const stateVariants: Variant[] = [
  hoverVariant,
  focusVariant,
  focusWithinVariant,
  activeVariant,
  disabledVariant,
  groupHoverVariant,
  peerCheckedVariant
];
