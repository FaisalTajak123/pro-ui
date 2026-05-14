# Changesets

> Semantic versioning for @vpop/ui package.

---

## Usage

```bash
pnpm changeset
```

1. Choose semver bump (patch/minor/major)
2. Write changelog summary

Commit `.changeset/{hash}.md` with your PR.

---

## Release Flow

```
PR merged → "Version Packages" PR → Merge → Release
```

| Output | Destination        |
| ------ | ------------------ |
| 📦 Pkg | npm.pkg.github.com |

---

_Managed by [@changesets/cli](https://github.com/changesets/changesets)._
