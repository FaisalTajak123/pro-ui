# Consumer Styling Contract

> How styling should be handled between `@vpop/ui` and consuming apps.

---

## Purpose

This guide defines the styling contract for `@vpop/ui`.

The goal is to keep a clear boundary:

- `@vpop/ui` owns the shared visual system
- consuming apps own the Tailwind build, DaisyUI theme selection, and app-specific overrides

This matches the package strategy recorded in [ADR-001](../architecture/decisions/001-initial-shared-package-boundaries-and-tooling.md) and the CSS-first direction recorded in [ADR-002](../architecture/decisions/002-tailwind-v4-css-first-distribution-model.md).

---

## Recommended Model

`@vpop/ui` should follow a **Tailwind-processed shared package** model.

That means:

- the consuming app runs Tailwind CSS v4
- the consuming app enables DaisyUI and chooses which themes exist
- the consuming app includes `@source` for the shared package
- `@vpop/ui` ships reusable CSS assets, tokens, and styled components
- app teams customise through theme config, `className`, wrappers, and local composition

This is the best fit for the current VPOP stack. It preserves Tailwind flexibility without turning the library into copied source code like shadcn, and without moving to a provider-driven runtime styling system like MUI or Chakra.

---

## Ownership Boundary

### `@vpop/ui` owns

- shared tokens and theme primitives
- shared component recipes and defaults
- shared CSS assets that define the VPOP visual language
- stable variant contracts
- generic support styles for reusable 2D shells

### Consuming apps own

- the Tailwind CSS v4 pipeline
- DaisyUI plugin activation
- the set of enabled themes
- which theme is active at runtime
- app-specific wrapper components
- route-level or feature-level composition
- final override order in app CSS

---

## Exact CSS Asset Structure

### Current state

Current live asset structure:

| Asset                     | Status | Purpose                                                          |
| ------------------------- | ------ | ---------------------------------------------------------------- |
| `@vpop/ui/styles.css`     | Live   | Aggregate stylesheet entry point processed by the consumer build |
| `@vpop/ui/foundation.css` | Live   | Shared foundation stylesheet processed by the consumer build     |
| `@vpop/ui/components.css` | Live   | Shared component stylesheet processed by the consumer build      |

### Target structure

Recommended target asset structure:

| Asset                     | Status            | Purpose                                                                                        |
| ------------------------- | ----------------- | ---------------------------------------------------------------------------------------------- |
| `@vpop/ui/styles.css`     | Default aggregate | Convenience import that pulls in the default VPOP styling stack                                |
| `@vpop/ui/foundation.css` | Available         | Shared tokens, theme variables, and low-level utilities. No `@import 'tailwindcss'`.           |
| `@vpop/ui/components.css` | Available         | Shared component-layer recipes and VPOP-specific component styles. No `@import 'tailwindcss'`. |

### Why this structure

- keeps the app in charge of the Tailwind and DaisyUI pipeline
- gives consumers a simple default import path today and a more precise path later
- mirrors the way mature libraries often split tokens from components when CSS layering becomes important
- avoids pretending the package ships a fully self-sufficient compiled CSS bundle when it does not

---

## Recommended App Setup

The consuming app should configure styling in its root CSS file.

```css
/* app/globals.css */
@import 'tailwindcss';

@plugin "daisyui" {
  themes:
    light --default,
    dark,
    corporate;
}

@import '@vpop/ui/styles.css';

@source "../node_modules/@vpop/ui/dist/**/*.js";

/* App-specific overrides come last */
```

### Import order

1. import Tailwind CSS
2. enable DaisyUI and app theme choices
3. import VPOP shared styles
4. add `@source` for package classes
5. apply app-specific overrides last

---

## Override Ladder

Consumers should style shared UI in this order of preference:

1. theme and token configuration
2. component props and documented variants
3. `className` overrides on component roots
4. app-local wrapper components
5. local feature composition

Consumers should avoid deep internal selector overrides unless there is no stable public API for the need.

If teams repeatedly need deep internal overrides, the shared component API is probably missing the right extension point.

---

## Comparison With Other Libraries

### Provider-driven libraries

- **MUI**, **Chakra**, and much of **Mantine** lean on providers, runtime theme objects, and library-owned override APIs.
- These systems reduce CSS pipeline burden in consuming apps, but they also increase abstraction and central library ownership.

### CSS and token libraries

- **Radix Themes** is closer to a CSS-and-token model.
- Consumers import CSS, rely on tokens, and build custom components on top when they need more freedom.

### Source-copy model

- **shadcn/ui** pushes component code and styling directly into the app.
- That maximizes local control, but it is not the right model for a shared package that should stay harmonized across multiple apps.

### VPOP recommendation

VPOP should stay with:

- app-owned Tailwind pipeline
- app-owned DaisyUI activation
- package-owned shared styling assets and component defaults

---

## Practical Rules

1. Do not make consuming apps edit `@vpop/ui` for minor visual adjustments.
2. Do not rely on internal DaisyUI selectors as a consumer contract.
3. Keep shared components override-friendly through `className`, variants, and composition.
4. Treat `@vpop/ui/styles.css` as a package stylesheet entry point processed by the consumer build.
5. Prefer `styles.css` by default; use `foundation.css` and `components.css` only when a consuming app genuinely needs narrower control.

---

## Related

- [Consumer Integration](./consumer-integration.md)
- [Theming](./theming.md)
- [Build Pipeline](./build-pipeline.md)
- [Architecture Overview](../architecture/overview.md)
- [ADR-002](../architecture/decisions/002-tailwind-v4-css-first-distribution-model.md)
