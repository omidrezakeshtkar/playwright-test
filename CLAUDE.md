# Playwright E2E — public template

TypeScript Playwright starter with demo tests against [playwright.dev](https://playwright.dev), optional snapshot tracks, test-case documentation export, GitHub Actions, and **agent rules** for Cursor and Claude Code.

**First time setup:** [GETTING_STARTED.md](./GETTING_STARTED.md) — define your app and specialize rules/skills with the included prompts.

## Quick start

```bash
npm install
npm run test:chromium
```

`config/default.js` points at `https://playwright.dev`. For local stacks: `cp config/local.example.js config/local.js` and edit `app.url`.

## Layout

```text
config/              # baseURL + app settings (node-config)
src/
  helpers/utils/     # generic helpers (openPage, …)
  helpers/app/       # optional app-specific helpers (add when you fork)
  tests/             # functional specs
  tests/snapshot/    # aria + visual snapshot specs (separate configs)
.cursor/rules/       # Cursor agent rules (25 files)
.claude/skills/      # Claude Code skills (mirror of rules)
scripts/             # test-doc export, TC validation, PNG compression
```

## Agent rules (important)

This template ships **26 rules** that tell Cursor and Claude Code how to write tests, structure helpers, handle snapshots, TC IDs, seed patterns, and failures.

| Location          | Used by                                                    |
| ----------------- | ---------------------------------------------------------- |
| `.cursor/rules/`  | **Cursor** — `.mdc` files with `alwaysApply` on core rules |
| `.claude/skills/` | **Claude Code** — matching `SKILL.md` per rule             |

**Start here:** `project/project-rules-index` — full table of all rules.

**Always-on rules (Cursor):** `playwright-rule`, `test-case-id-convention`, `project-rules-index`.

When you fork for your app, specialize both trees via [GETTING_STARTED.md](./GETTING_STARTED.md) — do not delete the patterns.

## Commands

| Command                          | Purpose                                               |
| -------------------------------- | ----------------------------------------------------- |
| `npm test`                       | Full functional suite (excludes snapshot/)            |
| `npm run test:smoke`             | `@smoke` tagged tests                                 |
| `npm run test:snapshot:aria`     | Accessibility tree snapshots                          |
| `npm run test:snapshot:visual`   | PNG visual snapshots                                  |
| `npm run docs:scenarios`         | `scenarios-reports/<date>/` — MD + test-case CSV/XLSX |
| `npm run docs:test-cases`        | Test-case CSV/XLSX only (same folder layout)          |
| `npm run validate:test-case-ids` | Check duplicate `TC-*` IDs                            |
| `npm run codegen`                | Playwright codegen for `config.app.url`               |
| `npm run lint`                   | ESLint (flat config)                                  |

## Configuration

- **`config/default.js`** — committed defaults
- **`config/local.js`** — your machine (gitignored); start from `local.example.js`
- **`PW_E2E_APP_URL`** — env override for CI / one-off runs

See `config-conventions` rule / skill.

## Project rules — index

| Trigger                    | Rule / skill                                                 |
| -------------------------- | ------------------------------------------------------------ |
| Writing or fixing tests    | `playwright-rule`                                            |
| Config / baseURL           | `config-conventions`                                         |
| Helpers layout             | `helper-layout`, `domain-flow-helpers`                       |
| Snapshots                  | `playwright-snapshot-separation`                             |
| TC IDs & manual export     | `test-case-id-convention`, `tc-doc-manual-walkthrough`       |
| One scenario per test      | `single-scenario-per-test`                                   |
| Auth / Playwright projects | `project-storagestate-mapping`                               |
| Forking for your app       | `application-under-test`                                     |
| Optional API seed          | `seed-environment`, `seed-cli`, `idempotent-ensure-converge` |
| Failures                   | `failure-remediation-policy`                                 |
| Frontend / a11y fixes      | `frontend-source-aria-only`                                  |

Full list: **`project-rules-index`**.

## Forking for your application

1. Set `app.url` in `config/local.js`
2. Set `app.frontendRoot` when you have UI source
3. Replace demo specs; add `src/helpers/app/<area>/<feature>/`
4. Extend `TC_PREFIX_SHEET_LABELS` in `scripts/test-case-metadata.ts`
5. Specialize `.cursor/rules/` and `.claude/skills/` for your product

## CI

- `.github/workflows/e2e.yml` — push/PR + manual dispatch
- `.github/workflows/e2e-snapshots.yml` — manual aria/visual snapshots
- `gitlab-ci-example` — copy to `.gitlab-ci.yml` for GitLab (same suites; see README **CI**)
