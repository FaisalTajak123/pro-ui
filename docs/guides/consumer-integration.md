# Consumer Integration

> Setting up a host application to use `@vpop/ui` from GitHub Packages.

---

## Prerequisites

| Requirement | Detail                                         |
| ----------- | ---------------------------------------------- |
| Node.js     | ≥ 22 LTS                                       |
| pnpm        | 10.x (recommended) or npm                      |
| GitHub      | Organisation access + PAT with `read:packages` |

---

## Quick Start

### Create a GitHub Token

1. Go to **GitHub → Settings → Developer settings → Personal access tokens**
2. Generate a classic token with `read:packages` scope
3. Copy the token (starts with `ghp_`)

### Configure Authentication

Add to your shell profile (`~/.zshrc` or `~/.bashrc`):

```bash
export GITHUB_TOKEN=ghp_your_token_here
```

Reload with `source ~/.zshrc`.

### Configure Project

Create `.npmrc` in your project root:

```ini
@vpop:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

> ⚠️ Never commit tokens to your repository. Use environment variables.

### Install

```bash
pnpm add @vpop/ui
```

---

## Tailwind CSS v4 Setup

The library requires Tailwind CSS v4 with DaisyUI. Add to your main CSS file:

```css
/* app/globals.css */
@import 'tailwindcss';

@plugin "daisyui" {
  themes:
    light --default,
    dark,
    corporate;
}

@import '@vpop/ui/styles.css';

/* Include library source for class scanning */
@source "../node_modules/@vpop/ui/dist/**/*.js";
```

> The library ships with `light`, `dark`, `corporate`, `business`, `nord`, and `sunset`.
> You can use any of these, or any other [DaisyUI theme](https://daisyui.com/docs/themes/),
> or define a fully custom theme. See the [Theming guide](./theming.md) for details.

### CSS Entry-Point Strategy

Current consumer setup is intentionally simple:

- import `@vpop/ui/styles.css` once at the app root
- import it after `tailwindcss` and before app-specific overrides
- enable DaisyUI in the app stylesheet
- include `@source` for the package build output so Tailwind detects library classes correctly

```css
@import 'tailwindcss';

@plugin "daisyui" {
  themes:
    light --default,
    dark,
    corporate;
}

@import '@vpop/ui/styles.css';

@source "../node_modules/@vpop/ui/dist/**/*.js";
```

Current recommendation:

- keep `@vpop/ui/styles.css` as the default integration path
- use `@vpop/ui/foundation.css` or `@vpop/ui/components.css` only when a consumer genuinely needs narrower control
- stay aligned with Tailwind v4's CSS-first model rather than moving configuration responsibility into JavaScript presets

See the [Styling Contract](./styling-contract.md) for the full ownership model and target asset structure.

---

## Framework Setup

### Next.js App Router

The library includes `"use client"` directives, so components work out of the box.

```tsx
// app/layout.tsx
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light">
      <body>{children}</body>
    </html>
  );
}
```

```tsx
// app/page.tsx
import { Button } from '@vpop/ui';

export default function Home() {
  return (
    <main className="p-8">
      <Button variant="primary" size="lg">
        Welcome to VPOP
      </Button>
    </main>
  );
}
```

### Vite + React

Install the Tailwind CSS v4 Vite plugin:

```bash
pnpm add -D @tailwindcss/vite
```

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwindcss(), react()],
});
```

Import your app stylesheet in your entry point:

```tsx
// src/main.tsx
import './index.css';
```

---

## Direct Imports

For optimal tree-shaking, import components directly:

```tsx
// Barrel import (convenient)
import { Button } from '@vpop/ui';

// Direct import (smaller bundle)
import { Button } from '@vpop/ui/components/Button';
```

Direct component imports reduce JavaScript pulled into the bundle, but CSS is still expected to be loaded once through the app root stylesheet that imports `@vpop/ui/styles.css`.

---

## TypeScript Configuration

Ensure your `tsconfig.json` supports the package exports:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["DOM", "DOM.Iterable", "ES2022"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "jsx": "react-jsx"
  }
}
```

---

## CI/CD Authentication

### GitHub Actions

```yaml
# .github/workflows/ci.yml
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm
          registry-url: https://npm.pkg.github.com
          scope: '@vpop'
      - run: pnpm install --frozen-lockfile
        env:
          NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

### Vercel / Netlify

Add `GITHUB_TOKEN` as an environment variable in your deployment platform settings.

---

## Keeping Packages Updated

```bash
pnpm outdated @vpop/ui
pnpm update @vpop/ui
```

Add Dependabot to watch for updates:

```yaml
# .github/dependabot.yml
version: 2
registries:
  github-npm:
    type: npm-registry
    url: https://npm.pkg.github.com
    replaces-base: false
updates:
  - package-ecosystem: npm
    directory: /
    schedule:
      interval: weekly
    registries:
      - github-npm
    groups:
      vpop-packages:
        patterns:
          - '@vpop/*'
```

---

## Installing Pre-Release Versions

### Canary (Per-PR)

When a PR in `vpop-ui` has the **`canary`** label, CI automatically publishes a canary version. Use it to test unreleased changes in your app:

```bash
# Latest canary (rolling — updates on every push to the PR)
pnpm add @vpop/ui@canary

# Pin a specific canary
pnpm add @vpop/ui@0.0.0-canary-20260308-abc1234
```

The exact version and install command are posted as a comment on the PR.

> ⚠️ Always upgrade to a stable release before merging your consumer PR. Canary versions are ephemeral.

### Beta

For longer-lived pre-release branches:

```bash
pnpm add @vpop/ui@beta
```

### Dist-Tags

| Tag      | Purpose                   | Install command            |
| -------- | ------------------------- | -------------------------- |
| `latest` | Stable release (default)  | `pnpm add @vpop/ui`        |
| `canary` | Per-PR throwaway builds   | `pnpm add @vpop/ui@canary` |
| `beta`   | Pre-release branch builds | `pnpm add @vpop/ui@beta`   |

---

## Troubleshooting

| Problem                    | Solution                                                                  |
| -------------------------- | ------------------------------------------------------------------------- |
| 404 when installing        | Verify token has `read:packages` scope; check package is published        |
| 401 Unauthorized           | Regenerate PAT; update `GITHUB_TOKEN`; run `source ~/.zshrc`              |
| Styles not applying        | Import `@vpop/ui/styles.css` before app styles; check `@source` directive |
| TypeScript types not found | Set `moduleResolution` to `"bundler"` in `tsconfig.json`                  |
| Package not updating       | Run `pnpm store prune`; delete `node_modules`; reinstall                  |

---

## Related

- [Getting Started](./getting-started.md) — Installation and first component
- [Theming](./theming.md) — DaisyUI theme customisation
- [Styling Contract](./styling-contract.md) — styling ownership and CSS assets
- [Releasing](./releasing.md) — How the package is released
