# ADR-005: CVA variant composition with DaisyUI

> Use `class-variance-authority` (CVA) for variant management, mapping variant props directly to DaisyUI utility classes.

---

## Status

Accepted

**Date:** 2026-04-01

---

## Context

`@vpop/ui` uses Tailwind CSS v4 with DaisyUI 5 for styling. Components need a consistent pattern for:

1. Declaring **variant props** (colour, size, shape) with type safety.
2. Mapping those props to **DaisyUI classes** (`btn-primary`, `btn-sm`, etc.).
3. Allowing **consumer overrides** via a `className` prop that can override default classes.
4. Keeping variant logic **co-located** with the component rather than split across CSS files.

The team evaluated several approaches: raw conditional strings, Tailwind Variants, CVA, and CSS-only recipes.

---

## Decision

Use **`class-variance-authority` (CVA)** as the variant composition layer. Each component defines a `cva()` call with DaisyUI classes as variant values.

### Pattern

```tsx
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const buttonVariants = cva('btn', {
  variants: {
    variant: {
      primary: 'btn-primary',
      secondary: 'btn-secondary',
      accent: 'btn-accent',
      info: 'btn-info',
      success: 'btn-success',
      warning: 'btn-warning',
      error: 'btn-error',
      ghost: 'btn-ghost',
      link: 'btn-link',
      outline: 'btn-outline',
      neutral: 'btn-neutral',
    },
    size: {
      xs: 'btn-xs',
      sm: 'btn-sm',
      md: 'btn-md',
      lg: 'btn-lg',
    },
    shape: {
      default: '',
      wide: 'btn-wide',
      block: 'btn-block',
      circle: 'btn-circle',
      square: 'btn-square',
    },
  },
  defaultVariants: {
    size: 'md',
    shape: 'default',
  },
});
```

### Composition with `cn()`

Variant classes and consumer `className` are merged via `cn()` (clsx + tailwind-merge):

```tsx
<button className={cn(buttonVariants({ variant, size, shape }), className)} />
```

This ensures consumer overrides win when there are Tailwind class conflicts.

### Props extraction

`VariantProps<typeof buttonVariants>` generates the variant prop types automatically:

```tsx
interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  loading?: boolean;
}
```

### Export convention

Each component exports its variants (`buttonVariants`) alongside the component, allowing consumers to compose variant classes without rendering the component (e.g., for link styling).

---

## Consequences

### Positive

- **Type-safe variants** — `VariantProps` generates exhaustive variant props with autocompletion.
- **DaisyUI alignment** — variant values map 1:1 to DaisyUI modifier classes, avoiding custom CSS.
- **Override-friendly** — `cn()` ensures consumer `className` can override any default class.
- **Co-located logic** — variant definitions live next to the component, not in separate CSS files.
- **Composable** — exported variant functions can be reused for non-component styling (e.g., styling `<a>` as a button).

### Negative

- **Runtime overhead** — CVA evaluates variant logic at render time. Negligible in practice (string concatenation), but not zero-cost like pure CSS.
- **Additional dependency** — `class-variance-authority` is an external peer dependency. Small (< 2 KB), but adds to the consumer's dependency tree.
- **DaisyUI coupling** — variant values directly reference DaisyUI class names. Switching to a different component library would require updating all variant maps.

---

## Alternatives Considered

### Tailwind Variants

Use `tailwind-variants` for variant management.

- **Pros:** Built-in slot support, responsive variants, compound variants.
- **Cons:** Heavier API surface; slot system unnecessary when DaisyUI already provides component classes; less community adoption than CVA.
- **Why rejected:** CVA is simpler and sufficient for the current DaisyUI-based approach.

### Raw Conditional Strings

Build class names with ternaries and template literals.

- **Pros:** Zero dependencies; full control.
- **Cons:** No type inference for variants; error-prone string manipulation; poor autocompletion; verbose.
- **Why rejected:** Doesn't scale to components with multiple variant dimensions.

### CSS-Only Recipes with `@layer components`

Define variant combinations as CSS classes in `components.css`.

- **Pros:** Zero JS runtime; leverages CSS cascade and layers.
- **Cons:** Loses TypeScript type safety for variant props; harder to compose; duplicates DaisyUI's existing class system.
- **Why rejected:** DaisyUI already provides the utility classes; adding a CSS recipe layer would duplicate effort.

---

## Related

- [ADR-001: Initial shared package boundaries and tooling](./001-initial-shared-package-boundaries-and-tooling.md)
- [Architecture Overview](../overview.md)
