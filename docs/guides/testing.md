# Testing Guide

> Storybook 10 + Vitest 4 + Playwright testing strategy for `@vpop/ui`.

---

## Overview

The primary testing approach uses **Storybook 10's play functions** — stories are tests. Interaction tests run in a real Chromium browser via the Vitest addon. Playwright provides a secondary layer for visual regression and accessibility audits.

---

## Testing Strategy

| Layer                     | Tool                              | Environment    |
| ------------------------- | --------------------------------- | -------------- |
| Component interaction     | Storybook play functions + Vitest | Real browser   |
| Accessibility             | Storybook a11y addon + axe-core   | Real browser   |
| Visual regression (CI)    | Chromatic                         | Cloud          |
| Visual regression (local) | Playwright screenshots            | Local browser  |
| Unit utilities            | Vitest                            | Node / browser |

---

## Storybook Tests (Primary)

Stories **are** tests. Write `play` functions in CSF 3 format:

```tsx
// Button.stories.tsx
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn, expect } from 'storybook/test';
import { Button } from './Button';

const meta = {
  component: Button,
  tags: ['autodocs'],
  args: {
    onClick: fn(),
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: 'Button' },
};

export const ClickInteraction: Story = {
  args: { children: 'Click me' },
  play: async ({ canvas, args, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Click me' });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalled();
  },
};

export const KeyboardNavigation: Story = {
  args: { children: 'Press Enter' },
  play: async ({ canvas, args, userEvent }) => {
    const button = canvas.getByRole('button');
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalled();
  },
};
```

### Key API

| Import                           | Purpose                               |
| -------------------------------- | ------------------------------------- |
| `fn()` from `storybook/test`     | Spy on callbacks (replaces `vi.fn()`) |
| `expect()` from `storybook/test` | Assertion library                     |
| `canvas`                         | Query container (Testing Library)     |
| `userEvent`                      | User interaction simulator            |

### Query Priority

Use accessible queries first:

```tsx
canvas.getByRole('button', { name: 'Submit' }); // Best
canvas.getByLabelText('Email'); // Good
canvas.getByText('Welcome'); // OK
canvas.getByTestId('submit-button'); // Last resort
```

> ⚠️ Always `await` assertions in play functions — unawaited assertions are not logged in the Interactions panel.

---

## Running Tests

```bash
pnpm test              # Vitest watch mode
pnpm test:run          # Vitest single run
pnpm test:coverage     # Vitest with coverage
pnpm test:e2e          # Playwright all tests
pnpm test:visual       # Playwright visual regression only
pnpm test:visual:update # Update visual snapshots
pnpm test:a11y         # Playwright accessibility only
```

---

## Visual Regression Baseline Setup

Visual regression tests compare screenshots against committed baseline images. **Baselines have not been generated yet.** The visual tests will fail on first run until baselines exist.

### Generate baselines for the first time

1. Start Storybook in one terminal:

   ```bash
   pnpm storybook
   ```

2. In another terminal, update snapshots:

   ```bash
   pnpm test:visual:update
   ```

3. Review the generated PNG files in `tests/` — they will appear under a directory named after the OS/browser, e.g. `tests/button-all-variants.png-snapshots/`.

4. Commit them:

   ```bash
   git add tests/
   git commit -m "test: add initial visual regression baselines"
   ```

### Regenerate baselines after intentional visual changes

When you intentionally change the appearance of a component (new DaisyUI theme, updated variants, etc.), regenerate baselines after review:

```bash
pnpm test:visual:update
```

Then commit the updated PNGs as part of the same PR as the visual change.

> **Note:** Visual baselines are platform-dependent. Baselines taken on macOS will differ slightly from Linux CI. It is recommended to generate and update baselines in CI (`--project=chromium` only) rather than locally across different OSes.

---

## Playwright Tests (Secondary)

Playwright tests run against Storybook stories using iframe URLs.

### Component Test

```typescript
import { test, expect } from '@playwright/test';

test.describe('Button Component', () => {
  test('renders correctly', async ({ page }) => {
    await page.goto('/iframe.html?id=components-button--default&viewMode=story');
    const button = page.locator('button');
    await expect(button).toBeVisible();
    await expect(button).toHaveText('Button');
  });
});
```

### Visual Regression

```typescript
import { test, expect } from '@playwright/test';

test('Button visual appearance', async ({ page }) => {
  await page.goto('/iframe.html?id=components-button--primary&viewMode=story');
  const button = page.locator('button');
  await expect(button).toHaveScreenshot('button-primary.png');
});
```

### Accessibility Test

```typescript
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('Button has no a11y violations', async ({ page }) => {
  await page.goto('/iframe.html?id=components-button--default&viewMode=story');
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
```

### Configured Browsers

| Browser       | Device    |
| ------------- | --------- |
| Chromium      | Desktop   |
| Firefox       | Desktop   |
| WebKit        | Desktop   |
| Mobile Chrome | Pixel 5   |
| Mobile Safari | iPhone 12 |

Run a specific browser:

```bash
pnpm test:e2e --project=chromium
```

---

## Visual Regression Workflow

1. First run creates baseline screenshots
2. Subsequent runs compare against baselines
3. Differences above threshold fail the test

Update snapshots after intentional visual changes:

```bash
pnpm test:visual:update
```

Configuration in `playwright.config.ts`:

```typescript
expect: {
  toHaveScreenshot: {
    maxDiffPixels: 100,
    threshold: 0.2,
  },
}
```

---

## Tags for Filtering

```tsx
const meta = {
  component: Button,
  tags: ['autodocs', 'stable'],
} satisfies Meta<typeof Button>;

export const Experimental: Story = {
  tags: ['!stable', 'experimental'],
};
```

---

## Debugging

| Method       | Command                                              |
| ------------ | ---------------------------------------------------- |
| Trace Viewer | `npx playwright show-trace test-results/*/trace.zip` |
| Debug mode   | `pnpm test:e2e --debug`                              |
| Headed mode  | `pnpm test:e2e --headed`                             |
| UI mode      | `pnpm test:e2e --ui`                                 |
| Storybook UI | Step through tests in the Interactions panel         |

Failed tests capture screenshots, video recordings (on retry), and trace files.

---

## Best Practices

1. **Stories are tests** — Write `play` functions instead of separate test files
2. **Use accessible queries** — `getByRole` before `getByTestId`
3. **Always await assertions** — Required in play functions
4. **Test all variants** — Cover every visual state
5. **Test keyboard navigation** — Tab, Enter, Escape, Arrow keys
6. **Test accessibility** — Include axe-core tests for every component
7. **Update snapshots intentionally** — Review all changes before committing

---

## Related

- [Contributing](./contributing.md) — Development workflow and commands
- [Architecture Overview](../architecture/overview.md) — Testing strategy summary
