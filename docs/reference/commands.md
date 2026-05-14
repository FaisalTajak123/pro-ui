# Command Reference

> All pnpm scripts available in the `@vpop/ui` repository.

---

## Development

| Command          | Description                                           |
| ---------------- | ----------------------------------------------------- |
| `pnpm dev`       | Start tsup in watch mode (rebuilds on file changes)   |
| `pnpm storybook` | Start Storybook dev server at `http://localhost:6006` |

---

## Build

| Command                | Description                        |
| ---------------------- | ---------------------------------- |
| `pnpm build`           | Build library (tsup + copy styles) |
| `pnpm build:styles`    | Copy package CSS assets to `dist/` |
| `pnpm build-storybook` | Build static Storybook site        |

---

## Quality

| Command             | Description                               |
| ------------------- | ----------------------------------------- |
| `pnpm typecheck`    | TypeScript type checking (`tsc --noEmit`) |
| `pnpm lint`         | Run ESLint on `src/`                      |
| `pnpm lint:fix`     | Run ESLint with auto-fix                  |
| `pnpm format`       | Format all files with Prettier            |
| `pnpm format:check` | Check formatting without writing          |

---

## Testing

| Command                   | Description                        |
| ------------------------- | ---------------------------------- |
| `pnpm test`               | Run Vitest (interactive mode)      |
| `pnpm test:run`           | Run Vitest once (CI mode)          |
| `pnpm test:watch`         | Run Vitest in watch mode           |
| `pnpm test:ui`            | Run Vitest with browser UI         |
| `pnpm test:coverage`      | Run Vitest with coverage report    |
| `pnpm test:e2e`           | Run Playwright end-to-end tests    |
| `pnpm test:e2e:ui`        | Run Playwright with interactive UI |
| `pnpm test:e2e:headed`    | Run Playwright in headed browser   |
| `pnpm test:visual`        | Run visual regression tests only   |
| `pnpm test:visual:update` | Update visual regression snapshots |
| `pnpm test:a11y`          | Run accessibility tests only       |

---

## Release

| Command                  | Description                                                 |
| ------------------------ | ----------------------------------------------------------- |
| `pnpm changeset`         | Create a new changeset describing a change                  |
| `pnpm changeset:version` | Apply pending changesets (bumps version, updates CHANGELOG) |
| `pnpm changeset:release` | Build library and publish to GitHub Packages                |

---

## Maintenance

| Command      | Description                                                 |
| ------------ | ----------------------------------------------------------- |
| `pnpm clean` | Remove `dist/`, `node_modules/`, test artifacts, and caches |

---

## Common workflows

### Day-to-day development

```bash
pnpm storybook      # Develop with live preview
pnpm test:watch     # TDD with auto-rerun
pnpm typecheck      # Check types before commit
```

### Before pushing a PR

```bash
pnpm typecheck
pnpm lint
pnpm format:check
pnpm test:run
pnpm build
pnpm build-storybook
```

### Adding a new component

```bash
# 1. Create component files in src/components/MyComponent/
# 2. Add Storybook story
# 3. Add to src/index.ts barrel export
# 4. Update tsup.config.ts entry points
# 5. Build and verify
pnpm build
pnpm storybook
pnpm test:run
```

---

## Related

- [Build Pipeline](../guides/build-pipeline.md) — how the build works
- [Testing](../guides/testing.md) — testing strategy and patterns
- [Contributing](../guides/contributing.md) — development workflow
