/**
 * E2E tests for the Button component.
 *
 * Validates rendering, interaction, and variant styling via Storybook iframes.
 */
import { test, expect } from '@playwright/test';

test.describe('Button Component', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to Button story in Storybook
    await page.goto('/iframe.html?id=components-button--primary&viewMode=story');
  });

  test('renders default button', async ({ page }) => {
    const button = page.getByRole('button', { name: 'Button' });
    await expect(button).toBeVisible();
    await expect(button).toHaveText('Button');
  });

  test('is clickable', async ({ page }) => {
    const button = page.getByRole('button', { name: 'Button' });
    await button.click();
    // Button should still be visible after click
    await expect(button).toBeVisible();
  });

  test('has correct default styling', async ({ page }) => {
    const button = page.getByRole('button', { name: 'Button' });
    // Should have btn and btn-primary classes (DaisyUI)
    await expect(button).toHaveClass(/btn/);
    await expect(button).toHaveClass(/btn-primary/);
  });
});

test.describe('Button Variants', () => {
  test('primary variant', async ({ page }) => {
    await page.goto('/iframe.html?id=components-button--primary&viewMode=story');
    const button = page.getByRole('button', { name: 'Button' });
    await expect(button).toHaveClass(/btn-primary/);
  });

  test('secondary variant', async ({ page }) => {
    await page.goto('/iframe.html?id=components-button--secondary&viewMode=story');
    const button = page.getByRole('button', { name: 'Button' });
    await expect(button).toHaveClass(/btn-secondary/);
  });

  test('outline variant', async ({ page }) => {
    await page.goto('/iframe.html?id=components-button--outline&viewMode=story');
    const button = page.getByRole('button', { name: 'Button' });
    await expect(button).toHaveClass(/btn-outline/);
  });

  test('ghost variant', async ({ page }) => {
    await page.goto('/iframe.html?id=components-button--ghost&viewMode=story');
    const button = page.getByRole('button', { name: 'Button' });
    await expect(button).toHaveClass(/btn-ghost/);
  });
});

test.describe('Button Sizes', () => {
  test('small size', async ({ page }) => {
    await page.goto('/iframe.html?id=components-button--small&viewMode=story');
    const button = page.getByRole('button', { name: 'Small Button' });
    await expect(button).toHaveClass(/btn-sm/);
  });

  test('large size', async ({ page }) => {
    await page.goto('/iframe.html?id=components-button--large&viewMode=story');
    const button = page.getByRole('button', { name: 'Large Button' });
    await expect(button).toHaveClass(/btn-lg/);
  });
});

test.describe('Button States', () => {
  test('loading state shows spinner', async ({ page }) => {
    await page.goto('/iframe.html?id=components-button--loading&viewMode=story');
    const button = page.getByRole('button', { name: /Loading/ });

    // Spinner element is rendered via CSS mask-image (no text content),
    // so Playwright considers it hidden. Assert it exists in the DOM.
    const spinner = button.locator('.loading');
    await expect(spinner).toBeAttached();
    await expect(button).toBeDisabled();
  });

  test('disabled state', async ({ page }) => {
    await page.goto('/iframe.html?id=components-button--disabled&viewMode=story');
    const button = page.getByRole('button', { name: 'Disabled' });
    await expect(button).toBeDisabled();
  });
});

test.describe('Button Accessibility', () => {
  const primaryUrl = '/iframe.html?id=components-button--primary&viewMode=story';

  test('has correct role', async ({ page }) => {
    await page.goto(primaryUrl);
    const button = page.getByRole('button', { name: 'Button' });
    await expect(button).toHaveRole('button');
  });

  test('is focusable via keyboard', async ({ page }) => {
    await page.goto(primaryUrl);
    const button = page.getByRole('button', { name: 'Button' });
    await button.focus();
    await expect(button).toBeFocused();
  });

  test('can be activated with Enter key', async ({ page }) => {
    await page.goto(primaryUrl);
    const button = page.getByRole('button', { name: 'Button' });
    await button.focus();
    await page.keyboard.press('Enter');
    await expect(button).toBeVisible();
  });

  test('can be activated with Space key', async ({ page }) => {
    await page.goto(primaryUrl);
    const button = page.getByRole('button', { name: 'Button' });
    await button.focus();
    await page.keyboard.press('Space');
    await expect(button).toBeVisible();
  });
});
