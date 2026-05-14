# ADR-007: Dual Vitest configurations for unit and story tests

> Maintain two separate Vitest configurations — one for RTL unit tests in happy-dom, one for Storybook interaction tests in real Chromium — to balance speed and fidelity.

---

## Status

Accepted

**Date:** 2026-04-01

---

## Context

`@vpop/ui` has two distinct testing concerns:

1. **Unit tests** (`*.test.tsx`) — assert component logic, props, and accessibility using `@testing-library/react`. These should be fast, headless, and visible in the VS Code Vitest extension.
2. **Story interaction tests** (`*.stories.tsx`) — verify visual rendering and user interactions in a real browser via Storybook play functions. These need a real DOM and CSS rendering.

A single Vitest configuration cannot satisfy both requirements because:

- Unit tests need `happy-dom` for speed and IDE integration.
- Story tests need a real browser (Chromium via Playwright) for accurate rendering.
- File matching patterns differ (`*.test.tsx` vs. `*.stories.tsx`).
- Story tests use the `@storybook/addon-vitest` plugin which requires its own setup.

---

## Decision

Maintain two Vitest configuration files:

### `vitest.config.ts` — Unit tests

| Setting             | Value                                      |
| ------------------- | ------------------------------------------ |
| Test name           | `'unit'`                                   |
| Include             | `src/**/*.test.{ts,tsx}`                   |
| Environment         | `happy-dom`                                |
| Setup file          | `./src/test/setup.ts`                      |
| Plugins             | `tailwindcss()`, `react()`                 |
| Coverage provider   | `v8`                                       |
| Coverage thresholds | 80% statements, branches, functions, lines |

Run with: `pnpm test` or `pnpm test:run`

### `vitest.storybook.config.ts` — Story interaction tests

| Setting           | Value                                         |
| ----------------- | --------------------------------------------- |
| Test name         | `'storybook'`                                 |
| Include           | Implicit via `storybookTest` plugin           |
| Environment       | Real Chromium via Playwright                  |
| Browser provider  | `@vitest/browser-playwright`                  |
| Browser instances | `[{ browser: 'chromium' }]`                   |
| Setup file        | `.storybook/vitest.setup.ts`                  |
| Plugins           | `tailwindcss()`, `react()`, `storybookTest()` |
| Coverage          | Not configured                                |

Run with: `pnpm test:storybook`

### Separation principle

- **Unit tests** verify component API contracts (props, events, accessibility attributes, conditional rendering). They run in happy-dom because they don't need visual layout.
- **Story tests** verify visual rendering and user interaction flows (click, type, wait). They run in Chromium because they need real CSS rendering and browser APIs.
- **Both** pass with no tests (`passWithNoTests: true`) to avoid failures when a component has only one test type.

---

## Consequences

### Positive

- **Fast unit tests** — happy-dom runs ~10x faster than a real browser. Sub-second feedback in VS Code.
- **Accurate interaction tests** — real Chromium catches CSS rendering issues that happy-dom misses.
- **IDE integration** — the VS Code Vitest extension sees the unit config and provides inline test indicators.
- **Independent execution** — unit and story tests can be run, debugged, and CI-gated independently.
- **Coverage isolation** — coverage thresholds apply only to unit tests, avoiding inflation from story interactions.

### Negative

- **Two configs to maintain** — plugin versions and shared settings (e.g., `tailwindcss()`, `react()`) must be kept in sync across both files.
- **Story test startup cost** — Chromium launch adds ~2–4 seconds per test run. Acceptable for interaction testing.
- **Complexity for new contributors** — developers must understand which config runs which files. Mitigated by clear `pnpm test` vs. `pnpm test:storybook` scripts.

---

## Alternatives Considered

### Single Vitest Config with Browser Mode for All Tests

Run all tests in Chromium via Playwright.

- **Pros:** Single config; all tests see real CSS rendering.
- **Cons:** 10x slower unit tests; no VS Code Vitest inline indicators; overkill for logic-only assertions.
- **Why rejected:** Unit test speed and IDE integration are higher priorities than universal browser rendering.

### Single Vitest Config with happy-dom for All Tests

Run all tests (including stories) in happy-dom.

- **Pros:** Single config; fast everywhere.
- **Cons:** Story interaction tests miss visual regressions; some browser APIs unavailable in happy-dom.
- **Why rejected:** Story tests lose their primary value (visual fidelity) without a real browser.

### Jest Instead of Vitest

Use Jest for unit tests, Vitest only for story tests.

- **Pros:** Mature ecosystem; wide IDE support.
- **Cons:** Two test runners with different APIs; Jest is slower than Vitest for ESM projects; Storybook addon targets Vitest.
- **Why rejected:** Vitest is the project standard and natively supports the Storybook test addon.

---

## Related

- [ADR-001: Initial shared package boundaries and tooling](./001-initial-shared-package-boundaries-and-tooling.md)
- [Architecture Overview](../overview.md)
