# P
> Product and delivery plan for the `@vpop/ui` package.
> Last updated: 2026-04-01

---

## Table of Contents

- [Overview](#overview)
- [Planning Principles](#planning-principles)
- [Current State](#current-state)
- [Package Boundary](#package-boundary)
- [Target Package Shape](#target-package-shape)
- [Promotion Rules](#promotion-rules)
- [Milestone Map](#milestone-map)
- [Roadmap](#roadmap)
- [Delivery Notes](#delivery-notes)
- [Related](#related)

---

## Overview

`@vpop/ui` is the shared 2D UI package for VPOP applications. It is compatible with React 18+, developed with React 19, Tailwind CSS v4, DaisyUI 5, and CVA, and published as a tree-shakeable ESM + CJS package to GitHub Packages under the `@vpop` scope.

The package is being planned against a **vet-first rollout**:

- the veterinary app is the first product to ship
- the human app will follow later
- the shared package must support both without guessing the final cross-domain abstraction too early

This means `@vpop/ui` should start as a **shared presentation system** rather than a complete cross-product component dump.

---

## Planning Principles

1. **Share foundations immediately**
   Tokens, theming, styling conventions, and generic primitives are safe to centralise from day one.

2. **Promote patterns only after they prove reuse**
   If a component is still shaped by veterinary workflow assumptions, it stays in the vet app until a stable generic form emerges.

3. **Do not share domain concepts prematurely**
   Shared packages should expose presentation and interaction patterns, not veterinary or human product language.

4. **Keep the package flexible**
   Consumers must be able to compose locally without editing the library for every visual change.

5. **Separate shared 2D UI from the standalone 3D package**
   The shared 2D package can supply generic controls and shells around a 3D experience, but the 3D harness and `View` components stay in the dedicated 3D package.

---

## Current State

| Area              | Status      | Detail                                                                           |
| ----------------- | ----------- | -------------------------------------------------------------------------------- |
| **Build**         | ✅ Complete | tsup → ESM + CJS + `.d.ts`, tree-shakeable, deep imports                         |
| **Styling**       | ✅ Complete | Tailwind CSS v4 + DaisyUI 5, CVA variants, `cn()` utility                        |
| **Theming**       | ✅ Complete | Design tokens (TS), `ThemeProvider` (light/dark/system)                          |
| **Storybook**     | ✅ Complete | Storybook 10, addon-vitest, addon-a11y, addon-docs                               |
| **Unit testing**  | ✅ Complete | Vitest 4 (browser mode via Playwright)                                           |
| **E2E testing**   | 🟡 Partial  | Playwright specs exist; visual regression baseline screenshots not yet committed |
| **Linting**       | ✅ Complete | ESLint 9, Prettier, commitlint, lint-staged                                      |
| **CI**            | ✅ Complete | Husky pre-commit hooks, Changesets versioning                                    |
| **Publishing**    | ✅ Complete | GitHub Packages (scoped `@vpop`, private registry)                               |
| **Documentation** | ✅ Complete | Architecture, contributing, theming, testing, publishing guides                  |
| **Components**    | 🟡 Partial  | Button stable; next consumer-driven primitive slice is Input, Card, Avatar, Badge                    |

Infrastructure is complete. The next step is not to build every possible component. The next step is to build the **right shared layer** for the vet-first rollout.

---

## Package Boundary

### `@vpop/ui` owns

- design tokens and theme primitives
- Tailwind and DaisyUI configuration shared across apps
- generic low-level primitives
- accessibility-sensitive interaction patterns
- reusable cross-app 2D patterns
- brand-level visual components that must stay consistent

### `@vpop/ui` does not own

- page composition
- routing, auth, persistence, or permissions
- veterinary-specific workflow components
- human-specific workflow components
- orchestration-heavy 3D containers or scene wiring

### Specific decisions

| Surface                 | Decision                | Notes                                                                                                                               |
| ----------------------- | ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| **User settings menu**  | ⏸️ Not shared initially | Start as app-level composition of shared primitives; promote later only if a stable shared pattern emerges                          |
| **3D UI harness**       | ❌ Not in `@vpop/ui`    | 3D already lives as its own standalone package; imported `View` components should be wrapped outside the shared 2D package          |
| **3D support controls** | ✅ Shared when generic  | Reusable 2D pieces such as toolbars, panels, badges, drawers, and shell wrappers can live in `@vpop/ui` if they stay domain-neutral |
| **Vet domain widgets**  | ❌ Not yet shared       | Keep in the vet app until the human app reveals stable overlap                                                                      |

---

## Target Package Shape

The current codebase uses `theme/`, `components/`, `styles/`, and `utils/`. That is fine for the current stage. The target structure below describes how the package should evolve as the catalogue grows.

```text
src/
  index.ts

  styles/
    globals.css
    styles.css
    foundation.css
    components.css

  foundation/
    tokens.ts
    themes.ts
    daisyui.ts

  primitives/
    Button/
    Input/
    Select/
    Textarea/
    Checkbox/
    Radio/
    Badge/
    Avatar/
    Card/
    Tabs/
    Modal/
    Drawer/
    Tooltip/
    Spinner/
    Skeleton/

  patterns/
    FormField/
    Section/
    PageHeader/
    EmptyState/
    ConfirmDialog/
    SearchInput/
    FilterBar/
    UserMenu/
    KeyValueList/
    DataPanel/
    Toolbar/
    Panel/

  brand/
    Logo/
    BrandMark/

  hooks/
    useDisclosure.ts
    useDebouncedValue.ts
    useControllableState.ts
    useHotkeys.ts

  lib/
    cn.ts
    a11y.ts
    keyboard.ts
```

### Package layering

- **Foundation**: the shared visual language
- **Primitives**: thin, accessible, reusable controls
- **Patterns**: domain-neutral composition for repeated UX problems
- **Brand**: visual assets and branded shells
- **Hooks/lib**: reusable UI behaviour helpers only

---

## Promotion Rules

A component should enter `@vpop/ui` only when at least one of these is true:

- it is clearly domain-agnostic
- it is used across two apps or is very likely to be
- it is accessibility-sensitive and easy to misuse when rebuilt ad hoc
- it is strongly brand-defining
- it has a stable API that will not immediately require domain-specific escape hatches

A component should stay in an app when any of these are true:

- it contains veterinary or human workflow language
- it is mostly page or feature composition
- it is evolving rapidly in one product only
- it only saves a few Tailwind classes
- it would require props that leak domain assumptions into the shared API

### Practical test

If a proposed shared component needs props such as `species`, `clinicalMode`, `recordType`, `visitVariant`, or `useHumanLabels`, it probably is not ready for `@vpop/ui`.

---

## Milestone Map

```text
Phase 0 ─── Package Infrastructure ✅
  │
Phase 1 ─── Vet-First Shared Foundations + Core Primitives
  │
Phase 2 ─── Generic Patterns Proven in the Vet App
  │
Phase 3 ─── Human-App Readiness + Extraction Review
  │
Phase 4 ─── Hardening (a11y, visual regression, bundle review)
```

---

## Roadmap

### Phase 0 — Package Infrastructure ✅

> **Goal:** Working build, theming, Storybook, testing, CI, and publishing.

Completed. The package already has the technical foundation needed to scale safely.

---

### Phase 1 — Vet-First Shared Foundations + Core Primitives

> **Goal:** Build the cross-domain-safe layer required to start the veterinary app without over-designing for the human app.
> **Target:** Apr–May 2026

| #    | Task                                                                  | Est  | Depends On | Status         |
| ---- | --------------------------------------------------------------------- | ---- | ---------- | -------------- |
| 1.1  | Finalise package scope and promotion rules in docs                    | 0.5d | —          | 🟡 In progress |
| 1.2  | Stabilise foundation exports and naming conventions                   | 1d   | 1.1        | ⬜ TODO        |
| 1.3  | Input component with leading and trailing adornment support           | 2d   | —          | ⬜ TODO        |
| 1.4  | Card component for neutral surface shells                             | 1d   | —          | ⬜ TODO        |
| 1.5  | Avatar component with image and initials fallback                     | 0.5d | —          | ⬜ TODO        |
| 1.6  | Badge component for counts and compact status pills                   | 0.5d | —          | ⬜ TODO        |
| 1.7  | Document dashboard-first composition boundaries for the vet app       | 0.5d | 1.3–1.6    | ⬜ TODO        |
| 1.8  | Select component                                                      | 1.5d | —          | ⬜ TODO        |
| 1.9  | Checkbox and Radio components                                         | 1.5d | —          | ⬜ TODO        |
| 1.10 | Textarea component                                                    | 1d   | —          | ⬜ TODO        |
| 1.11 | Modal or Dialog component                                             | 2d   | —          | ⬜ TODO        |
| 1.12 | Tabs component                                                        | 1.5d | —          | ⬜ TODO        |
| 1.13 | Tooltip component                                                     | 1d   | —          | ⬜ TODO        |
| 1.14 | Spinner and Skeleton components                                       | 1d   | —          | ⬜ TODO        |
| 1.15 | Generic Section and FormField patterns                                | 1.5d | 1.3–1.10   | ⬜ TODO        |
| 1.16 | Document primitive-composition guidance for account and menu surfaces | 0.5d | 1.3–1.11   | ⬜ TODO        |

**Exit criteria:**

- all primitives are domain-neutral
- all components support `className` and `ref` forwarding
- all components have stories, a11y checks, and test coverage appropriate to risk
- the vet app can build most standard screens without local primitive duplication

---

### Phase 2 — Generic Patterns Proven in the Vet App

> **Goal:** Promote patterns from the vet app only after they demonstrate stable reuse.
> **Target:** May–Jul 2026

| #   | Task                                                   | Est     | Depends On | Status  |
| --- | ------------------------------------------------------ | ------- | ---------- | ------- |
| 2.1 | ConfirmDialog pattern                                  | 1d      | 1.9        | ⬜ TODO |
| 2.2 | EmptyState pattern                                     | 0.5d    | 1.8        | ⬜ TODO |
| 2.3 | PageHeader pattern                                     | 0.5d    | 1.8        | ⬜ TODO |
| 2.4 | SearchInput and FilterBar patterns                     | 1.5d    | 1.3, 1.4   | ⬜ TODO |
| 2.5 | Toolbar and Panel patterns for reusable 2D shells      | 1.5d    | 1.8, 1.9   | ⬜ TODO |
| 2.6 | KeyValueList and DataPanel patterns                    | 1d      | 1.8        | ⬜ TODO |
| 2.7 | Dropdown menu primitives if required by real usage     | 2d      | 1.9        | ⬜ TODO |
| 2.8 | Extraction review of vet-local components every sprint | Ongoing | Phase 1    | ⬜ TODO |

**Exit criteria:**

- every new pattern is justified by real usage in the vet app
- no shared pattern leaks veterinary language into the public API
- local app composition remains easy and does not require library edits for minor changes

---

### Phase 3 — Human-App Readiness + Extraction Review

> **Goal:** Re-evaluate what is truly shared once the human app begins.
> **Target:** When human app delivery starts

| #   | Task                                                      | Est     | Depends On        | Status  |
| --- | --------------------------------------------------------- | ------- | ----------------- | ------- |
| 3.1 | Compare vet and human UI needs by pattern, not by screen  | 2d      | Human app kickoff | ⬜ TODO |
| 3.2 | Promote genuine shared patterns from app-local code       | Ongoing | 3.1               | ⬜ TODO |
| 3.3 | Keep diverging domain widgets app-local                   | Ongoing | 3.1               | ⬜ TODO |
| 3.4 | Decide whether 3D orchestration needs a dedicated package | 1d      | Real 3D scope     | ⬜ TODO |
| 3.5 | Audit naming to keep the shared package domain-neutral    | 1d      | 3.1               | ⬜ TODO |

**Exit criteria:**

- shared abstractions are based on real overlap, not speculation
- the human app can adopt `@vpop/ui` without inheriting veterinary vocabulary
- 3D orchestration has a clear home outside the shared 2D package if needed

---

### Phase 4 — Hardening

> **Goal:** Raise confidence in accessibility, visual stability, and package quality as the catalogue expands.
> **Target:** Continuous after Phase 1; formal review after Phase 3

| #   | Task                                              | Est  | Depends On | Status  |
| --- | ------------------------------------------------- | ---- | ---------- | ------- |
| 4.1 | WCAG 2.1 AA audit for interactive components      | 2d   | Phases 1–3 | ⬜ TODO |
| 4.2 | Visual regression baselines for stable components | 1d   | Phases 1–3 | ⬜ TODO |
| 4.3 | Bundle-size and tree-shaking validation           | 1d   | Phase 1+   | ⬜ TODO |
| 4.4 | Keyboard navigation and focus restoration audit   | 1.5d | Phases 1–3 | ⬜ TODO |
| 4.5 | Public API review to remove accidental exports    | 1d   | Phase 2+   | ⬜ TODO |

**Exit criteria:**

- zero unresolved critical a11y regressions in shipped components
- stable visual baselines for the shared catalogue
- documented package boundaries and export surface
- no orchestration-heavy or domain-bound components added by accident

---

## Delivery Notes

### What ships in `@vpop/ui` first

- theme tokens and theme provider
- generic primitives
- a small set of high-value generic patterns
- shared brand assets
- 2D support controls and wrappers that can sit around imported 3D `View` surfaces without absorbing 3D orchestration

### What stays in the vet app first

- patient or animal summary widgets
- record and visit-specific panels
- workflow-heavy domain screens
- dashboard sections, sidebars, tables, recent-activity rails, and other page compositions until reuse is proven
- feature-level compositions still changing rapidly
- any 3D harness shell that coordinates scene state, overlays, tools, or modes
- any wrapper that meaningfully couples shared UI to the dedicated 3D package

### Working rule for the first product cycle

When in doubt, keep a component in the vet app and revisit extraction after the component has seen real use.

### Dashboard-first note

- SearchInput remains app-local composition of Input plus icon affordances until reuse is proven across screens.

---

## Open Questions

### Q1: How aggressively should patterns be extracted from the vet app?

**Decision needed:** Should the team accept the proposed promotion policy in [ADR-003](../architecture/decisions/003-promotion-policy-for-extracting-patterns-from-the-vet-app.md), or revise it?

**Considerations:**

- require proven reuse in more than one part of the vet app before promotion
- require domain-neutral naming before any component enters the shared package
- avoid promoting components that are still changing weekly
- avoid coupling shared UI to the standalone 3D package

---

## Related

- [Architecture Overview](../architecture/overview.md) — System design and package boundaries
- [Contributing](../guides/contributing.md) — Development workflow
- [Build Pipeline](../guides/build-pipeline.md) — Build configuration
