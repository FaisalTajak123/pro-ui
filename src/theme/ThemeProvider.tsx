/**
 * ThemeProvider — manages theme state and DaisyUI theme switching.
 */
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

// ──────────────────────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────────────────────

/** Supported theme modes. */
export type Theme = 'light' | 'dark' | 'system';

/** Values exposed by the theme context. */
export interface ThemeContextValue {
  /** Current active theme. */
  theme: Theme;
  /** Resolved theme (`'system'` evaluates to `'light'` or `'dark'`). */
  resolvedTheme: 'light' | 'dark';
  /** Updates the active theme and persists the preference. */
  setTheme: (theme: Theme) => void;
}

/** Props accepted by {@link ThemeProvider}. */
export interface ThemeProviderProps {
  /** Component tree rendered inside the theme context. */
  children: ReactNode;
  /** Initial theme. Defaults to 'system'. */
  defaultTheme?: Theme;
  /** DaisyUI theme names for light/dark mapping. */
  themes?: {
    /** DaisyUI theme name applied in light mode. */
    light?: string;
    /** DaisyUI theme name applied in dark mode. */
    dark?: string;
  };
  /**
   * localStorage key used to persist the theme preference across page loads.
   * Set to `false` to disable persistence entirely.
   * Defaults to `'vpop-ui-theme'`.
   */
  storageKey?: string | false;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

// ──────────────────────────────────────────────────────────────
// Provider
// ──────────────────────────────────────────────────────────────

/**
 * ThemeProvider wraps your app and manages theme state.
 *
 * @param root0 - Provider configuration.
 * @param root0.children - Component tree rendered inside the provider.
 * @param root0.defaultTheme - Initial theme selection.
 * @param root0.themes - DaisyUI theme name overrides for light and dark modes.
 * @param root0.storageKey - localStorage key used to persist the theme preference.
 * @example
 * ```tsx
 * <ThemeProvider defaultTheme="system">
 *   <App />
 * </ThemeProvider>
 * ```
 */
export function ThemeProvider({
  children,
  defaultTheme = 'system',
  themes = {},
  storageKey = 'vpop-ui-theme',
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (storageKey && typeof window !== 'undefined') {
      const stored = localStorage.getItem(storageKey);
      if (stored === 'light' || stored === 'dark' || stored === 'system') {
        return stored;
      }
    }
    return defaultTheme;
  });

  const resolvedTheme = useResolvedTheme(theme);

  // Destructure to primitives so the effect doesn't re-run when the consumer
  // passes a new object literal on every render.
  const lightTheme = themes.light ?? 'light';
  const darkTheme = themes.dark ?? 'dark';

  // Apply the DaisyUI data-theme attribute
  useEffect(() => {
    const daisyTheme = resolvedTheme === 'dark' ? darkTheme : lightTheme;
    document.documentElement.setAttribute('data-theme', daisyTheme);
  }, [resolvedTheme, lightTheme, darkTheme]);

  const setTheme = useCallback(
    (newTheme: Theme) => {
      setThemeState(newTheme);
      if (storageKey && typeof window !== 'undefined') {
        localStorage.setItem(storageKey, newTheme);
      }
    },
    [storageKey],
  );

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// ──────────────────────────────────────────────────────────────
// Public hook
// ──────────────────────────────────────────────────────────────

/** Access the current theme. Must be used within a `<ThemeProvider>`. */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a <ThemeProvider>');
  }
  return context;
}

// ──────────────────────────────────────────────────────────────
// Private helpers
// ──────────────────────────────────────────────────────────────

/** Detect the user's OS-level colour scheme. Falls back to 'light' during SSR. */
function getSystemPreference(): 'light' | 'dark' {
  if (typeof window === 'undefined') {
    return 'light';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/**
 * Resolve a {@link Theme} to a concrete 'light' or 'dark' value.
 *
 * @param theme - Theme selection to resolve.
 * @returns The effective light or dark theme.
 *
 * When theme is 'system', listens to OS preference changes via
 * the `prefers-color-scheme` media query.
 */
function useResolvedTheme(theme: Theme): 'light' | 'dark' {
  const [systemPreference, setSystemPreference] = useState<'light' | 'dark'>(getSystemPreference);

  useEffect(() => {
    if (theme !== 'system') {
      return;
    }

    const mq = window.matchMedia('(prefers-color-scheme: dark)');

    const handler = (e: MediaQueryListEvent) => {
      setSystemPreference(e.matches ? 'dark' : 'light');
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [theme]);

  return theme === 'system' ? systemPreference : theme;
}
