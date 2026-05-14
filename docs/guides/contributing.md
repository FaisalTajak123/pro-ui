# Contributing to @vpop/ui

> Development setup, workflow, and conventions for contributing to the UI library.

---

## Prerequisites

| Requirement | Version  |
| ----------- | -------- |
| Node.js     | ≥ 22 LTS |
| pnpm        | 10.x     |
| Git         | latest   |

---

## Setup

```bash
git clone https://github.com/VPOP-PRO/vpop-ui.git
cd vpop-ui
pnpm install
pnpm storybook
```

Storybook opens at `http://localhost:6006`.

---

## Branch Naming

Use conventional branch names:

| Prefix      | Purpose           |
| ----------- | ----------------- |
| `feat/`     | New features      |
| `fix/`      | Bug fixes         |
| `docs/`     | Documentation     |
| `refactor/` | Code refactoring  |
| `test/`     | Test improvements |

---

## Commit Messages

Conventional Commits are enforced by commitlint:

```
feat(button): add loading state
fix(button): correct disabled styling
docs(button): add usage examples
test(button): add accessibility tests
```

---

## Creating a Component

### Scaffold

```bash
mkdir -p src/components/MyComponent
```

Create these files:

```
src/components/MyComponent/
├── MyComponent.tsx            # Implementation
├── MyComponent.stories.tsx    # Stories (docs + interaction tests)
├── MyComponent.test.tsx       # Unit tests (optional — stories cover most)
└── index.ts                   # Barrel export
```

### Implement

Follow the conventions in [Architecture Overview](../architecture/overview.md):

- `forwardRef` on all components
- `className` prop for Tailwind overrides
- CVA variants for type-safe styling
- `cn()` for class merging

### Wire Up Exports

```ts
// src/components/MyComponent/index.ts
export { MyComponent, type MyComponentProps } from './MyComponent';

// src/components/index.ts — add the line:
export * from './MyComponent';
```

### Add Build Entry

```ts
// tsup.config.ts — add to entry:
'components/MyComponent/index': 'src/components/MyComponent/index.ts',
```

### Add Stories

```tsx
// MyComponent.stories.tsx
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn, expect } from 'storybook/test';
import { MyComponent } from './MyComponent';

const meta = {
  component: MyComponent,
  tags: ['autodocs'],
  args: {
    onClick: fn(),
  },
} satisfies Meta<typeof MyComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: 'My Component' },
};

export const ClickInteraction: Story = {
  args: { children: 'Click me' },
  play: async ({ canvas, args, userEvent }) => {
    const element = canvas.getByText('Click me');
    await userEvent.click(element);
    await expect(args.onClick).toHaveBeenCalled();
  },
};
```

---

## Commands

| Command              | Purpose                       |
| -------------------- | ----------------------------- |
| `pnpm storybook`     | Start Storybook dev server    |
| `pnpm build`         | Build library (tsup + styles) |
| `pnpm dev`           | Build in watch mode           |
| `pnpm test`          | Vitest watch mode             |
| `pnpm test:run`      | Vitest single run             |
| `pnpm test:coverage` | Vitest with coverage          |
| `pnpm test:e2e`      | Playwright E2E tests          |
| `pnpm test:visual`   | Visual regression tests       |
| `pnpm test:a11y`     | Accessibility tests           |
| `pnpm typecheck`     | TypeScript check (no emit)    |
| `pnpm lint`          | ESLint                        |
| `pnpm format`        | Prettier                      |
| `pnpm changeset`     | Create a version changeset    |
| `pnpm clean`         | Remove dist + artifacts       |

---

## Pull Request Process

1. Create a feature branch from `develop` (see [Releasing](./releasing.md))
2. Make changes following the conventions above
3. Run all checks:
   ```bash
   pnpm lint
   pnpm typecheck
   pnpm test:run
   ```
4. Create a changeset for version bump:
   ```bash
   pnpm changeset
   ```
5. Push and open a PR against `develop`
6. Address review feedback — `CI Success` must pass and 1 approval is required
7. Once merged to `develop`, open a PR from `develop` → `main` for release

---

## Storybook

**Live site:** [https://vpop-pro.github.io/vpop-ui/](https://vpop-pro.github.io/vpop-ui/)

Storybook is the primary component documentation. Run it locally with:

```bash
pnpm storybook   # dev server at http://localhost:6006
```

Every component with a `*.stories.tsx` file is automatically picked up — no configuration change needed. Use `tags: ['autodocs']` in the story meta to enable the auto-generated docs tab.

Storybook is deployed automatically to GitHub Pages on every push to `main` via the GitHub Actions workflow. It also builds in CI on every PR to catch regressions.

To add free-form documentation pages, create `src/**/*.mdx` files — the Storybook config picks them up automatically.

---

## Code Quality

```bash
pnpm lint          # Check for issues
pnpm lint:fix      # Auto-fix issues
pnpm format        # Format all files
pnpm format:check  # Check formatting
pnpm typecheck     # TypeScript check
```

---

## Related

- [Releasing](./releasing.md) — Branch model, publishing, versioning
- [Architecture Overview](../architecture/overview.md) — Component conventions
- [Testing Guide](./testing.md) — Storybook + Playwright testing
- [Build Pipeline](./build-pipeline.md) — How builds work
