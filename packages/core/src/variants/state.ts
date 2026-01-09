import type { Variant } from '../types';

/**
 * Hover state variant
 * Example: hover:bg-blue-500
 */
export const hoverVariant: Variant = (input: string) => {
  if (input.startsWith('hover:')) {
    return {
      matcher: input.slice(6),
      selector: (s: string) => `${s}:hover`
    };
  }
};

/**
 * Focus state variant
 * Example: focus:ring-2
 */
export const focusVariant: Variant = (input: string) => {
  if (input.startsWith('focus:')) {
    return {
      matcher: input.slice(6),
      selector: (s: string) => `${s}:focus`
    };
  }
};

/**
 * Focus-within variant
 * Example: focus-within:text-blue-500
 */
export const focusWithinVariant: Variant = (input: string) => {
  if (input.startsWith('focus-within:')) {
    return {
      matcher: input.slice(13),
      selector: (s: string) => `${s}:focus-within`
    };
  }
};

/**
 * Active state variant
 * Example: active:bg-blue-700
 */
export const activeVariant: Variant = (input: string) => {
  if (input.startsWith('active:')) {
    return {
      matcher: input.slice(7),
      selector: (s: string) => `${s}:active`
    };
  }
};

/**
 * Disabled state variant
 * Example: disabled:opacity-50
 */
export const disabledVariant: Variant = (input: string) => {
  if (input.startsWith('disabled:')) {
    return {
      matcher: input.slice(9),
      selector: (s: string) => `${s}:disabled`
    };
  }
};

/**
 * Group hover variant
 * Example: group-hover:bg-blue-500
 */
export const groupHoverVariant: Variant = (input: string) => {
  if (input.startsWith('group-hover:')) {
    return {
      matcher: input.slice(12),
      selector: (s: string) => `:merge(.group):hover ${s}`
    };
  }
};

/**
 * Peer variants
 * Example: peer-checked:bg-blue-500
 */
export const peerCheckedVariant: Variant = (input: string) => {
  if (input.startsWith('peer-checked:')) {
    return {
      matcher: input.slice(13),
      selector: (s: string) => `:merge(.peer):checked + ${s}`
    };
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
