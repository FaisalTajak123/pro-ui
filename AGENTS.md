# AGENTS.md — AI Agent Context for @vpop/ui

> This file provides context to AI coding assistants (GitHub Copilot, Cursor, etc.)
> working in the vpop-ui repository.

---

## Package Summary

**@vpop/ui** is a shared UI component library for all VPOP-PRO applications. Built on Tailwind CSS v4 and DaisyUI 5, it provides accessible, themeable components with Storybook documentation.

**Package:** `@vpop/ui` (published to GitHub Packages)
**Organisation:** [VPOP-PRO](https://github.com/VPOP-PRO) on GitHub

---

## Key Tech

- **TypeScript 6.x** — strict mode, target ES2022
- **React 19** — component framework
- **Tailwind CSS v4** + **DaisyUI 5** — styling
- **class-variance-authority (cva)** — variant management
- **Storybook 10** — component documentation and visual testing
- **tsup** — bundling (dual CJS/ESM output with declarations)
- **Vitest** — unit testing via Storybook addon + Playwright browser
- **pnpm 10.x** — package manager

---

## Source Layout

```
src/
├── index.ts         # Package barrel — @packageDocumentation
├── components/      # React components (PascalCase directories)
│   └── Button/        # Example: Button.tsx, Button.stories.tsx, Button.test.tsx, index.ts
├── styles/          # Global styles and Tailwind config
├── theme/           # DaisyUI theme configuration
└── utils/           # Shared utilities (cn, etc.)
```

### Component Directory Convention

Every component lives in a `PascalCase/` directory containing:

| File                      | Purpose                     |
| ------------------------- | --------------------------- |
| `MyComponent.tsx`         | Component implementation    |
| `MyComponent.stories.tsx` | Storybook stories           |
| `MyComponent.test.tsx`    | Vitest unit tests           |
| `index.ts`                | Barrel re-export (no logic) |

---

## Conventions

- **Standards:** Follow `vpop-project/standards/` — see the parent AGENTS.md
- **Testing:** Co-located unit tests + Storybook interaction tests
- **Coverage:** 80% statements, branches, functions, lines
- **TSDoc:** All exported components, props interfaces, and utilities have TSDoc-compatible `/** */` blocks
- **File headers:** Descriptive `/** */` header on every file; `@packageDocumentation` on barrels only
- **Styling:** Use `cva` for variant classes, `cn` utility for class merging

---

## Key Commands

| Command                | Purpose                                                |
| ---------------------- | ------------------------------------------------------ |
| `pnpm test`            | Run RTL unit tests (happy-dom, VS Code visible)        |
| `pnpm test:run`        | Run RTL unit tests once (non-watch)                    |
| `pnpm test:storybook`  | Run Storybook story tests in Chromium (Playwright)     |
| `pnpm test:coverage`   | Run RTL unit tests with coverage report                |
| `pnpm test:e2e`        | Run Playwright E2E tests against Storybook (port 6006) |
| `pnpm build`           | Build with tsup                                        |
| `pnpm typecheck`       | TypeScript type checking                               |
| `pnpm lint`            | ESLint                                                 |
| `pnpm format`          | Prettier format                                        |
| `pnpm storybook`       | Start Storybook dev server                             |
| `pnpm build-storybook` | Build Storybook static site                            |
| `pnpm changeset`       | Create a changeset for versioning                      |

### Test architecture

Two separate Vitest configurations:

- **`vitest.config.ts`** — unit tests (`*.test.tsx`) in happy-dom via `@testing-library/react`. Fully visible to the VS Code Vitest extension. Run with `pnpm test`.
- **`vitest.storybook.config.ts`** — story interaction tests (`*.stories.tsx`) in real Chromium via `@storybook/addon-vitest`. Run with `pnpm test:storybook`.
- **`playwright.config.ts`** — E2E tests against running Storybook (port 6006). Run with `pnpm test:e2e`.

---

## Current State (April 2026)

- **Bootstrapped** with 1 component (Button) — full variant, size, shape, and loading support
- **Component build-out starting** — expanding to 10+ core components

---

## Working With This Codebase

1. Run `pnpm typecheck` before committing — strict TypeScript is enforced
2. Every component needs a `.stories.tsx` and `.test.tsx` file
3. Use `cva` for variant definitions — keep variant logic in the component file
4. All props interfaces need JSDoc on every property
5. `@vpop/ui` must not depend on `@vpop/3d` — packages are independent
6. Export every component from the root `src/index.ts` barrel
