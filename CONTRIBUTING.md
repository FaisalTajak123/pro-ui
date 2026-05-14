# Contributing to @vpop/ui

This repo contains the `@vpop/ui` component library. All changes must follow this process.

---

## Who can contribute

Only members of the [VPOP-PRO](https://github.com/VPOP-PRO) GitHub organisation can contribute. CODEOWNERS defines review requirements.

---

## What lives where

| Path                | Purpose                                | Who edits        |
| ------------------- | -------------------------------------- | ---------------- |
| `src/`              | Library source code                    | All contributors |
| `src/components/`   | UI components (PascalCase directories) | All contributors |
| `src/theme/`        | DaisyUI theme configuration            | All contributors |
| `src/utils/`        | Shared utilities (e.g. `cn`)           | All contributors |
| `tests/`            | Integration and E2E tests              | All contributors |
| `docs/`             | Documentation                          | All contributors |
| `storybook-static/` | Built Storybook — **never edit**       | Build pipeline   |
| `dist/`             | Build output — **never edit by hand**  | Build pipeline   |

---

## Getting started

See [Getting Started](docs/guides/getting-started.md) for full setup. Detailed component scaffolding, PR checklists, and development workflows are in [docs/guides/contributing.md](docs/guides/contributing.md).

```bash
git clone git@github.com:VPOP-PRO/vpop-ui.git
cd vpop-ui
pnpm install
pnpm storybook
```

Storybook opens at `http://localhost:6006`.

---

## Branch naming

Use conventional branch names:

| Prefix      | Purpose           |
| ----------- | ----------------- |
| `feat/`     | New features      |
| `fix/`      | Bug fixes         |
| `docs/`     | Documentation     |
| `refactor/` | Code refactoring  |
| `test/`     | Test improvements |
| `chore/`    | Maintenance       |

---

## Commit messages

Conventional Commits are enforced by commitlint:

```
<type>(<scope>): <description>
```

### Types

`feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`

### Scopes

Use the component name as scope: `button`, `input`, `modal`, `theme`, etc.

### Examples

```bash
feat(button): add loading state
fix(button): correct disabled styling in dark mode
docs: update theming guide
test(button): add visual regression snapshots
```

---

## Pull request process

1. Create a branch from `main`
2. Make changes and commit using conventional commits
3. Push and open a PR — CI runs automatically
4. Wait for `CI Gate` to pass
5. Request review (auto-assigned via `.github/auto-assign.yml`)
6. Address feedback
7. Merge when approved (squash merge preferred)

---

## Code quality

Before pushing:

```bash
pnpm typecheck          # TypeScript strict mode
pnpm lint               # ESLint
pnpm format:check       # Prettier
pnpm test:run           # Vitest unit tests
pnpm build-storybook    # Storybook build check
```

---

## Versioning

Version is managed via [Changesets](https://github.com/changesets/changesets):

1. `pnpm changeset` — describe what changed and pick bump level
2. Changesets are committed with the PR
3. On merge to `main`, the release workflow applies bumps and publishes to GitHub Packages

See the detailed guide at [docs/guides/contributing.md](docs/guides/contributing.md).

---

## Important

- **Never commit secrets** — enforced by TruffleHog scanning in CI
- **Always run `pnpm typecheck`** before pushing — strict TypeScript is enforced
- **Every component needs a Storybook story** — stories are the primary documentation
- **Test coverage** thresholds are enforced in CI
- **`dist/` is git-ignored** — never edit build output by hand
