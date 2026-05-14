# Build Pipeline

> How `@vpop/ui` is built, bundled, and prepared for distribution.

---

## Overview

The build produces dual-format (ESM + CJS) bundles with TypeScript declarations and a package stylesheet entry point. Consumers get tree-shakeable imports with full type safety.

```
src/ → tsup → dist/
                ├── index.js / index.cjs        (root barrel)
                ├── theme/index.js / .cjs       (theme subpath)
                ├── components/Button/index.js  (deep import)
                ├── utils/cn.js                 (utility)
                ├── *.d.ts / *.d.cts            (type declarations)
                ├── styles.css                  (aggregate stylesheet entry point)
                ├── foundation.css              (shared foundation styles)
                └── components.css              (shared component styles)
```

---

## tsup Configuration

The build is configured in `tsup.config.ts`:

```ts
export default defineConfig({
  entry: {
    index: 'src/index.ts',
    'theme/index': 'src/theme/index.ts',
    'components/Button/index': 'src/components/Button/index.ts',
    'utils/cn': 'src/utils/cn.ts',
  },
  format: ['esm', 'cjs'],
  dts: true,
  splitting: true,
  sourcemap: true,
  clean: true,
  external: ['react', 'react-dom', 'class-variance-authority', 'clsx', 'tailwind-merge'],
  minify: false,
  treeshake: true,
  target: 'es2022',
  outDir: 'dist',
  esbuildOptions(options) {
    options.banner = { js: '"use client";' };
  },
});
```

### Key Settings

| Setting     | Value                                                 | Why                                               |
| ----------- | ----------------------------------------------------- | ------------------------------------------------- |
| `format`    | `['esm', 'cjs']`                                      | Dual format for modern and legacy bundlers        |
| `dts`       | `true`                                                | Generate `.d.ts` and `.d.cts` declaration files   |
| `splitting` | `true`                                                | Code-split shared chunks for smaller deep imports |
| `external`  | `react`, `react-dom`, `cva`, `clsx`, `tailwind-merge` | Peer/runtime dependencies — never bundled         |
| `minify`    | `false`                                               | Let consumers minify in their own build           |
| `treeshake` | `true`                                                | Remove unused exports within the library          |
| `target`    | `es2022`                                              | Modern syntax — matches `tsconfig.json`           |
| `banner`    | `"use client";`                                       | React Server Components compatibility in Next.js  |

---

## Build Commands

```bash
pnpm build            # Full build (tsup + copy styles)
pnpm dev              # Watch mode (tsup --watch, no styles)
pnpm build:styles     # Copy package CSS assets → dist/
```

The `build` script runs two steps:

1. `tsup` — Compile TypeScript to ESM + CJS with declarations
2. `pnpm build:styles` — Copy `src/styles/styles.css`, `foundation.css`, and `components.css` into `dist/`

---

## Entry Points

Each entry in `tsup.config.ts` maps to a subpath export in `package.json`:

| Entry                     | Import Path                  | Contains                  |
| ------------------------- | ---------------------------- | ------------------------- |
| `index`                   | `@vpop/ui`                   | Root barrel (all exports) |
| `theme/index`             | `@vpop/ui/theme`             | ThemeProvider, tokens     |
| `components/Button/index` | `@vpop/ui/components/Button` | Button component          |
| `utils/cn`                | `@vpop/ui/utils/cn`          | Class merge utility       |

### Adding a New Entry

When adding a component:

1. Add an entry to `tsup.config.ts`:

   ```ts
   'components/MyComponent/index': 'src/components/MyComponent/index.ts',
   ```

2. Add an export path to `package.json` (the wildcard `./components/*` covers this automatically)

3. Rebuild: `pnpm build`

---

## Package Exports

The `exports` field in `package.json` defines resolution for consumers:

```json
{
  "exports": {
    ".": { "import": "./dist/index.js", "require": "./dist/index.cjs" },
    "./theme": { "import": "./dist/theme/index.js", "require": "./dist/theme/index.cjs" },
    "./components/*": {
      "import": "./dist/components/*/index.js",
      "require": "./dist/components/*/index.cjs"
    },
    "./foundation.css": "./dist/foundation.css",
    "./components.css": "./dist/components.css",
    "./styles.css": "./dist/styles.css",
    "./package.json": "./package.json"
  }
}
```

---

## Styles

The CSS pipeline is currently a simple file copy. Public package CSS assets are copied from `src/styles/` into `dist/` without compilation.

That means `@vpop/ui/styles.css`, `@vpop/ui/foundation.css`, and `@vpop/ui/components.css` are package stylesheet assets processed by the consumer build, not standalone compiled CSS bundles.

Consumers should import it from the app root stylesheet, alongside their own Tailwind and DaisyUI setup:

```css
@import 'tailwindcss';
@plugin "daisyui" {
  themes:
    light --default,
    dark;
}

@import '@vpop/ui/styles.css';
@source "../node_modules/@vpop/ui/dist/**/*.js";
```

See [Styling Contract](./styling-contract.md) for the target asset structure.

---

## Development Mode

```bash
pnpm dev
```

Runs tsup in watch mode. Changes to TypeScript source are rebuilt instantly. Note: styles are not watched — run `pnpm build:styles` manually after CSS changes.

For interactive development, use Storybook instead:

```bash
pnpm storybook
```

---

## Related

- [Releasing](./releasing.md) — Release to GitHub Packages, versioning, branch model
- [Architecture Overview](../architecture/overview.md) — Build summary
