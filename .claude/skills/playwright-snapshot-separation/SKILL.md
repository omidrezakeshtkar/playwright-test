---
name: playwright-snapshot-separation
description: Playwright snapshot tests — isolated aria (YAML) vs visual (PNG), configs, and scripts
---

# Snapshot tests — aria vs visual (isolated)

Snapshot specs live under **`src/tests/snapshot/`**. The main `playwright.config.ts` **ignores** `**/snapshot/**` so `npm run test` never runs them.

## Two tracks

| Track      | Spec glob             | Config                                 | Output                                                       |
| ---------- | --------------------- | -------------------------------------- | ------------------------------------------------------------ |
| **Aria**   | `**/*.aria.spec.ts`   | `playwright.snapshot.aria.config.ts`   | `toMatchAriaSnapshot` → `*.yml`                              |
| **Visual** | `**/*.visual.spec.ts` | `playwright.snapshot.visual.config.ts` | `toHaveScreenshot` → `*.png` (1280×720, animations disabled) |

- One concern per file; do not mix aria and visual in the same spec.
- Baselines live in `<spec-file>-snapshots/` next to each spec.

## Tags

- `*.aria.spec.ts` → `@snapshot` + `@aria-label`
- `*.visual.spec.ts` → `@snapshot` + `@visual`

## Scripts (this template)

```bash
npm run test:snapshot:aria
npm run test:snapshot:aria:update
npm run test:snapshot:visual
npm run test:snapshot:visual:update
npm run compress-snapshot-pngs   # after updating PNG baselines
```

## CI

- **GitHub:** manual workflow **`.github/workflows/e2e-snapshots.yml`**
- **GitLab:** manual job **`e2e:snapshots`** in **`gitlab-ci-example`** (copy to `.gitlab-ci.yml`)

CI compares committed baselines; update locally with `:update` scripts, then open a PR.

Reuse helpers like `openPage` from `src/helpers/utils/` for consistent navigation before snapshots.
