# ADR-001: Initial shared package boundaries and tooling

> Record the initial package-boundary, component-strategy, and testing decisions for `@vpop/ui`.

---

## Status

Accepted

**Date:** 2026-04-01

---

## Context

`@vpop/ui` is being built during a vet-first rollout, with the human app following later. The repo needed a clear decision on what belongs in the shared 2D package now, what should remain app-local, and which tooling choices should be treated as the current default instead of staying open indefinitely.

Several questions were resolved together:

- whether the 3D harness belongs in `@vpop/ui`
- whether the user settings menu should start as a shared component
- whether the package should stay Tailwind + DaisyUI based
- whether to favour lightweight primitives over a heavier abstraction stack
- whether Playwright and Storybook are sufficient for testing for now
- whether theme toggle behaviour belongs in the package or in host apps

---

## Decision

`@vpop/ui` remains the shared 2D presentation package.

- The 3D system remains its own standalone package.
- Imported 3D `View` components may be wrapped by app-level or 3D-specific code, but the 3D harness does not move into `@vpop/ui`.
- Shared 2D controls around 3D surfaces may live in `@vpop/ui` if they remain generic.
- User settings and account menus start as composition of primitives, not as a promoted shared component.
- The package stays on Tailwind CSS + DaisyUI.
- The component strategy stays lightweight and avoids heavier primitive frameworks by default.
- Visual regression testing stays on Playwright for now.
- Component interaction testing stays on Storybook play functions plus Playwright for now.
- Theme toggle behaviour remains owned by host apps, not by `@vpop/ui`.

---

## Consequences

### Positive

- Keeps the shared package focused on 2D presentation rather than product orchestration.
- Avoids premature abstraction for menu and account flows.
- Matches the team preference for Tailwind + DaisyUI and lightweight composition.
- Keeps the current test stack simple and already aligned with the repo setup.
- Reduces the chance that the human app inherits veterinary or 3D-specific assumptions.

### Negative

- Some wrappers and compositions will be duplicated across apps until promotion is justified.
- Without a promoted shared menu, consistency for account surfaces depends on team discipline.
- Lightweight primitives may require more internal accessibility work than a heavier prebuilt primitive library.

---

## Alternatives Considered

### Alternative 1: Move the 3D harness into `@vpop/ui`

- Pros: Fewer packages, potentially centralised wrappers.
- Cons: Mixes 2D presentation with 3D orchestration and package-specific concerns.
- Why rejected: It weakens package boundaries and makes the shared UI library too coupled to the 3D system.

### Alternative 2: Promote a shared `UserMenu` immediately

- Pros: Faster consistency for account surfaces.
- Cons: Risks over-designing a pattern before actual reuse is understood.
- Why rejected: The current requirement is to keep this simple and primitive-first.

### Alternative 3: Add Radix or another heavier primitive layer now

- Pros: Strong built-in accessibility defaults for some complex components.
- Cons: More dependency weight and more abstraction than the team wants right now.
- Why rejected: The chosen direction is explicitly lightweight.

### Alternative 4: Add more testing layers immediately

- Pros: Potentially more granular component assertions.
- Cons: More tooling overlap and maintenance.
- Why rejected: Storybook play functions and Playwright are sufficient for the current stage.

---

## Related

- [Project Plan](../../project/plan.md)
- [Architecture Overview](../overview.md)
