# ADR-004: Dual ESM/CJS build with `"use client"` banner injection

> Ship `@vpop/ui` as dual ESM/CJS with automatic React Server Component (RSC) client boundary markers on every entry point.

---

## Status

Accepted

**Date:** 2026-04-01

---

## Context

`@vpop/ui` is consumed by React 19 applications that may adopt React Server Components. Under RSC rules, any module that uses client-side React features (hooks, event handlers, `forwardRef`) must be marked with a `"use client"` directive at the top of the file, or the consumer must wrap it in a client boundary.

The package also has multiple entry points:

| Entry             | Path                             | Purpose                      |
| ----------------- | -------------------------------- | ---------------------------- |
| `@vpop/ui`        | `src/index.ts`                   | Main barrel — all components |
| `@vpop/ui/theme`  | `src/theme/index.ts`             | ThemeProvider and hooks      |
| `@vpop/ui/button` | `src/components/Button/index.ts` | Direct Button import         |
| `@vpop/ui/cn`     | `src/utils/cn.ts`                | Class-name merge utility     |

Each entry point needs ESM and CJS output plus TypeScript declarations to support both modern bundlers and legacy `require()` consumers.

---

## Decision

Use **tsup** with the following configuration:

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
  treeshake: true,
  target: 'es2022',
  external: ['react', 'react-dom', 'class-variance-authority', 'clsx', 'tailwind-merge'],
  esbuildOptions(options) {
    options.banner = { js: '"use client";' };
  },
});
```

Key choices:

1. **Dual format** — ESM (`import`) and CJS (`require`) output for maximum compatibility.
2. **`"use client"` banner** — injected by esbuild banner into every JS output file. Inert on non-component files (e.g., `cn.ts`) but removes the need for consumers to wrap imports in client boundary modules.
3. **Code splitting** — `splitting: true` deduplicates shared chunks across entry points.
4. **External peer deps** — `react`, `react-dom`, `class-variance-authority`, `clsx`, `tailwind-merge` are externalized as peer dependencies; consumers resolve them from their own `node_modules`.
5. **ES2022 target** — matches the project standard (no unnecessary downleveling).
6. **No minification** — consumers apply their own minification during application build.

---

## Consequences

### Positive

- **Zero RSC friction** — consumers import components directly without needing to create `"use client"` wrapper files.
- **Tree-shakeable** — splitting and ESM enable bundlers to eliminate unused components.
- **Broad compatibility** — dual format supports both modern ESM-only and legacy CJS consumers.
- **Small bundle** — peer deps externalized; only component code and utility logic shipped.

### Negative

- **`"use client"` on non-component files** — the `cn` utility gets the directive despite having no React dependency. This is harmless (the directive is ignored for non-React modules) but technically imprecise.
- **Multiple entry points** — each new component or utility entry requires a tsup config update. Acceptable because entries are added infrequently.
- **Declaration generation** — `dts: true` with multi-entry can be slow; mitigated by only running on `pnpm build`.

---

## Alternatives Considered

### Per-File `"use client"` Directives

Add `"use client"` manually to each React source file instead of using a banner.

- **Pros:** More precise — only files that need it get the directive.
- **Cons:** Easy to forget; requires linting to enforce; source files carry framework-specific directives.
- **Why rejected:** The banner approach is zero-maintenance and applies uniformly.

### Single Entry Point

Ship everything from a single `src/index.ts` barrel.

- **Pros:** Simpler config, single import path.
- **Cons:** Prevents deep imports; less effective tree-shaking in some bundlers; larger chunk if splitting is disabled.
- **Why rejected:** Multiple entry points give consumers flexibility and improve chunk deduplication.

### Rollup Instead of tsup

Use Rollup with manual plugins for declarations, banners, and splitting.

- **Pros:** More granular control over bundle output.
- **Cons:** Significantly more configuration; tsup's esbuild-based pipeline is faster and simpler.
- **Why rejected:** tsup provides all needed features with minimal config.

---

## Related

- [ADR-002: Tailwind v4 CSS-first distribution model](./002-tailwind-v4-css-first-distribution-model.md)
- [Architecture Overview](../overview.md)
