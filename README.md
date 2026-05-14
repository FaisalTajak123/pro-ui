# @vpop/ui

> Shared UI component library for VPOP applications — compatible with React 18+, developed with React 19, Tailwind CSS v4, and DaisyUI 5.

[![CI](https://github.com/VPOP-PRO/vpop-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/VPOP-PRO/vpop-ui/actions/workflows/ci.yml)

## Overview

`@vpop/ui` provides accessible, themeable React components published to GitHub Packages under the `@vpop` scope. Components are styled with [Tailwind CSS v4](https://tailwindcss.com/) and [DaisyUI 5](https://daisyui.com/), with variant APIs powered by [CVA](https://cva.style/). It is consumed by the VPOP-PRO frontend application.

## Quick Start

```bash
# Configure the @vpop scope (one-time)
npm config set @vpop:registry https://npm.pkg.github.com

# Install (requires react and react-dom as peer dependencies)
pnpm add @vpop/ui
```

```css
/* app/globals.css */
@import 'tailwindcss';

@plugin "daisyui" {
  themes:
    light --default,
    dark,
    corporate;
}

@import '@vpop/ui/styles.css';
@source "../node_modules/@vpop/ui/dist/**/*.js";
```

```tsx
import { Button } from '@vpop/ui';

export function App() {
  return (
    <Button variant="primary" size="lg">
      Get Started
    </Button>
  );
}
```

## Current State

| Area       | Status      | Detail                                                |
| ---------- | ----------- | ----------------------------------------------------- |
| Build      | ✅ Complete | tsup → ESM + CJS + `.d.ts`, tree-shakeable            |
| Styling    | ✅ Complete | Tailwind CSS v4 + DaisyUI 5, CVA variants, `cn()`     |
| Theming    | ✅ Complete | Design tokens, `ThemeProvider` (light/dark/system)    |
| Testing    | ✅ Complete | Vitest (browser), Playwright E2E, visual, a11y        |
| Storybook  | ✅ Complete | Storybook 10 with autodocs, addon-vitest, addon-a11y  |
| CI/CD      | ✅ Complete | Husky, commitlint, lint-staged, Changesets publishing |
| Components | 🟡 Partial  | Button, Input, Card, Avatar, and Badge stable; remaining components planned |

## Key Commands

| Command             | Description                 |
| ------------------- | --------------------------- |
| `pnpm dev`          | Watch mode (tsup)           |
| `pnpm build`        | Production build            |
| `pnpm storybook`    | Launch Storybook dev server |
| `pnpm test:run`     | Run unit tests (Vitest)     |
| `pnpm test:e2e`     | Playwright E2E tests        |
| `pnpm typecheck`    | TypeScript type checking    |
| `pnpm lint`         | ESLint                      |
| `pnpm format:check` | Prettier check              |

See [docs/reference/commands.md](docs/reference/commands.md) for the full list.

## Documentation

| Doc                                                   | Description                      |
| ----------------------------------------------------- | -------------------------------- |
| [Getting Started](docs/guides/getting-started.md)     | Installation and setup           |
| [Architecture](docs/architecture/overview.md)         | System design and boundaries     |
| [Styling Contract](docs/guides/styling-contract.md)   | Styling ownership and CSS assets |
| [Components](docs/components/README.md)               | Component API docs               |
| [Project Plan](docs/project/plan.md)                  | Roadmap and status               |
| [Live Storybook](https://vpop-pro.github.io/vpop-ui/) | Interactive component docs       |

## Related

- [Contributing](CONTRIBUTING.md)
- [Security](SECURITY.md)
- [Standards](../vpop-project/standards/)

## Licence

See [LICENSE](LICENSE) for details.
