# Components

> Component API documentation lives in [Storybook](https://vpop-pro.github.io/vpop-ui/). This page is the catalogue index.

---

## Catalogue

| Component | Status    | Storybook                                                                                   |
| --------- | --------- | ------------------------------------------------------------------------------------------- |
| Avatar    | ✅ Stable | Local Storybook docs                                                                        |
| Badge     | ✅ Stable | Local Storybook docs                                                                        |
| Card      | ✅ Stable | Local Storybook docs                                                                        |
| Button    | ✅ Stable | [View in Storybook](https://vpop-pro.github.io/vpop-ui/?path=/docs/components-button--docs) |
| Input     | ✅ Stable | Local Storybook docs                                                                        |

---

## Component conventions

All components in `@vpop/ui` follow these conventions:

- `forwardRef` on every component
- `className` prop for consumer Tailwind overrides
- CVA variants for type-safe variant APIs
- `cn()` for class merging
- `"use client"` banner prepended at build time for RSC compatibility

See [Architecture Overview](../architecture/overview.md) and [Contributing](../guides/contributing.md) for full implementation guidance.

---

## Planned primitives

Select, Checkbox, Radio, Textarea, Tabs, Modal, Drawer, Tooltip, Spinner, Skeleton.

See [Project Plan](../project/plan.md) for milestone schedule and promotion rules.

```tsx
<Button
  variant="primary" // Color variant
  size="lg" // Size variant
  shape="wide" // Shape variant
>
  Large Primary Button
</Button>
```

## Adding New Components

When contributing new components, please follow the structure:

```
src/components/
└── ComponentName/
    ├── ComponentName.tsx      # Main component
    ├── ComponentName.test.tsx # Tests
    ├── ComponentName.stories.tsx # Storybook stories
    └── index.ts               # Re-exports
```

---

## Related

- [Architecture Overview](../architecture/overview.md)
- [Contributing](../guides/contributing.md)
- [Project Plan](../project/plan.md)
