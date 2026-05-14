# API Reference

> Public API surface of `@vpop/ui`.
> For interactive examples, see the [Live Storybook](https://vpop-pro.github.io/vpop-ui/).

---

## Package Exports

The package exposes multiple entry points via the `exports` map in `package.json`:

| Import path                  | Contents                                             |
| ---------------------------- | ---------------------------------------------------- |
| `@vpop/ui`                   | All components, types, and utilities (barrel export) |
| `@vpop/ui/theme`             | Theme configuration and tokens                       |
| `@vpop/ui/components/Button` | Direct Button import (tree-shakeable)                |
| `@vpop/ui/utils/cn`          | `cn()` class name utility                            |
| `@vpop/ui/styles.css`        | Aggregate stylesheet entry point                     |
| `@vpop/ui/foundation.css`    | Shared foundation stylesheet                         |
| `@vpop/ui/components.css`    | Shared component stylesheet                          |

---

## Components

### Button

```typescript
import { Button } from '@vpop/ui';
```

| Prop        | Type                                                                                                                                 | Default     | Description                               |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------ | ----------- | ----------------------------------------- |
| `variant`   | `'primary' \| 'secondary' \| 'accent' \| 'info' \| 'success' \| 'warning' \| 'error' \| 'ghost' \| 'link' \| 'outline' \| 'neutral'` | `'primary'` | Visual style variant                      |
| `size`      | `'xs' \| 'sm' \| 'md' \| 'lg'`                                                                                                       | `'md'`      | Button size                               |
| `shape`     | `'default' \| 'wide' \| 'block' \| 'circle' \| 'square'`                                                                             | `'default'` | Button shape                              |
| `loading`   | `boolean`                                                                                                                            | `false`     | Show loading spinner, disable interaction |
| `disabled`  | `boolean`                                                                                                                            | `false`     | Disable the button                        |
| `className` | `string`                                                                                                                             | —           | Additional CSS classes                    |
| `children`  | `ReactNode`                                                                                                                          | —           | Button content                            |

Extends all native `<button>` HTML attributes via `ButtonHTMLAttributes<HTMLButtonElement>`.

Also exports `buttonVariants` for applying Button styles to custom elements and `ButtonProps` type.

---

## Utilities

### `cn(...inputs)`

Class name merge utility built on `clsx` + `tailwind-merge`. Handles Tailwind class conflicts correctly.

```typescript
import { cn } from '@vpop/ui/utils/cn';

cn('px-4 py-2', 'px-6');
// → 'py-2 px-6' (px-6 overrides px-4)

cn('text-red-500', condition && 'text-blue-500');
// → conditional class application
```

---

## Theme

```typescript
import { ThemeProvider, useTheme } from '@vpop/ui';
import { ThemeProvider, useTheme, tokens } from '@vpop/ui/theme';
```

### `ThemeProvider`

Wrap your application root to enable theme state and system preference detection:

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

| Prop           | Type                                | Default                            | Description                                         |
| -------------- | ----------------------------------- | ---------------------------------- | --------------------------------------------------- |
| `defaultTheme` | `'light' \| 'dark' \| 'system'`     | `'system'`                         | Initial theme preference                            |
| `themes`       | `{ light?: string; dark?: string }` | `{ light: 'light', dark: 'dark' }` | DaisyUI theme name for each mode                    |
| `storageKey`   | `string \| false`                   | `'vpop-ui-theme'`                  | localStorage key for persistence. `false` disables. |
| `children`     | `ReactNode`                         | —                                  | Application tree                                    |

Applies `data-theme` to the `<html>` element. Listens for OS `prefers-color-scheme` changes when `defaultTheme="system"`. SSR-safe (defaults to `'light'` during server render).

### `useTheme()`

Reads and sets the current theme. Must be called within a `ThemeProvider`.

```tsx
import { useTheme } from '@vpop/ui';

function ThemeSwitcher() {
  const { theme, resolvedTheme, setTheme } = useTheme();

  return (
    <Button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      {resolvedTheme === 'dark' ? 'Light mode' : 'Dark mode'}
    </Button>
  );
}
```

| Return value    | Type                            | Description                            |
| --------------- | ------------------------------- | -------------------------------------- |
| `theme`         | `'light' \| 'dark' \| 'system'` | User's preference (may be `'system'`)  |
| `resolvedTheme` | `'light' \| 'dark'`             | Actual applied theme (system resolved) |
| `setTheme`      | `(t: Theme) => void`            | Update the theme preference            |

### Design tokens

```typescript
import {
  tokens,
  colorTokens,
  spacingTokens,
  radiusTokens,
  typographyTokens,
  elevationTokens,
} from '@vpop/ui/theme';
```

TypeScript constants mapped to DaisyUI CSS variables:

| Export             | Keys                                                 |
| ------------------ | ---------------------------------------------------- |
| `colorTokens`      | `surface.*`, `text.*`, `intent.*`, `brand.*`         |
| `spacingTokens`    | `xs` `sm` `md` `lg` `xl` `2xl`                       |
| `radiusTokens`     | `sm` `md` `lg` `xl` `full`                           |
| `typographyTokens` | `fontFamily`, `fontSize`, `fontWeight`, `lineHeight` |
| `elevationTokens`  | `shadow.*`, `zIndex.*`                               |

See [Theming Guide](../guides/theming.md) for full usage.

### Type exports

```typescript
import type { Theme, ThemeContextValue, ThemeProviderProps } from '@vpop/ui';
```

---

## TypeScript types

All public types are exported from the barrel:

```typescript
import type { ButtonProps, Theme, ThemeContextValue, ThemeProviderProps } from '@vpop/ui';
```

---

## CSS

The library ships package stylesheet assets that should be imported from the host application's root stylesheet:

```typescript
import '@vpop/ui/styles.css';
```

`@vpop/ui/styles.css` is the convenience aggregate. `@vpop/ui/foundation.css` and `@vpop/ui/components.css` are also exported for narrower integration when needed.

These assets are currently copied from source CSS and processed by the consumer build. The consuming app still owns Tailwind CSS v4, DaisyUI activation, `@source` configuration, and final override order. See [Consumer Integration](../guides/consumer-integration.md) and [Styling Contract](../guides/styling-contract.md) for full setup.

Current CSS entry-point strategy:

- use `@vpop/ui/styles.css` as the default aggregate stylesheet entry point
- keep CSS distribution aligned with Tailwind v4's CSS-first model
- use `@vpop/ui/foundation.css` and `@vpop/ui/components.css` only when narrower integration is actually needed

---

## Related

- [Components](../components/README.md) — per-component usage docs
- [Consumer Integration](../guides/consumer-integration.md) — installation and setup
- [Theming](../guides/theming.md) — theme customisation
