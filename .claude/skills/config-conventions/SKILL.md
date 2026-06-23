---
name: config-conventions
description: How config/ drives baseURL and env overrides (node-config pattern)
---

# Configuration (`config/`)

This repo uses [node-config](https://github.com/node-config/node-config). Playwright reads **`config.get('app').url`** as `baseURL`.

## Files

| File                                       | Role                                                              |
| ------------------------------------------ | ----------------------------------------------------------------- |
| `config/default.js`                        | Committed defaults (demo: playwright.dev)                         |
| `config/staging.js`                        | Loaded when `NODE_ENV=staging`                                    |
| `config/local.js`                          | Machine overrides — **gitignored**; copy from `local.example.js`  |
| `config/IConfig.ts`                        | TypeScript types                                                  |
| `config/project-setup.json`                | GETTING_STARTED marker — `setupComplete` + `profile` (no secrets) |
| `config/custom-environment-variables.json` | Maps `PW_E2E_*` env vars                                          |

Merge order: `default` → `{NODE_ENV}` → `local` → environment variables.

## Keys (template)

```javascript
{
  environment: 'development',
  app: {
    url: 'https://playwright.dev',      // Playwright baseURL
    frontendRoot: undefined,            // optional path to UI source
  },
}
```

## Env overrides (CI / shells)

| Env var                   | Config path        |
| ------------------------- | ------------------ |
| `PW_E2E_APP_URL`          | `app.url`          |
| `PW_E2E_APP_FRONTENDROOT` | `app.frontendRoot` |
| `PW_E2E_ENVIRONMENT`      | `environment`      |

```bash
PW_E2E_APP_URL=http://localhost:3000 npm test
```

## Playwright configs

All three configs set `process.env.NODE_CONFIG_DIR` and `require('config')`:

- `playwright.config.ts`
- `playwright.snapshot.aria.config.ts`
- `playwright.snapshot.visual.config.ts`

## Tooling

```bash
npm run generate-config   # scaffold env-var docs via cev
npm run codegen           # Playwright codegen for current app.url
```

Do not commit secrets in `config/local.js` — use CI secrets → `PW_E2E_*`.
