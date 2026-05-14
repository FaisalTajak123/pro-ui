/**
 * Storybook configuration for @vpop/ui.
 *
 * Discovers stories from `src/`, enables accessibility and docs addons,
 * and uses the React + Vite framework integration.
 *
 * @see https://storybook.js.org/docs/configure
 */
import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  /** Glob patterns for story and MDX discovery. */
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],

  /** Addons: accessibility checks, auto-docs, and Vitest integration. */
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs', '@storybook/addon-vitest'],

  /** React + Vite framework integration. */
  framework: '@storybook/react-vite',
};
export default config;
