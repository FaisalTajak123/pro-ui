# Architecture Overview

> System boundaries, layers, and conventions for the `@vpop/ui` component library.

---

## Purpose

`@vpop/ui` is a shared, reusable React component library for VPOP applications. It provides:

- **UI components** — buttons, forms, overlays, feedback, and primitives
- **Theming** — CSS variable tokens, light/dark modes, brand overrides via DaisyUI
- **Accessibility** — keyboard navigation, ARIA patterns, reduced-motion support
- **Storybook-first workflow** — stories serve as documentation, tests, and development environment

The library is **app-agnostic**: it never imports APIs, storage clients, or domain models. Components accept data via props and emit events via callbacks.

Current architectural decisions are tracked in the ADR index at [Architecture Decisions](./decisions/README.md).

---

## Separation of Concerns

`@vpop/ui` is the UI layer in a broader system:

```
┌─────────────────────────────────────────────────────┐
│  Host App                                           │
│  (routing, auth, persistence, business logic)       │
├─────────────────────────────────────────────────────┤
│  @vpop/ui  ← THIS LIBRARY                          │
│  (components, theming, interaction patterns, a11y)  │
└─────────────────────────────────────────────────────┘
```

**@vpop/ui owns:**

- Visual components and interaction patterns
- Theming tokens and provider
- Accessibility defaults

**@vpop/ui does NOT own:**

- API calls, networking, or auth
- Storage (S3, databases, etc.)
- Domain-specific business logic
- Routing or permissions
- The standalone 3D harness package or `View` orchestration

### The Adapter Rule

> ⚠️ Components accept callbacks and props. They never import app internals.

- ❌ No imports from app API clients
- ❌ No storage logic
- ❌ No imports from `@vpop/3d` or app-level 3D wrappers
- ✅ Callbacks (`onSubmit`, `onChange`, `onSelect`)
- ✅ Data passed in via props

---

## Source Structure

```
src/
├── index.ts                    # Root barrel export
│
├── theme/                      # Theming infrastructure
│   ├── tokens.ts               # CSS variable token definitions
│   ├── ThemeProvider.tsx        # React context — light/dark/system
│   └── index.ts
│
├── components/                 # UI components
│   ├── Button/                 # Each component gets its own directory
│   │   ├── Button.tsx          # Implementation
│   │   ├── Button.stories.tsx  # Stories (docs + interaction tests)
│   │   ├── Button.test.tsx     # Unit tests (if needed beyond stories)
│   │   └── index.ts            # Barrel export
│   └── index.ts                # Component barrel
│
├── styles/
│   ├── globals.css             # Internal Storybook/dev stylesheet
│   ├── styles.css              # Public aggregate stylesheet entry point
│   ├── foundation.css          # Public shared foundation CSS
│   └── components.css          # Public shared component CSS
│
├── utils/
│   ├── cn.ts                   # clsx + tailwind-merge
│   └── index.ts
│
└── test/
    └── setup.ts                # Vitest setup
```

---

## Component Conventions

All components follow these rules:

| Convention        | Detail                                                   |
| ----------------- | -------------------------------------------------------- |
| `forwardRef`      | All components forward refs to their root DOM element    |
| `className` prop  | All components accept `className` for Tailwind overrides |
| CVA variants      | Use `class-variance-authority` for type-safe variants    |
| Colocated stories | `Component.stories.tsx` lives next to the component      |
| Barrel exports    | Each component directory has an `index.ts`               |

### Example Component

```tsx
// MyComponent.tsx
import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { type VariantProps, cva } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const myComponentVariants = cva('base-classes', {
  variants: {
    /* ... */
  },
  defaultVariants: {
    /* ... */
  },
});

export interface MyComponentProps
  extends ComponentPropsWithoutRef<'div'>, VariantProps<typeof myComponentVariants> {}

export const MyComponent = forwardRef<HTMLDivElement, MyComponentProps>(
  ({ className, variant, ...props }, ref) => (
    <div ref={ref} className={cn(myComponentVariants({ variant }), className)} {...props} />
  ),
);

MyComponent.displayName = 'MyComponent';
```

---

## Theming

| Mechanism       | Purpose                                       |
| --------------- | --------------------------------------------- |
| DaisyUI themes  | Built-in light/dark and named themes          |
| `data-theme`    | Applied to `<html>` to switch themes          |
| `ThemeProvider` | React context for theme state + switching     |
| Design tokens   | TS-defined token maps (color, spacing, etc.)  |
| Brand overrides | Partial token maps for host-app customisation |

See [Theming Guide](../guides/theming.md) for full configuration details.

---

## Testing Strategy

| Layer                     | Tool                              | Environment    |
| ------------------------- | --------------------------------- | -------------- |
| Component interaction     | Storybook play functions + Vitest | Real browser   |
| Accessibility             | Storybook a11y addon + axe-core   | Real browser   |
| Visual regression (local) | Playwright screenshots            | Local browser  |
| Unit utilities            | Vitest                            | Node / browser |

See [Testing Guide](../guides/testing.md) for detailed instructions.

---

## Build and Publishing

| Aspect     | Detail                                                                                                      |
| ---------- | ----------------------------------------------------------------------------------------------------------- |
| Bundler    | tsup → ESM + CJS + `.d.ts`, code-splitting enabled                                                          |
| Entries    | `index`, `theme/index`, `components/Button/index`, `utils/cn`                                               |
| Exports    | Root `@vpop/ui` + deep `@vpop/ui/components/*`                                                              |
| CSS        | CSS-first delivery; consumer-processed stylesheet assets (`styles.css`, `foundation.css`, `components.css`) |
| Peer deps  | `react >=18`                                                                                                |
| Registry   | GitHub Packages (private, scoped `@vpop`)                                                                   |
| Versioning | Changesets (semver)                                                                                         |

See [Build Pipeline](../guides/build-pipeline.md) and [Releasing](../guides/releasing.md) for details.

### CSS Entry-Point Strategy

- **Current**: ship copied package stylesheet assets via `@vpop/ui/styles.css`, `@vpop/ui/foundation.css`, and `@vpop/ui/components.css`, all processed by the consumer build.
- **Near-term direction**: keep distribution CSS-first and only add further asset splits when a concrete consumer need appears.
- **Non-goal**: moving to CSS-in-JS or a JavaScript-config-first Tailwind integration model.

---

## Related

- [Getting Started](../guides/getting-started.md) — Installation and first use
- [API Surface](../reference/api.md) — Full exports map, props, and patterns
- [Accessibility](../guides/accessibility.md) — ARIA, keyboard, and a11y requirements
- [Consumer Integration](../guides/consumer-integration.md) — Embedding in a host app
- [Contributing](../guides/contributing.md) — Development workflow

---

## Design Principles

These principles guide all component design decisions:

1. **Composition over configuration** — Prefer composable primitives over monolithic components with many props. A `Dialog` is built from `DialogOverlay`, `DialogContent`, and `DialogTitle` rather than a single component with `title`, `content`, and `overlay` props.

2. **Accessible by default** — Every component ships with correct ARIA attributes, keyboard handling, and focus management. Consumers should not need to add accessibility features themselves.

3. **Unstyled-friendly** — All visual styling uses Tailwind utility classes and CVA variants. Consumers can override any style via `className` without fighting specificity.

4. **Controlled and uncontrolled** — Interactive components (inputs, toggles, selects) work in both controlled (`value` + `onChange`) and uncontrolled (`defaultValue`) modes.

5. **Headless when needed** — Complex interaction patterns (combobox, multi-select) may ship as headless hooks with optional styled wrappers.

---

## Dependency Graph

```
@vpop/ui
├── react >=18               (peerDependency)
├── react-dom >=18           (peerDependency)
├── class-variance-authority (runtime)
├── clsx                     (runtime)
└── tailwind-merge           (runtime)
```

The library ships package stylesheet assets (`@vpop/ui/styles.css`, `@vpop/ui/foundation.css`, `@vpop/ui/components.css`) that are copied from source CSS and processed by the consumer build. Consuming apps own the Tailwind CSS v4 pipeline, DaisyUI activation, and final override order — see [Consumer Integration](../guides/consumer-integration.md) and [Styling Contract](../guides/styling-contract.md).

`@vpop/ui` has **zero cross-library dependencies** — it must never import from `@vpop/3d`, `@vpop/legal`, or app-specific packages.
