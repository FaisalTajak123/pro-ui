# Releasing

> Branch model, versioning policy, and release process for `@vpop/ui`.

---

## Branch Model

```
main           ← production — releases publish from here
  └── develop  ← integration — feature work merges here first
        ├── feat/card-component
        ├── fix/button-disabled
        └── docs/theming-guide
```

| Branch    | Purpose               | Protected |
| --------- | --------------------- | --------- |
| `main`    | Production releases   | ✅        |
| `develop` | Integration & preview | ✅        |
| Feature   | Individual work items | ❌        |

### Branch naming

| Prefix      | Example                   |
| ----------- | ------------------------- |
| `feat/`     | `feat/card-component`     |
| `fix/`      | `fix/button-disabled`     |
| `docs/`     | `docs/theming-guide`      |
| `refactor/` | `refactor/cn-utility`     |
| `test/`     | `test/a11y-coverage`      |
| `chore/`    | `chore/upgrade-storybook` |

---

## Standard Release Flow

```
1. Branch from develop      →  feat/my-thing
2. Develop & create changeset  →  pnpm changeset
3. Open PR → develop        →  CI must pass, 1 review required
4. Merge to develop         →  integration validated
5. Open PR from develop → main  →  CI must pass, 1 review required
6. Merge to main            →  Changesets Action opens "Version Packages" PR
7. Merge the Version PR     →  publish to GitHub Packages + GitHub Release
```

### Hotfix (emergency)

```
1. Branch from main         →  fix/critical-regression
2. Fix & add changeset      →  pnpm changeset (patch)
3. Open PR → main           →  CI must pass, 1 review required
4. Merge to main            →  publish as above
5. Back-merge main → develop  →  keep develop in sync
```

---

## CI Gates

No PR can be merged to `main` or `develop` unless `CI Success` is green. It covers:

- Lint + type check (ESLint, Prettier, TypeScript)
- Build (tsup production build)
- Test (Vitest + Storybook interactions)
- Storybook build validation

---

## Versioning

`@vpop/ui` follows [Semantic Versioning](https://semver.org/).

| Type    | When                                          | Example           |
| ------- | --------------------------------------------- | ----------------- |
| `patch` | Bug fixes, docs, internal refactors           | `1.0.0` → `1.0.1` |
| `minor` | New components, new variants, new props       | `1.0.0` → `1.1.0` |
| `major` | Removed props, renamed exports, changed types | `1.0.0` → `2.0.0` |

### What counts as breaking

- Removing or renaming a public export
- Changing a prop's type or default value
- Removing a component variant
- Changing the required peer dependency range
- Altering CSS class structure that consumers rely on

### What does NOT count as breaking

- Adding a new component
- Adding an optional prop
- Adding a new variant
- Internal refactors with no API change

---

## Changeset workflow

### Create a changeset during development

```bash
pnpm changeset
```

Select the bump type (`patch`, `minor`, or `major`) and write a user-facing summary. A file is created in `.changeset/`:

```markdown
---
'@vpop/ui': minor
---

Added Card component with elevated and outlined variants.
```

Commit this file alongside your code changes.

### Apply changesets (automated)

On merge to `main`, the Changesets GitHub Action:

1. Collects pending changesets
2. Determines the highest bump type
3. Opens a "Version Packages" PR with updated `package.json`, `CHANGELOG.md`, and consumed changesets removed

Merging the Version PR triggers the actual publish.

### Manual publish (emergency only)

```bash
npm login --registry=https://npm.pkg.github.com
pnpm build
pnpm changeset publish
```

---

## Canary Releases

For testing unreleased changes in a consuming app before the PR merges to `main`.

1. Add the **`canary`** label to the PR
2. CI publishes under the `canary` dist-tag and posts the install command as a PR comment

Version format: `0.0.0-canary-YYYYMMDD-<short-sha>`

```bash
pnpm add @vpop/ui@canary           # latest canary
pnpm add @vpop/ui@0.0.0-canary-20260308-abc1234  # pinned
```

> ⚠️ Always upgrade to a stable release before merging your consumer PR.

---

## Release scripts

| Script                   | Purpose                                 |
| ------------------------ | --------------------------------------- |
| `pnpm changeset`         | Create a new changeset                  |
| `pnpm changeset:version` | Apply pending changesets (bump version) |
| `pnpm changeset:release` | Build and publish to GitHub Packages    |

---

## Keeping branches in sync

After merging to `main`, back-merge into `develop`:

```bash
git checkout develop
git pull origin develop
git merge origin/main
git push origin develop
```

---

## Changelog

Written from changeset summaries. Write clear, user-facing change descriptions:

```
# Good
Added Card component with elevated and outlined variants.

# Bad
misc changes
```

---

## Deprecation policy

1. Add a `@deprecated` JSDoc tag to the export
2. Log a console warning in development mode
3. Document the migration path in the changeset
4. Remove in the next major version

---

## Related

- [Contributing](./contributing.md) — Development workflow
- [Build Pipeline](./build-pipeline.md) — What gets built and how
- [Consumer Integration](./consumer-integration.md) — Canary and pre-release install
