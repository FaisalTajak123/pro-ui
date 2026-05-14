/**
 * Vitest config for @vpop/ui Storybook interaction tests.
 *
 * Runs *.stories.{ts,tsx} files as test suites inside a real Chromium browser
 * via @storybook/addon-vitest (Playwright provider). Each exported story
 * becomes a test; stories with play() functions are fully exercised.
 *
 * Usage: pnpm test:storybook
 *
 * @see https://storybook.js.org/docs/writing-tests/vitest-plugin
 */
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [tailwindcss(), react(), storybookTest({ configDir: '.storybook' })],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  test: {
    name: 'storybook',
    browser: {
      enabled: true,
      provider: playwright(),
      instances: [{ browser: 'chromium' }],
    },
    setupFiles: ['.storybook/vitest.setup.ts'],
    passWithNoTests: true,
  },
});
