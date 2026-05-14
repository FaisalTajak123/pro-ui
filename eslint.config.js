/**
 * ESLint flat config for @vpop/ui.
 *
 * @see https://eslint.org/docs/latest/use/configure/configuration-files
 */
import js from '@eslint/js';
import importX from 'eslint-plugin-import-x';
import jsdoc from 'eslint-plugin-jsdoc';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import noSecrets from 'eslint-plugin-no-secrets';
import noUnsanitized from 'eslint-plugin-no-unsanitized';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import regexp from 'eslint-plugin-regexp';
import security from 'eslint-plugin-security';
import sonarjs from 'eslint-plugin-sonarjs';
import storybook from 'eslint-plugin-storybook';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default [
  // ── Core ────────────────────────────────────────────────────────────────────
  js.configs.recommended,
  ...tseslint.configs.recommended,

  // ── Global settings ─────────────────────────────────────────────────────────
  {
    name: 'vpop-ui/base',
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: {
        ...globals.es2022,
        ...globals.browser,
      },
    },
    rules: {
      'no-console': ['warn', { allow: ['warn', 'error', 'info'] }],
      'no-debugger': 'error',
      'no-var': 'error',
      'prefer-const': 'error',
      curly: ['error', 'all'],
      // TODO/FIXME must reference a GitHub issue — TODO(#123)
      'no-warning-comments': ['warn', { terms: ['todo', 'fixme', 'hack'], location: 'start' }],
    },
  },

  // ── TypeScript overrides ────────────────────────────────────────────────────
  {
    name: 'vpop-ui/typescript',
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
    },
  },

  // ── React ───────────────────────────────────────────────────────────────────
  {
    name: 'vpop-ui/react',
    files: ['**/*.tsx', '**/*.jsx'],
    plugins: {
      react,
      'react-hooks': reactHooks,
    },
    settings: {
      react: { version: 'detect' },
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      // React best practices
      'react/jsx-key': 'error',
      'react/jsx-no-target-blank': 'error',
      'react/no-danger': 'warn',
      'react/no-deprecated': 'error',
      'react/no-children-prop': 'error',
      'react/void-dom-elements-no-children': 'error',
      'react/self-closing-comp': 'error',
      'react/jsx-no-useless-fragment': 'warn',
      // Handled by TS / JSX transform
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
    },
  },

  // ── Accessibility (jsx-a11y) ────────────────────────────────────────────────
  {
    name: 'vpop-ui/a11y',
    files: ['**/*.tsx', '**/*.jsx'],
    plugins: {
      'jsx-a11y': jsxA11y,
    },
    rules: {
      ...jsxA11y.flatConfigs.recommended.rules,
    },
  },

  // ── Import ordering ─────────────────────────────────────────────────────────
  {
    name: 'vpop-ui/imports',
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    plugins: { 'import-x': importX },
    rules: {
      'import-x/order': [
        'error',
        {
          groups: ['builtin', 'external', 'internal', ['parent', 'sibling'], 'index', 'type'],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],
      'import-x/no-duplicates': 'error',
      'import-x/no-self-import': 'error',
    },
  },

  // ── Security (ISO 27001 / HIPAA) ───────────────────────────────────────────
  {
    name: 'vpop-ui/security',
    plugins: {
      security,
      'no-secrets': noSecrets,
      'no-unsanitized': noUnsanitized,
      regexp,
      sonarjs,
    },
    rules: {
      'security/detect-eval-with-expression': 'error',
      'security/detect-new-buffer': 'error',
      'security/detect-non-literal-fs-filename': 'warn',
      'security/detect-object-injection': 'warn',
      'security/detect-unsafe-regex': 'error',
      'no-secrets/no-secrets': ['error', { tolerance: 4.5 }],
      'no-unsanitized/method': 'error',
      'no-unsanitized/property': 'error',
      'regexp/no-super-linear-backtracking': 'error',
      'sonarjs/no-duplicate-string': ['warn', { threshold: 3 }],
      'no-eval': 'error',
      'no-implied-eval': 'error',
    },
  },

  // ── TSDoc-compatible docs ─────────────────────────────────────────────────
  //
  // Storybook autodocs consumes these comments for the props table.
  // Uses TSDoc-compatible tags: @param, @returns, @example, @remarks,
  // @internal, @deprecated, {@link}. @packageDocumentation on barrels.
  {
    name: 'vpop-ui/jsdoc',
    files: ['src/**/*.ts', 'src/**/*.tsx'],
    plugins: { jsdoc },
    settings: {
      jsdoc: {
        mode: 'typescript',
      },
    },
    rules: {
      // Require JSDoc on public exports
      'jsdoc/require-jsdoc': [
        'warn',
        {
          publicOnly: true,
          require: {
            FunctionDeclaration: true,
            MethodDefinition: true,
            ClassDeclaration: true,
          },
          contexts: [
            'ExportNamedDeclaration > TSInterfaceDeclaration',
            'ExportNamedDeclaration > TSTypeAliasDeclaration',
          ],
        },
      ],
      // Require meaningful content
      'jsdoc/require-description': 'warn',
      'jsdoc/require-param': 'warn',
      'jsdoc/require-param-description': 'warn',
      // Description quality — ≥20 chars
      'jsdoc/match-description': [
        'warn',
        {
          matchDescription: '.{20,}',
          message:
            'JSDoc description must be at least 20 characters — describe intent, not just the name.',
        },
      ],
      // Validate correctness
      'jsdoc/check-param-names': 'error',
      'jsdoc/check-tag-names': 'error',
      'jsdoc/check-types': 'error',
      'jsdoc/valid-types': 'error',
      'jsdoc/no-blank-blocks': 'error',
      'jsdoc/no-blank-block-descriptions': 'error',
      'jsdoc/check-alignment': 'error',
      // TypeScript handles types
      'jsdoc/require-param-type': 'off',
      'jsdoc/require-returns-type': 'off',
      // Components don't always have meaningful return descriptions
      'jsdoc/require-returns': 'off',
    },
  },

  // ── JSDoc — test overrides ──────────────────────────────────────────────
  {
    name: 'vpop-ui/jsdoc-test-overrides',
    files: ['**/*.test.*', '**/*.stories.*', 'tests/**'],
    rules: {
      'jsdoc/require-jsdoc': 'off',
      'jsdoc/require-description': 'off',
      'jsdoc/require-param': 'off',
    },
  },

  // ── Node files ──────────────────────────────────────────────────────────────
  {
    name: 'vpop-ui/node-files',
    files: ['*.config.{js,ts,mjs,cjs}', 'e2e/**/*.ts', 'tests/**/*.ts'],
    languageOptions: {
      globals: globals.node,
    },
  },

  // ── Storybook ───────────────────────────────────────────────────────────────
  ...storybook.configs['flat/recommended'],

  // ── Ignores ─────────────────────────────────────────────────────────────────
  {
    ignores: [
      'dist/**',
      'node_modules/**',
      'coverage/**',
      'storybook-static/**',
      'playwright-report/**',
    ],
  },
];
