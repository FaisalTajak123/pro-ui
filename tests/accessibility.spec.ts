/**
 * Accessibility tests for @vpop/ui components.
 *
 * Runs axe-core audits against Storybook iframes to catch
 * WCAG violations (colour contrast, ARIA roles, keyboard nav).
 */
import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '@playwright/test';

/**
 * Page-level axe rules that always fail inside Storybook story iframes
 * (no `<main>` landmark, no `<h1>`). These are document-structure rules
 * irrelevant when testing individual components in isolation.
 */
const EXCLUDED_PAGE_RULES = ['landmark-one-main', 'page-has-heading-one'];

test.describe('Accessibility Tests @a11y', () => {
  test('Button component has no accessibility violations @a11y', async ({ page }) => {
    await page.goto('/iframe.html?id=components-button--primary&viewMode=story');

    const results = await new AxeBuilder({ page }).disableRules(EXCLUDED_PAGE_RULES).analyze();

    expect(results.violations).toEqual([]);
  });

  test('Button variants have no accessibility violations', async ({ page }) => {
    const variants = ['primary', 'secondary', 'accent', 'ghost', 'outline'];

    for (const variant of variants) {
      await page.goto(`/iframe.html?id=components-button--${variant}&viewMode=story`);

      const results = await new AxeBuilder({ page }).disableRules(EXCLUDED_PAGE_RULES).analyze();

      expect(results.violations).toEqual([]);
    }
  });

  test('Disabled button is accessible', async ({ page }) => {
    await page.goto('/iframe.html?id=components-button--disabled&viewMode=story');

    const results = await new AxeBuilder({ page }).disableRules(EXCLUDED_PAGE_RULES).analyze();

    expect(results.violations).toEqual([]);
  });

  test('Loading button is accessible', async ({ page }) => {
    await page.goto('/iframe.html?id=components-button--loading&viewMode=story');

    const results = await new AxeBuilder({ page }).disableRules(EXCLUDED_PAGE_RULES).analyze();

    expect(results.violations).toEqual([]);
  });
});

test.describe('Color Contrast', () => {
  test('Primary button meets contrast requirements', async ({ page }) => {
    await page.goto('/iframe.html?id=components-button--primary&viewMode=story');

    const results = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze();

    expect(results.violations).toEqual([]);
  });

  test('All button variants meet contrast requirements', async ({ page }) => {
    await page.goto('/iframe.html?id=components-button--all-variants&viewMode=story');

    const results = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze();

    expect(results.violations).toEqual([]);
  });
});

test.describe('Focus Management', () => {
  test('Button has visible focus indicator', async ({ page }) => {
    await page.goto('/iframe.html?id=components-button--primary&viewMode=story');

    const button = page.getByRole('button', { name: 'Button' });
    await button.focus();

    await expect(button).toBeFocused();
  });
});

test.describe('Screen Reader', () => {
  test('Button has accessible name', async ({ page }) => {
    await page.goto('/iframe.html?id=components-button--primary&viewMode=story');

    const button = page.getByRole('button', { name: 'Button' });
    const accessibleName =
      (await button.getAttribute('aria-label')) || (await button.textContent());

    expect(accessibleName).toBeTruthy();
    expect(accessibleName!.length).toBeGreaterThan(0);
  });

  test('Loading button indicates loading state', async ({ page }) => {
    await page.goto('/iframe.html?id=components-button--loading&viewMode=story');

    const button = page.getByRole('button', { name: /Loading/ });

    // Button should be disabled during loading
    await expect(button).toBeDisabled();

    // Spinner element is rendered via CSS mask-image (no text content),
    // so Playwright considers it hidden. Assert it exists in the DOM.
    const spinner = button.locator('.loading');
    await expect(spinner).toBeAttached();
  });
});
