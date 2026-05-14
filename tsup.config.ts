/**
 * tsup build config for @vpop/ui
 * Bundles ESM/CJS with TypeScript declarations and tree-shaking
 * @see https://tsup.egoist.dev/
 */
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    'theme/index': 'src/theme/index.ts',
    'components/Avatar/index': 'src/components/Avatar/index.ts',
    'components/Badge/index': 'src/components/Badge/index.ts',
    'components/Button/index': 'src/components/Button/index.ts',
    'components/Card/index': 'src/components/Card/index.ts',
    'components/Input/index': 'src/components/Input/index.ts',
    'utils/cn': 'src/utils/cn.ts',
  },
  // Output formats - ESM for modern bundlers, CJS for legacy
  format: ['esm', 'cjs'],
  // Generate TypeScript declarations
  dts: {
    compilerOptions: {
      ignoreDeprecations: '6.0',
    },
  },
  // Split chunks for better tree-shaking
  splitting: true,
  // Source maps for debugging
  sourcemap: true,
  // Clean output directory before build
  clean: true,
  // Excluded from bundle — resolved from installed package dependencies at runtime
  external: ['react', 'react-dom', 'class-variance-authority', 'clsx', 'tailwind-merge'],
  // Minify for production
  minify: false, // Let consumers minify
  // Tree-shaking
  treeshake: true,
  // Target modern browsers
  target: 'es2022',
  // Output directory
  outDir: 'dist',
  // Prepend "use client" directive to all entries for RSC compatibility.
  // Inert on non-component files; removes the need for client boundary
  // wrappers in RSC-based consumers.
  esbuildOptions(options) {
    options.banner = {
      js: '"use client";',
    };
  },
});
