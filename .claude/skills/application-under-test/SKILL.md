---
name: application-under-test
description: Map this E2E repo to the application under test (config, monorepo, fork steps)
---

# Application under test

Demo tests target **playwright.dev** via `config/default.js`. When you fork for your product:

## Configure

| Setting                                | Purpose                                     |
| -------------------------------------- | ------------------------------------------- |
| `config/local.js` → `app.url`          | Playwright `baseURL`                        |
| `config/local.js` → `app.frontendRoot` | Path to UI source for selector verification |
| `PW_E2E_APP_URL`                       | Env override for CI or one-off runs         |

## Typical monorepo layout

```text
your-app/
  apps/web/              # common app.frontendRoot
  apps/api/              # optional seed/ targets
packages/
playwright-e2e/          # this repo (or sibling)
```

## Relationship

| Repo    | Owns                                                      |
| ------- | --------------------------------------------------------- |
| **E2E** | Specs, helpers, optional `seed/`, CI, agent rules         |
| **App** | Product UI; change only a11y naming when tests require it |

## First steps after fork

1. `cp config/local.example.js config/local.js` — set `app.url` and `app.frontendRoot`
2. Replace demo specs under `src/tests/`
3. Add `src/helpers/app/<area>/<feature>/` mirroring test folders
4. Extend TC prefixes in `test-case-id-convention/SKILL.md` and `scripts/test-case-metadata.ts`
5. Optional: `seed/` + `globalSetup` when API fixtures are needed
6. Optional: auth projects — `project-storagestate-mapping/SKILL.md`

Do not commit private credentials; map CI secrets to `PW_E2E_*`.
