# ADR-006: ThemeProvider with system preference detection

> Provide a `ThemeProvider` component that supports light, dark, and system modes with localStorage persistence and DaisyUI `data-theme` integration.

---

## Status

Accepted

**Date:** 2026-04-01

---

## Context

`@vpop/ui` components rely on DaisyUI which uses a `data-theme` attribute on the document root to switch between light and dark colour schemes. The host application needs a standard mechanism to:

1. Let users choose light, dark, or system (OS preference) mode.
2. Persist the choice across page reloads.
3. React to OS preference changes when system mode is active.
4. Map the resolved mode to a DaisyUI theme name for `data-theme`.

This behaviour must be opt-in and configurable — host apps may choose their own DaisyUI theme names for light and dark modes.

---

## Decision

Ship a `ThemeProvider` context component with the following design:

### Theme type

```tsx
type Theme = 'light' | 'dark' | 'system';
```

The user-facing setting is a three-way choice. Internally, `'system'` is resolved to `'light'` or `'dark'` before applying styles.

### Context API

```tsx
interface ThemeContextValue {
  theme: Theme; // User's active setting ('light' | 'dark' | 'system')
  resolvedTheme: 'light' | 'dark'; // Computed effective theme
  setTheme: (theme: Theme) => void; // Persist and update
}
```

Consumed via `useTheme()` hook.

### DaisyUI integration

```tsx
interface ThemeProviderProps {
  defaultTheme?: Theme; // Default: 'system'
  storageKey?: string | false; // Default: 'vpop-ui-theme'; false disables persistence
  themes?: {
    light?: string; // DaisyUI theme name for light mode
    dark?: string; // DaisyUI theme name for dark mode
  };
}
```

The resolved mode (`'light'` or `'dark'`) is mapped to a DaisyUI theme name (defaulting to `'light'` and `'dark'`), then applied via:

```tsx
document.documentElement.setAttribute('data-theme', daisyTheme);
```

### OS preference detection

```tsx
function getSystemPreference(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light'; // SSR fallback
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
```

When `theme === 'system'`, a `useResolvedTheme()` hook subscribes to the `change` event on the media query, updating the resolved theme in real time when the OS setting changes.

### Persistence

- **localStorage key:** `'vpop-ui-theme'` (configurable via `storageKey` prop).
- **Storage disabled:** Pass `storageKey={false}` for ephemeral sessions.
- **Stored value:** The raw `Theme` string (`'light'`, `'dark'`, or `'system'`).

---

## Consequences

### Positive

- **DaisyUI native** — drives the `data-theme` attribute directly, so all DaisyUI components respect the current theme.
- **System-aware** — automatically follows OS preference changes when in system mode.
- **Configurable** — host apps can map to custom DaisyUI theme names (`corporate`, `nord`, etc.) via the `themes` prop.
- **SSR-safe** — falls back to `'light'` when `window` is unavailable.
- **Opt-in persistence** — `storageKey={false}` disables localStorage for privacy-sensitive deployments.

### Negative

- **Flash of incorrect theme** — on SSR/SSG, the initial render assumes `'light'` until the client hydrates and reads localStorage. Mitigated by consumers adding a blocking `<script>` to set `data-theme` before paint (not provided by this package).
- **Single root only** — sets `data-theme` on `document.documentElement`, which assumes a single theme per page. Sub-tree theming is not supported.
- **localStorage dependency** — theme persistence requires localStorage. Unavailable in incognito on some browsers; falls back to in-memory state.

---

## Alternatives Considered

### Cookie-Based Persistence

Store the theme preference in a cookie instead of localStorage.

- **Pros:** Available on the server for SSR theme matching; avoids flash of incorrect theme.
- **Cons:** Requires server-side cookie reading; couples the UI library to server infrastructure.
- **Why rejected:** The UI library is client-side only; server-side rendering is the host app's responsibility.

### CSS-Only `prefers-color-scheme`

Use `@media (prefers-color-scheme: ...)` in CSS without a JavaScript ThemeProvider.

- **Pros:** Zero JS; no flash; works without hydration.
- **Cons:** No user override (locked to OS preference); doesn't drive DaisyUI's `data-theme` attribute.
- **Why rejected:** Users need the ability to override their OS preference.

### next-themes Integration

Use the `next-themes` package directly.

- **Pros:** Mature library with SSR flash prevention.
- **Cons:** Couples `@vpop/ui` to a Next.js-specific package; the package may not use Next.js.
- **Why rejected:** `@vpop/ui` must remain framework-agnostic. A lightweight built-in ThemeProvider covers the needed functionality.

---

## Related

- [ADR-002: Tailwind v4 CSS-first distribution model](./002-tailwind-v4-css-first-distribution-model.md)
- [Architecture Overview](../overview.md)
