# ADR-008: CSS layer strategy with Tailwind v4 and DaisyUI 5

> Structure CSS using Tailwind v4's `@import`, `@plugin`, `@theme`, and `@layer` directives with DaisyUI 5 as a plugin, shipping a layered stylesheet for consumers.

---

## Status

Accepted

**Date:** 2026-04-01

---

## Context

`@vpop/ui` uses Tailwind CSS v4 (CSS-first configuration) and DaisyUI 5. The package must ship CSS that:

1. Integrates DaisyUI as a Tailwind v4 plugin — not a PostCSS plugin or legacy JS config.
2. Defines shared design tokens (z-index scale) as Tailwind theme extensions.
3. Provides global base styles (focus-visible, reduced-motion) that complement DaisyUI defaults.
4. Separates the **development entry point** (bootstraps Tailwind + DaisyUI for Storybook) from the **package entry point** (consumed by apps that run their own Tailwind build).

---

## Decision

### Two CSS entry points

| File                     | Purpose                                     | Who imports it          |
| ------------------------ | ------------------------------------------- | ----------------------- |
| `src/styles/globals.css` | Development entry point — Storybook only    | `.storybook/preview.ts` |
| `src/styles/styles.css`  | Package entry point — consumed by host apps | `@vpop/ui/styles.css`   |

### Development entry point (`globals.css`)

```css
@import 'tailwindcss';

@plugin "@tailwindcss/typography";
@plugin "daisyui" {
  themes:
    light --default,
    dark,
    corporate,
    business,
    nord,
    sunset;
  root: ':root';
  include: all;
  logs: false;
}

@import './styles.css';
```

This bootstraps the full Tailwind + DaisyUI stack for Storybook development. Host apps are responsible for their own Tailwind/DaisyUI bootstrap and only import `styles.css`.

### Package entry point (`styles.css`)

```css
@import './foundation.css';
@import './components.css';
```

### Foundation layer (`foundation.css`)

```css
@theme {
  --z-dropdown: 1000;
  --z-sticky: 1100;
  --z-overlay: 1300;
  --z-modal: 1400;
  --z-popover: 1500;
  --z-tooltip: 1600;
}

@layer base {
  :focus-visible {
    outline: 2px solid var(--color-primary, currentColor);
    outline-offset: 2px;
    border-radius: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    ::before,
    ::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      scroll-behavior: auto !important;
      transition-duration: 0.01ms !important;
    }
  }
}
```

- **`@theme`** — semantic z-index tokens. Tailwind v4 generates utilities (`z-dropdown`, `z-modal`, etc.) from these.
- **`@layer base`** — consistent focus-visible ring and reduced-motion override for accessibility.

### Component layer (`components.css`)

```css
@layer components {
  /* Shared component recipes when CSS is the right abstraction */
}
```

Reserved for CSS-level component recipes. Most component styling uses Tailwind/DaisyUI classes in React via CVA (ADR-005).

### DaisyUI theme configuration

Six DaisyUI themes are registered:

| Theme       | Mode  | Notes          |
| ----------- | ----- | -------------- |
| `light`     | Light | Default        |
| `dark`      | Dark  | —              |
| `corporate` | Light | Business brand |
| `business`  | Dark  | Business brand |
| `nord`      | Light | Neutral        |
| `sunset`    | Dark  | Warm           |

Themes are activated via the `data-theme` attribute (see ADR-006).

---

## Consequences

### Positive

- **Clean separation** — host apps import only `styles.css` (foundation + component layers) and handle their own Tailwind/DaisyUI bootstrap.
- **Semantic tokens** — `@theme` z-index tokens generate Tailwind utilities, preventing magic numbers across components.
- **Accessible defaults** — focus-visible and reduced-motion are enforced at the base layer for all components.
- **Tailwind v4 native** — uses `@plugin`, `@theme`, `@layer`, and `@import` directives (no legacy JS config files).

### Negative

- **Consumer responsibility** — host apps must bootstrap Tailwind and DaisyUI themselves with compatible theme names. Documented in the package README.
- **DaisyUI version coupling** — the `@plugin "daisyui"` syntax is specific to DaisyUI 5's Tailwind v4 plugin interface. A major DaisyUI version change would require updating the development entry point.
- **Empty component layer** — `components.css` is currently unused. It exists as a reserved extension point for future CSS-level recipes.

---

## Alternatives Considered

### Single Entry Point for All Consumers

Ship one CSS file that bootstraps Tailwind, DaisyUI, and package styles.

- **Pros:** Simplest consumer setup — one import.
- **Cons:** Forces consumers to use the package's Tailwind/DaisyUI version and config; prevents consumers from customising their own Tailwind build.
- **Why rejected:** Host apps need control over their own Tailwind configuration and DaisyUI theme selection.

### JavaScript Tailwind Preset

Ship a `tailwind.config.js` preset instead of CSS files.

- **Pros:** Familiar to Tailwind v3 users; composable with consumer configs.
- **Cons:** Tailwind v4 is moving away from JS-based config toward CSS-first configuration (see ADR-002).
- **Why rejected:** Misaligned with Tailwind v4's direction and ADR-002.

### Inline Styles / CSS-in-JS

Use runtime CSS-in-JS (styled-components, Emotion) instead of Tailwind layers.

- **Pros:** Co-located styles; no external CSS files.
- **Cons:** Runtime overhead; conflicts with Tailwind/DaisyUI; increases bundle size; rejected by ADR-001.
- **Why rejected:** The team explicitly chose Tailwind + DaisyUI.

---

## Related

- [ADR-002: Tailwind v4 CSS-first distribution model](./002-tailwind-v4-css-first-distribution-model.md)
- [ADR-005: CVA variant composition with DaisyUI](./005-cva-variant-composition.md)
- [ADR-006: ThemeProvider with system preference detection](./006-theme-provider-system-preference.md)
