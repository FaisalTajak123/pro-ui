/**
 * Design tokens for @vpop/ui.
 *
 * References DaisyUI CSS variables — theming is controlled
 * via the `data-theme` attribute, not by overriding these values.
 */

/** Colour tokens mapped to DaisyUI CSS variables. */
export const colorTokens = {
  /** Surface / background hierarchy */
  surface: {
    base: 'var(--color-base-100)',
    raised: 'var(--color-base-200)',
    overlay: 'var(--color-base-300)',
  },
  /** Text colors */
  text: {
    primary: 'var(--color-base-content)',
    secondary: 'var(--color-neutral-content)',
    muted: 'var(--color-base-content / 0.6)',
  },
  /** Intent / semantic colors */
  intent: {
    info: 'var(--color-info)',
    success: 'var(--color-success)',
    warning: 'var(--color-warning)',
    error: 'var(--color-error)',
  },
  /** Brand colors (mapped to DaisyUI primary/secondary/accent) */
  brand: {
    primary: 'var(--color-primary)',
    secondary: 'var(--color-secondary)',
    accent: 'var(--color-accent)',
  },
} as const;

/** Spacing scale (rem). */
export const spacingTokens = {
  xs: '0.25rem', // 4px
  sm: '0.5rem', // 8px
  md: '1rem', // 16px
  lg: '1.5rem', // 24px
  xl: '2rem', // 32px
  '2xl': '3rem', // 48px
} as const;

/** Border-radius scale (rem). */
export const radiusTokens = {
  sm: '0.25rem',
  md: '0.5rem',
  lg: '1rem',
  xl: '1.5rem',
  full: '9999px',
} as const;

/** Font family, size, weight, and line-height tokens. */
export const typographyTokens = {
  fontFamily: {
    sans: 'var(--font-sans, ui-sans-serif, system-ui, sans-serif)',
    mono: 'var(--font-mono, ui-monospace, monospace)',
  },
  fontSize: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
  },
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  lineHeight: {
    tight: '1.25',
    normal: '1.5',
    relaxed: '1.75',
  },
} as const;

/** Shadow and z-index tokens. */
export const elevationTokens = {
  shadow: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
  },
  zIndex: {
    base: 0,
    dropdown: 1000,
    sticky: 1100,
    overlay: 1300,
    modal: 1400,
    popover: 1500,
    tooltip: 1600,
  },
} as const;

/** Aggregated design token map (colour, spacing, radius, typography, elevation). */
export const tokens = {
  color: colorTokens,
  spacing: spacingTokens,
  radius: radiusTokens,
  typography: typographyTokens,
  elevation: elevationTokens,
} as const;

/** Static type of the {@link tokens} map. */
export type Tokens = typeof tokens;
