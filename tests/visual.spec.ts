/**
 * Visual regression tests for @vpop/ui components.
 *
 * Captures screenshots of each component variant and compares
 * against stored baselines via Playwright's `toHaveScreenshot`.
 */
import { test, expect } from '@playwright/test';

test.describe('Visual Regression Tests @visual', () => {
  test('Button - all variants @visual', async ({ page }) => {
    await page.goto('/iframe.html?id=components-button--all-variants&viewMode=story');
    await expect(page).toHaveScreenshot('button-all-variants.png');
  });

  test('Button - primary', async ({ page }) => {
    await page.goto('/iframe.html?id=components-button--primary&viewMode=story');
    await expect(page.getByRole('button', { name: 'Button' })).toHaveScreenshot(
      'button-primary.png',
    );
  });

  test('Button - secondary', async ({ page }) => {
    await page.goto('/iframe.html?id=components-button--secondary&viewMode=story');
    await expect(page.getByRole('button', { name: 'Button' })).toHaveScreenshot(
      'button-secondary.png',
    );
  });

  test('Button - loading state', async ({ page }) => {
    await page.goto('/iframe.html?id=components-button--loading&viewMode=story');
    await expect(page.getByRole('button', { name: /Loading/ })).toHaveScreenshot(
      'button-loading.png',
    );
  });

  test('Button - disabled state', async ({ page }) => {
    await page.goto('/iframe.html?id=components-button--disabled&viewMode=story');
    await expect(page.getByRole('button', { name: 'Disabled' })).toHaveScreenshot(
      'button-disabled.png',
    );
  });

  test('Button - sizes', async ({ page }) => {
    await page.goto('/iframe.html?id=components-button--all-sizes&viewMode=story');
    await expect(page).toHaveScreenshot('button-sizes.png');
  });
});

test.describe('Dark Mode Visual Regression', () => {
  test.use({ colorScheme: 'dark' });

  test('Button - primary in dark mode', async ({ page }) => {
    await page.goto('/iframe.html?id=components-button--primary&viewMode=story&globals=theme:dark');
    await expect(page.getByRole('button', { name: 'Button' })).toHaveScreenshot(
      'button-primary-dark.png',
    );
  });
});

test.describe('Responsive Visual Regression', () => {
  test('Button on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/iframe.html?id=components-button--primary&viewMode=story');
    await expect(page.getByRole('button', { name: 'Button' })).toHaveScreenshot(
      'button-mobile.png',
    );
  });

  test('Button on tablet viewport', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/iframe.html?id=components-button--primary&viewMode=story');
    await expect(page.getByRole('button', { name: 'Button' })).toHaveScreenshot(
      'button-tablet.png',
    );
  });
});
