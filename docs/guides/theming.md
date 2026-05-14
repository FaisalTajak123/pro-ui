# Theming

> Customising the look and feel of `@vpop/ui` components with DaisyUI and Tailwind CSS v4.

---

## Overview

`@vpop/ui` uses [DaisyUI's theming system](https://daisyui.com/docs/themes/), built on Tailwind CSS v4. Themes are applied via the `data-theme` attribute on the `<html>` element. Consuming apps choose which DaisyUI themes are enabled in their own CSS config.

---

## Storybook Themes

The internal Storybook/dev stylesheet enables these themes by default:

| Theme       | Type  | Description                          |
| ----------- | ----- | ------------------------------------ |
| `light`     | Light | Default — clean, neutral             |
| `dark`      | Dark  | Standard dark mode                   |
| `corporate` | Light | Professional, muted tones            |
| `business`  | Dark  | Professional dark alternative        |
| `nord`      | Light | Soft, pastel-inspired (Nord palette) |
| `sunset`    | Dark  | Warm, amber-accented dark mode       |

All six are available in Storybook via the toolbar theme switcher (paintbrush icon). Consuming apps are free to enable the same set, a smaller subset, or different DaisyUI themes entirely.

---

## ThemeProvider

The `ThemeProvider` React context manages theme state, system preference detection, and DaisyUI theme switching:

```tsx
import { ThemeProvider } from '@vpop/ui';

function App() {
  return (
    <ThemeProvider defaultTheme="system" themes={{ light: 'light', dark: 'dark' }}>
      <MyApp />
    </ThemeProvider>
  );
}
```

### Props

| Prop           | Type                                | Default                            | Description                                                  |
| -------------- | ----------------------------------- | ---------------------------------- | ------------------------------------------------------------ |
| `defaultTheme` | `'light' \| 'dark' \| 'system'`     | `'system'`                         | Initial theme preference                                     |
| `themes`       | `{ light?: string; dark?: string }` | `{ light: 'light', dark: 'dark' }` | DaisyUI theme names for each mode                            |
| `storageKey`   | `string \| false`                   | `'vpop-ui-theme'`                  | localStorage key for persistence. Set to `false` to disable. |

### Mapping DaisyUI Themes

Use the `themes` prop to map any DaisyUI theme name to light/dark mode:

```tsx
<ThemeProvider themes={{ light: 'corporate', dark: 'business' }}>
  <App />
</ThemeProvider>
```

### useTheme Hook

```tsx
import { useTheme } from '@vpop/ui';

function ThemeSwitcher() {
  const { theme, resolvedTheme, setTheme } = useTheme();

  return (
    <select value={theme} onChange={(e) => setTheme(e.target.value as 'light' | 'dark' | 'system')}>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
      <option value="system">System</option>
    </select>
  );
}
```

### Theme Persistence

By default, `ThemeProvider` persists the user's choice to `localStorage` under the key `vpop-ui-theme`. The stored value is read on mount and takes precedence over `defaultTheme`.

To use a custom key:

```tsx
<ThemeProvider storageKey="my-app-theme">
  <App />
</ThemeProvider>
```

To disable persistence entirely:

```tsx
<ThemeProvider storageKey={false}>
  <App />
</ThemeProvider>
```

> **SSR note:** `localStorage` is not available during server-side rendering. `ThemeProvider` falls back to `defaultTheme` on the server and reads the stored value on the client after hydration. This may produce a brief flash of the default theme on first load in SSR apps. The standard fix is to add a small inline `<script>` to your document `<head>` that reads `localStorage` and sets `data-theme` before the page renders.

---

## Consumer Theme Overrides

Consumers control theming entirely through their own CSS config. The library doesn't lock you into specific themes — you choose which DaisyUI themes to enable.

The current package ships `@vpop/ui/styles.css` as the default aggregate stylesheet entry point, with `@vpop/ui/foundation.css` and `@vpop/ui/components.css` available for narrower integration. All of these assets are processed by the consumer build. Theme sharing should stay CSS-first and remain based on importable CSS assets rather than JavaScript presets.

The consuming app still owns DaisyUI activation, enabled themes, and final CSS override order.

### Using Built-in DaisyUI Themes

Pick any [DaisyUI theme](https://daisyui.com/docs/themes/) in your app's CSS:

```css
/* app/globals.css */
@import 'tailwindcss';

@plugin "daisyui" {
  themes:
    light --default,
    dark,
    corporate,
    dracula;
}

@import '@vpop/ui/styles.css';

@source "../node_modules/@vpop/ui/dist/**/*.js";
```

### Creating a Custom Brand Theme

Define a fully custom theme using DaisyUI's CSS plugin syntax:

```css
@plugin "daisyui" {
  themes:
    light --default,
    dark,
    vpop-brand;
}
```

Then define the custom theme's colour values via CSS variables under the matching `[data-theme]` selector. DaisyUI v5 uses [oklch](https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl) values:

```css
[data-theme='vpop-brand'] {
  --color-primary: oklch(0.6 0.25 264);
  --color-primary-content: oklch(1 0 0);
  --color-secondary: oklch(0.65 0.15 264);
  --color-secondary-content: oklch(1 0 0);
  --color-accent: oklch(0.7 0.2 330);
  --color-neutral: oklch(0.2 0.01 260);
  --color-base-100: oklch(1 0 0);
  --color-base-200: oklch(0.96 0 0);
  --color-base-300: oklch(0.92 0 0);
  --color-base-content: oklch(0.2 0.01 260);
  --color-info: oklch(0.73 0.16 219);
  --color-success: oklch(0.72 0.17 155);
  --color-warning: oklch(0.8 0.18 84);
  --color-error: oklch(0.71 0.2 15);
}
```

> DaisyUI v5 is CSS-first. Theme token values are defined as CSS variables on a `[data-theme]` attribute selector. There is no `daisyui.config.js` or JavaScript theme config in v5.

### Theme Variables

Common CSS variables available for fine-tuning:

| Variable            | Description            | Default  |
| ------------------- | ---------------------- | -------- |
| `--rounded-box`     | Card border radius     | `1rem`   |
| `--rounded-btn`     | Button border radius   | `0.5rem` |
| `--rounded-badge`   | Badge border radius    | `1.9rem` |
| `--animation-btn`   | Button click animation | `0.25s`  |
| `--animation-input` | Input focus animation  | `0.2s`   |
| `--btn-focus-scale` | Scale on button focus  | `0.95`   |
| `--border-btn`      | Button border width    | `1px`    |
| `--tab-border`      | Tab border width       | `1px`    |
| `--tab-radius`      | Tab border radius      | `0.5rem` |

---

## Extending Component Styles

### Utility Classes

All components accept a `className` prop. Tailwind Merge resolves conflicts automatically:

```tsx
<Button className="shadow-lg hover:shadow-xl transition-shadow">Shadowed</Button>
```

### Global CSS Overrides

```css
/* styles/overrides.css */
.btn {
  @apply font-semibold tracking-wide;
}
```

### Wrapped Components

Create custom components with preset styling:

```tsx
import { Button, type ButtonProps } from '@vpop/ui';
import { cn } from '@vpop/ui/utils/cn';

export function GradientButton({ className, ...props }: ButtonProps) {
  return (
    <Button
      className={cn('bg-gradient-to-r from-indigo-500 to-purple-500 border-0', className)}
      {...props}
    />
  );
}
```

---

## Best Practices

1. **Use semantic colours** — `primary`, `secondary`, `error` instead of raw hex values
2. **Test contrast** — Ensure WCAG AA minimum in custom themes
3. **Test all themes** — Use the Storybook toolbar switcher to preview every enabled theme
4. **Document custom themes** — Record token choices for the team

---

## Related

- [Architecture Overview](../architecture/overview.md) — Theming architecture
- [Consumer Integration](./consumer-integration.md) — Tailwind setup in host apps
- [Getting Started](./getting-started.md) — Quick theme configuration
