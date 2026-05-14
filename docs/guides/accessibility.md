# Accessibility

> Accessibility requirements and implementation guidelines for `@vpop/ui`.
> As a shared UI library, accessibility is a first-class concern — every component must be usable with keyboard, screen readers, and assistive technologies.

---

## Standards

`@vpop/ui` targets [WCAG 2.1 AA](https://www.w3.org/WAI/WCAG21/quickref/) compliance. All components must meet:

- **Perceivable** — content is presentable in ways users can perceive
- **Operable** — UI is navigable by keyboard, pointer, and assistive tech
- **Understandable** — information and operation are predictable
- **Robust** — content is compatible with assistive technologies

---

## Keyboard Navigation

Every interactive component must be fully operable via keyboard:

| Requirement   | Details                                                        |
| ------------- | -------------------------------------------------------------- |
| Focus visible | All focusable elements have a visible focus indicator          |
| Tab order     | Logical tab order following DOM structure                      |
| Escape        | Closes modals, popovers, dropdowns                             |
| Enter/Space   | Activates buttons, toggles, selects options                    |
| Arrow keys    | Navigates within composite widgets (menus, tabs, radio groups) |

---

## ARIA Usage

### Guidelines

- Use semantic HTML first — only add ARIA when native semantics are insufficient
- Every interactive element must have an accessible name (`aria-label`, `aria-labelledby`, or visible text)
- Dynamic content changes must use `aria-live` regions
- Disabled elements use `aria-disabled` (not just visual styling)

### Component requirements

#### Implemented

| Component | Required ARIA                            |
| --------- | ---------------------------------------- |
| Button    | Native `<button>` — no extra ARIA needed |

#### Required when built

| Component | Required ARIA                                              |
| --------- | ---------------------------------------------------------- |
| Input     | `<input>` with `<label>` association                       |
| Modal     | `role="dialog"`, `aria-modal="true"`, `aria-labelledby`    |
| Dropdown  | `role="listbox"`, `aria-expanded`, `aria-activedescendant` |
| Tabs      | `role="tablist"`, `role="tab"`, `role="tabpanel"`          |
| Alert     | `role="alert"` or `aria-live="assertive"`                  |
| Toast     | `aria-live="polite"`                                       |

---

## Colour & Contrast

- All text must meet **4.5:1 contrast ratio** against its background (AA standard)
- Large text (≥18px bold or ≥24px) must meet **3:1** ratio
- Interactive elements must have **3:1** contrast against adjacent colours
- Never use colour alone to convey information — always pair with text, icons, or patterns

### DaisyUI themes

The `@vpop/ui` theme configuration in `src/theme/` must ensure all DaisyUI colour tokens meet contrast requirements. Test both light and dark themes.

---

## Reduced Motion

Components must respect `prefers-reduced-motion`:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

This is handled in the shared foundation stylesheet at [src/styles/foundation.css](../../src/styles/foundation.css). Component-level animations should check the preference before applying.

---

## Screen Reader Support

- All images need `alt` text (or `alt=""` for decorative images)
- Icon-only buttons need `aria-label`
- Form errors must be associated with inputs via `aria-describedby`
- Loading states should announce via `aria-live="polite"`
- Page-level status changes (toasts, alerts) use appropriate live regions

---

## Testing

### Automated

- **axe-core** via Playwright for automated a11y audits
- Run with: `pnpm test:a11y`
- Every Storybook story is tested for a11y violations

### Manual checklist

For each component, verify:

- [ ] Keyboard-only navigation works
- [ ] Screen reader announces content correctly (test with VoiceOver/NVDA)
- [ ] Focus management is correct (modals trap focus, returns focus on close)
- [ ] Colour contrast passes (use browser devtools or axe)
- [ ] Reduced motion is respected
- [ ] Zoom to 200% doesn't break layout

---

## Responsibility Matrix

| Responsibility         | Owner      | Notes                                            |
| ---------------------- | ---------- | ------------------------------------------------ |
| Semantic HTML and ARIA | `@vpop/ui` | Components ship with correct semantics           |
| Keyboard navigation    | `@vpop/ui` | All interactive components are keyboard-operable |
| Focus management       | `@vpop/ui` | Modals, dropdowns manage focus correctly         |
| Colour contrast        | `@vpop/ui` | Theme tokens meet AA requirements                |
| Content/labels         | Host app   | Host provides meaningful labels and content      |
| Page structure         | Host app   | Host manages headings, landmarks, skip links     |
| Error messages         | Shared     | Components provide structure, host provides text |

---

## Related

- [Testing Guide](./testing.md) — a11y testing setup
- [Theming Guide](./theming.md) — DaisyUI theme configuration
- [Component Docs](../components/README.md) — per-component documentation
