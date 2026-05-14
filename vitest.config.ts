/**
 * Vitest config for @vpop/ui unit tests.
 *
 * Runs *.test.{ts,tsx} files in happy-dom — fully visible to the VS Code
 * Vitest extension and CLI coverage reporting.
 *
 * Story interaction tests (Chromium/Playwright) are configured separately
 * in vitest.storybook.config.ts and run via `pnpm test:storybook`.
 *
 * @see https://vitest.dev/config/
 */
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [tailwindcss(), react()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  test: {
    name: 'unit',
    include: ['src/**/*.test.{ts,tsx}'],
    environment: 'happy-dom',
    setupFiles: ['./src/test/setup.ts'],
    passWithNoTests: true,
    coverage: {
      provider: 'v8',
      exclude: ['**/*.test.{ts,tsx}', '**/*.stories.{ts,tsx}', '**/index.ts', '**/*.d.ts'],
      thresholds: {
        statements: 80,
        branches: 80,
        functions: 80,
        lines: 80,
      },
    },
  },
});
