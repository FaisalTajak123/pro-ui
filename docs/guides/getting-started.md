# Getting Started with @vpop/ui

> Integrate the VPOP UI component library into your React project.

## Prerequisites

| Requirement     | Version   |
| --------------- | --------- |
| Node.js         | ≥ 22 LTS  |
| React           | ≥ 18      |
| Tailwind CSS    | 4+        |
| Package Manager | pnpm 10.x |

---

## Installation

### Step 1: Configure NPM Registry

```bash
npm config set @vpop:registry https://npm.pkg.github.com
```

### Step 2: Install Package

```bash
pnpm add @vpop/ui
```

### Step 3: Install Peer Dependencies (if not already installed)

```bash
pnpm add react react-dom
```

---

## Configuration

### Tailwind CSS v4 Setup

The consuming app owns the Tailwind CSS v4 and DaisyUI pipeline. Configure your main CSS file like this:

```css
/* app/globals.css */
@import 'tailwindcss';

/* DaisyUI plugin with theme configuration */
@plugin "daisyui" {
  themes:
    light --default,
    dark,
    corporate,
    business,
    nord,
    sunset;
}

@import '@vpop/ui/styles.css';

/* Include shared package source for class detection */
@source "../node_modules/@vpop/ui/dist/**/*.js";
```

### Package Stylesheet Entry Points

`@vpop/ui/styles.css` is the default aggregate stylesheet entry point processed by the consumer build. `@vpop/ui/foundation.css` and `@vpop/ui/components.css` are also exported for narrower integration when needed.

See the [Styling Contract](styling-contract.md) for the ownership model and target CSS asset structure.

---

## Usage

### Basic Example

```tsx
import { Button } from '@vpop/ui';

export function MyComponent() {
  return (
    <div className="p-4">
      <Button variant="primary" size="lg">
        Get Started
      </Button>
    </div>
  );
}
```

### Direct Imports (Smaller Bundle)

For optimal tree-shaking, import components directly:

```tsx
// Instead of:
import { Button, Input, Modal } from '@vpop/ui';

// Use:
import { Button } from '@vpop/ui/components/Button';
```

---

## Next.js App Router

The library includes `"use client"` directives, so components work out of the box in Next.js App Router.

```tsx
// app/page.tsx
import { Button } from '@vpop/ui';

export default function Page() {
  return <Button>Click me</Button>;
}
```

---

## Vite

For Vite projects, ensure you have the Tailwind CSS v4 Vite plugin:

```bash
pnpm add -D @tailwindcss/vite
```

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwindcss(), react()],
});
```

---

## Theming

### ThemeProvider

Wrap your application root with `ThemeProvider` to enable theme state and OS preference detection:

```tsx
import { ThemeProvider } from '@vpop/ui';

function App() {
  return (
    <ThemeProvider defaultTheme="system">
      <MyApp />
    </ThemeProvider>
  );
}
```

Use `useTheme()` anywhere in the tree to read or change the active theme:

```tsx
import { useTheme } from '@vpop/ui';

function ThemeSwitcher() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  return (
    <Button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      {resolvedTheme === 'dark' ? 'Light' : 'Dark'}
    </Button>
  );
}
```

### Available Themes

The library ships six built-in DaisyUI themes: `light` (default), `dark`, `corporate`, `business`, `nord`, `sunset`. To add or override themes in your CSS:

```css
@plugin "daisyui" {
  themes:
    light --default,
    dark,
    corporate;
}
```

See the [Theming guide](theming.md) for custom brand themes and full configuration.

---

## TypeScript

The library exports all component types:

```tsx
import type { ButtonProps } from '@vpop/ui';

// Or from direct import
import type { ButtonProps } from '@vpop/ui/components/Button';
```

---

## Troubleshooting

### Styles Not Applied

1. Ensure `@vpop/ui/styles.css` is imported
2. Verify Tailwind CSS v4 is configured
3. Check DaisyUI plugin is loaded in the app stylesheet
4. Verify `@source` includes `../node_modules/@vpop/ui/dist/**/*.js`

### TypeScript Errors

Ensure your `tsconfig.json` includes:

```json
{
  "compilerOptions": {
    "moduleResolution": "bundler"
  }
}
```

### Tree-shaking Not Working

Use direct imports:

```tsx
import { Button } from '@vpop/ui/components/Button';
```

---

## Related

- [Component Catalogue](../components/README.md)
- [Theming Guide](./theming.md)
- [Styling Contract](./styling-contract.md)
- [Testing Guide](./testing.md)
- [Contributing](./contributing.md)
