# Architecture Decision Records

> Index of ADRs for `@vpop/ui`.

---

## Records

| #   | Title                                                                                                                           | Status   | Date       |
| --- | ------------------------------------------------------------------------------------------------------------------------------- | -------- | ---------- |
| 001 | [Initial shared package boundaries and tooling](./001-initial-shared-package-boundaries-and-tooling.md)                         | Accepted | 2026-04-01 |
| 002 | [Tailwind v4 CSS-first distribution model](./002-tailwind-v4-css-first-distribution-model.md)                                   | Accepted | 2026-04-01 |
| 003 | [Promotion policy for extracting patterns from the vet app](./003-promotion-policy-for-extracting-patterns-from-the-vet-app.md) | Accepted | 2026-04-01 |
| 004 | [Dual ESM/CJS build with "use client" banner](./004-dual-esm-cjs-use-client.md)                                                 | Accepted | 2026-04-01 |
| 005 | [CVA variant composition with DaisyUI](./005-cva-variant-composition.md)                                                        | Accepted | 2026-04-01 |
| 006 | [ThemeProvider with system preference detection](./006-theme-provider-system-preference.md)                                     | Accepted | 2026-04-01 |
| 007 | [Dual Vitest configurations](./007-dual-vitest-configurations.md)                                                               | Accepted | 2026-04-01 |
| 008 | [CSS layer strategy with Tailwind v4 and DaisyUI 5](./008-css-layer-strategy.md)                                                | Accepted | 2026-04-01 |

---

## Creating an ADR

1. Copy [the template](../../templates/adr.md)
2. Name the file `NNN-short-title.md` (e.g. `001-cva-over-tailwind-variants.md`)
3. Fill in context, decision, and consequences
4. Add a row to the table above
5. Commit with `docs(adr): add NNN short title`

---

## Related

- [ADR Template](../../templates/adr.md) — Standard template
- [Architecture Overview](../overview.md) — System design
