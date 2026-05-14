/**
 * Lint-staged config for @vpop/ui.
 *
 * Runs Prettier and ESLint on staged files before each commit.
 *
 * @see https://github.com/lint-staged/lint-staged
 */
const prettierWrite = 'prettier --write';

export default {
  // JavaScript/TypeScript - Format then lint
  '*.{js,jsx,ts,tsx,mjs,cjs}': [prettierWrite, 'eslint --fix'],

  // Data/Config files - Format only
  '*.{json,yaml,yml}': [prettierWrite],

  // Markdown - Format only
  '*.md': [prettierWrite],
};
