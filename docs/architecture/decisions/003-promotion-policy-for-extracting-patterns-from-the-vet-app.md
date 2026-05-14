# ADR-003: Promotion policy for extracting patterns from the vet app

> Define a concrete promotion threshold for moving vet-local UI into `@vpop/ui`.

---

## Status

**Accepted**

**Date:** 2026-04-01

---

## Context

The package strategy is explicitly vet-first. That keeps `@vpop/ui` from being polluted by premature abstractions, but it leaves one unresolved operating question: when is a vet-local component mature enough to promote into the shared package?

Without a concrete threshold, the team risks drifting into one of two failure modes:

- promoting components too early and locking veterinary assumptions into the shared API
- waiting too long and duplicating the same pattern in inconsistent ways across the codebase

The team needs a simple policy that is easy to apply during normal delivery work.

---

## Decision

Adopt the following promotion policy for vet-local UI.

A vet-local component or pattern should move into `@vpop/ui` only when **all** of the following are true:

1. It has been used in at least **two distinct areas** of the veterinary app, or has one existing use plus one immediate committed reuse.
2. Its public name and props can be made **domain-neutral** without awkward translation.
3. Its shape has been **stable for at least one sprint**, meaning the component is no longer changing every few days.
4. Centralising it reduces total complexity more than it adds, including docs, stories, and tests.
5. It can be implemented using shared primitives and does not require importing app business logic, routing, auth, or 3D package internals.

A component should **not** be promoted yet if any of the following are true:

- it still contains veterinary vocabulary in names, slots, or prop contracts
- it primarily exists to save a handful of Tailwind classes
- it is really a page fragment or feature-specific composition
- it requires product-specific conditionals or flags to stay reusable
- it would pull `@vpop/ui` into the standalone 3D package boundary

### Review checklist

Before promotion, reviewers should answer these five questions:

1. Is this reused enough to justify a shared maintenance cost?
2. Can this be renamed without veterinary language leaking through?
3. Has the API stopped shifting?
4. Does moving it simplify app code overall?
5. Can it stay fully app-agnostic?

If the answer to any question is no, the component stays in the app.

---

## Consequences

### Positive

- Gives the team a concrete default instead of relying on instinct each time.
- Preserves the vet-first strategy without blocking legitimate reuse.
- Makes shared-package growth slower but higher quality.
- Encourages shared patterns to be built from primitives rather than app-specific wrappers.

### Negative

- Some reusable-looking components will remain app-local longer than some developers would prefer.
- The “stable for one sprint” rule is a heuristic and may need exceptions.
- Promotion reviews add a small amount of process overhead.

---

## Alternatives Considered

### Alternative 1: Promote as soon as a component is reused twice

- Pros: Faster extraction, less duplication.
- Cons: Encourages premature abstraction before the API settles.
- Why rejected: Reuse count alone is not enough in a vet-first rollout.

### Alternative 2: Wait until the human app exists before promoting almost anything

- Pros: Very low risk of shared-package pollution.
- Cons: Too conservative; misses obvious shared wins in primitives and generic patterns.
- Why rejected: It would slow down convergence unnecessarily.

### Alternative 3: Leave promotion decisions fully ad hoc

- Pros: Maximum flexibility.
- Cons: Inconsistent decisions and recurring team debate.
- Why rejected: The team asked for a clearer operating model.

---

## Related

- [Project Plan](../../project/plan.md)
- [ADR-001](./001-initial-shared-package-boundaries-and-tooling.md)
