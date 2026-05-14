# ADR-002: Tailwind v4 CSS-first distribution model

> Keep `@vpop/ui` on a Tailwind v4 CSS-first distribution model, with a package stylesheet entry point for consumption and shared theme definitions as first-class assets.

---

## Status

Accepted

**Date:** 2026-04-01

---

## Context

The current package build copies a global stylesheet to `dist/styles.css`. As Tailwind CSS v4 moves configuration and theme sharing further into CSS using `@import`, `@theme`, `@source`, and related directives, the repo needed a decision on whether to keep shipping a package stylesheet entry point, move toward a preset-first model, or adopt another distribution strategy.

Tailwind v4 documentation indicates that:

- Tailwind is now configured primarily through CSS imports and directives.
- Shared theme variables can be published in their own CSS files and imported across projects.
- CSS variables and `@theme` are the preferred mechanism for sharing design tokens.
- JavaScript config remains supported for compatibility, but is no longer the primary direction.

---

## Decision

`@vpop/ui` will keep a CSS-first distribution model.

- Continue shipping a package stylesheet entry point for immediate consumer use.
- Treat shared theme and foundation CSS as first-class package assets rather than relying on a JavaScript preset as the primary integration surface.
- Prefer Tailwind v4 CSS theme sharing using `@theme` and `@import` for cross-project design tokens.
- Do not pursue CSS-in-JS or a JS-config-first migration path.
- Revisit the exact exported CSS entry points as the package grows, but keep the architectural direction CSS-first.

---

## Consequences

### Positive

- Aligns the package with Tailwind v4's documented direction.
- Makes theme sharing across apps straightforward using importable CSS assets.
- Keeps consumer setup simple for teams that want a single package stylesheet entry point.
- Avoids binding the package to legacy config patterns that Tailwind is moving away from.

### Negative

- Consumers may still need clear guidance on when to import the default package stylesheet versus narrower shared theme CSS assets.
- Library authors must be disciplined about CSS entry points and source detection.
- Some advanced consumer customization may require additional documentation around `@source` and CSS imports.

---

## Alternatives Considered

### Alternative 1: Move to a JavaScript preset-first model

- Pros: Familiar to teams coming from Tailwind v3 presets.
- Cons: Less aligned with Tailwind v4's CSS-driven direction.
- Why rejected: Tailwind v4 now prefers CSS-based theme sharing and configuration.

### Alternative 2: Ship only a single package stylesheet with no shared theme asset strategy

- Pros: Very simple consumer story.
- Cons: Harder to share and evolve design tokens cleanly across apps.
- Why rejected: It weakens token sharing and ignores Tailwind v4's `@theme` model.

### Alternative 3: Migrate to CSS-in-JS

- Pros: Co-located runtime styling logic.
- Cons: Conflicts with the chosen Tailwind + DaisyUI direction and adds unnecessary complexity.
- Why rejected: The team explicitly prefers Tailwind and DaisyUI all the way.

---

## Related

- [Project Plan](../../project/plan.md)
- [Architecture Overview](../overview.md)
