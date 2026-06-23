# Playwright Test Project

Public Playwright E2E starter with demo tests against [playwright.dev](https://playwright.dev), snapshot tracks, test-case documentation export, GitHub Actions, and **product-agnostic** agent rules (`.cursor/rules` + `.claude/skills`).

**New here?** Start with **[GETTING_STARTED.md](./GETTING_STARTED.md)** — define your project URL and app, then use the included prompts to specialize Cursor rules and Claude Code skills for _your_ product without losing the public patterns.

Fork this repo for your own app: set `config/app.url`, add `src/helpers/app/`, replace demo specs, extend TC-ID prefixes in `scripts/test-case-metadata.ts`.

Before continuing, take a moment to read about **[DRY (Don't Repeat Yourself)](https://medium.com/code-thoughts/dont-repeat-yourself-caa413910753)** — it shapes how this template organizes helpers, specs, and agent rules.

## Requirements

- [Node.js](https://nodejs.org) 22+ (see `.nvmrc`)
- [npm](https://docs.npmjs.com) (bundled with Node.js)
- [Playwright](https://playwright.dev/docs/intro)

## AI agents vs learning the stack

This template is built for **[Cursor](https://cursor.com)** and **[Claude Code](https://docs.anthropic.com/en/docs/claude-code)** — agent rules under `.cursor/rules/` and `.claude/skills/` guide how tests, helpers, and config should be written. In day-to-day work, agents will handle much of the scaffolding and edits for you.

**We still recommend learning the fundamentals below.** When an agent is unavailable, offline, or wrong, you need to run tests, fix config, and debug failures yourself. Understanding the stack also helps you review agent output and specialize rules for your product.

## Learning resources

All links below are **for educational purposes only**. Where several sources exist for the same topic, the ones included here are those that seemed **easier to follow** for getting started — not an official curriculum or endorsement.

| Topic                                   | Link                                                                                                                                                                                                                                                                               | Level       |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| **Node.js**                             | [Introduction (W3Schools)](https://www.w3schools.com/nodejs/nodejs_intro.asp)                                                                                                                                                                                                      | required    |
| **npm** (package manager for this repo) | [npm documentation](https://docs.npmjs.com)                                                                                                                                                                                                                                        | required    |
| **Yarn** (other repos; not used here)   | [Yarn classic — getting started](https://classic.yarnpkg.com/lang/en/docs/getting-started/)                                                                                                                                                                                        | optional    |
| **Git**                                 | [Atlassian Git tutorials](https://www.atlassian.com/git/tutorials)                                                                                                                                                                                                                 | recommended |
| **TypeScript**                          | [typescriptlang.org](https://www.typescriptlang.org) · [basics (W3Schools)](https://www.w3schools.com/typescript/) · [types vs interfaces](https://blog.logrocket.com/types-vs-interfaces-typescript/)                                                                             | required    |
| **NVM**                                 | [nvm-sh/nvm](https://github.com/nvm-sh/nvm)                                                                                                                                                                                                                                        | required    |
| **ESLint**                              | [eslint.org](https://eslint.org)                                                                                                                                                                                                                                                   | required    |
| **Husky**                               | [typicode.github.io/husky](https://typicode.github.io/husky/)                                                                                                                                                                                                                      | required    |
| **Commitlint**                          | [commitlint.js.org](https://commitlint.js.org/#/)                                                                                                                                                                                                                                  | required    |
| **Playwright**                          | [playwright.dev](https://playwright.dev)                                                                                                                                                                                                                                           | required    |
| **Configuration & env vars**            | [Introduction to environment variables](https://medium.com/chingu/an-introduction-to-environment-variables-and-how-to-use-them-f602f66d15fa) · this repo uses [`config/`](https://github.com/node-config/node-config) + `PW_E2E_*` overrides (see [Configuration](#configuration)) | required    |
| **Abstraction** (concept)               | [What is abstraction in OOP?](https://www.digitalocean.com/community/tutorials/what-is-abstraction-in-oops#)                                                                                                                                                                       | optional    |

**Also useful:** [Playwright VS Code extension](https://marketplace.visualstudio.com/items?itemName=ms-playwright.playwright) for UI mode, debugging, and codegen.

## Layout

```text
config/                # baseURL and app settings (node-config)
src/
  helpers/utils/       # generic helpers
  helpers/app/         # optional — add when you fork for your product
  tests/               # functional specs (default npm test)
  tests/snapshot/      # aria + visual specs (separate configs)
.cursor/rules/         # Cursor agent rules (25 rules — test structure & conventions)
.claude/skills/        # Claude Code skills (same guidance as rules)
scripts/               # docs export, TC validation, PNG compression
.github/workflows/     # CI for functional + snapshot suites
```

## Agent rules

The template includes **25 agent rules** (`.cursor/rules/`) and matching **Claude skills** (`.claude/skills/`). They define how agents write tests, organize `src/helpers/`, handle snapshots, TC IDs, seed patterns, and failure remediation.

- **Cursor:** rules apply automatically (`playwright-rule`, `test-case-id-convention`, and `project-rules-index` are always on).
- **Claude Code:** read the matching skill before editing — start with `project-rules-index`.

Specialize both when you fork — see [GETTING_STARTED.md](./GETTING_STARTED.md).

## Installation

```bash
npm install
```

Demo tests use `config/default.js` (`app.url` → `https://playwright.dev`). For local overrides:

```bash
cp config/local.example.js config/local.js   # edit app.url / app.frontendRoot
```

Install the [Playwright VS Code extension](https://marketplace.visualstudio.com/items?itemName=ms-playwright.playwright) for UI mode and codegen.

## Configuration

Settings live under **`config/`** using the [node-config](https://github.com/node-config/node-config) package:

| File                                       | Purpose                                                                       |
| ------------------------------------------ | ----------------------------------------------------------------------------- |
| `config/default.js`                        | Committed defaults (playwright.dev demo)                                      |
| `config/staging.js`                        | Loaded when `NODE_ENV=staging`                                                |
| `config/local.js`                          | Machine-specific overrides (**not committed**) — copy from `local.example.js` |
| `config/custom-environment-variables.json` | Maps `PW_E2E_*` env vars over config                                          |

**Playwright `baseURL`:** `config.get('app').url`

**Env overrides (CI, shells, secrets):**

```bash
PW_E2E_APP_URL=https://staging.example.com npm test
```

Run `npm run generate-config` to scaffold typed env-var documentation via `cev`.

## Commands

### Functional tests

```bash
npm test
npm run test:chromium
npm run test:smoke
npm run test:regression
npm run test:trace
npm run show:ui
npm run show:report
npm run codegen          # opens codegen for config app.url
```

### Snapshot tests (isolated configs)

```bash
npm run test:snapshot:aria
npm run test:snapshot:aria:update    # create/update YAML baselines
npm run test:snapshot:visual
npm run test:snapshot:visual:update  # create/update PNG baselines
npm run compress-snapshot-pngs       # lossless PNG shrink after visual update
```

### Test documentation

```bash
npm run docs:scenarios              # TEST_SCENARIOS.md at repo root
npm run docs:test-cases             # scenarios-reports/<date>/ CSV + XLSX
npm run validate:test-case-ids
```

See [CLAUDE.md](./CLAUDE.md) for the Claude Code rules index.

## Test case IDs & tc-doc

Functional tests can use titles like `TC-PW-HP-001 …` and a `tc-doc` block above `test()` for manual QA export. See `.cursor/rules/tests/test-case-id-convention.mdc`.

## CI

- **E2E Tests** — runs on push/PR and manual dispatch (`smoke` / `regression` / `all`)
- **E2E snapshot tests** — manual workflow for aria and/or visual baselines

Uses `npm ci`, `package-lock.json`, and `PW_E2E_APP_URL` in workflow env.

## Code quality (ESLint + Prettier)

```bash
npm run fix              # eslint --fix + prettier --write (whole repo)
npm run fix:staged       # same as pre-commit hook (staged files only)
npm run lint             # check only
npm run format:check     # prettier check only
```

**Husky** runs `lint-staged` on every commit (ESLint fix + Prettier on staged files). **commitlint** validates commit messages.

## Forking checklist

See **[GETTING_STARTED.md](./GETTING_STARTED.md)** for the full flow (project profile + Cursor / Claude customization prompts).

1. Copy `config/local.example.js` → `config/local.js` and set `app.url` (and `app.frontendRoot` if you have UI source)
2. Replace demo specs under `src/tests/`
3. Add helpers under `src/helpers/app/`
4. Extend `TC_PREFIX_SHEET_LABELS` in `scripts/test-case-metadata.ts`
5. Optional: add `config/staging.js` for staging URLs; wire `PW_E2E_*` in CI secrets
6. Optional: add `seed/` using `.cursor/rules/seed/` patterns
