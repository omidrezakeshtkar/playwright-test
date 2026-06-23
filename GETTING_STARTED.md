# Getting started

This template includes **agent rules for Cursor** (`.cursor/rules/`) and **skills for Claude Code** (`.claude/skills/`). **27 rules** cover test structure, helpers, snapshots, TC IDs, seed patterns, config, and failure handling. Both trees should be **specialized for your application** — not thrown away.

**Read this file before writing tests or asking an AI agent to scaffold the suite.**

You can use this guide in two ways:

1. **Fill it in yourself** — complete Step 1, then run the Step 2 / Step 3 prompts.
2. **Hand this file to your agent** — say e.g. _“Follow GETTING_STARTED.md and set up this repo for my app.”_ The agent should **ask you** for anything missing (see the agent sections below) instead of guessing — and should do that **before** checking Node, npm, nvm, or running install commands.

---

## Agent order of operations

When following this guide, **agents must use this order**:

| Phase                      | What to do                                                                                                 |
| -------------------------- | ---------------------------------------------------------------------------------------------------------- |
| **1 — Profile first**      | Collect **every Step 1 field** via Ask / Questions (or chat). Do not skip fields you can ask about.        |
| **2 — Specialize**         | Update `.cursor/rules/`, `CLAUDE.md`, and `.claude/skills/` (Steps 2–3) using the completed profile.       |
| **3 — Toolchain & verify** | Only **after** the profile is complete: check Node / npm / nvm, suggest `npm install`, run tests (Step 4). |

**Do not** run `node -v`, `npm -v`, `nvm use`, `npm install`, Playwright install, or lint/test commands **until Phase 1 is done** — unless the user explicitly asks only for environment troubleshooting.

---

## Setup marker (`config/project-setup.json`)

Agents use this file to know whether GETTING_STARTED already ran for this fork.

| Field           | Meaning                                                                                                                |
| --------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `setupComplete` | `false` = template defaults; run GETTING_STARTED. `true` = specialized — **do not** repeat setup unless the user asks. |
| `completedAt`   | ISO date when setup finished                                                                                           |
| `profile`       | Step 1 facts (no secrets) — URLs, tags, TC prefixes, test areas, etc.                                                  |

**Before GETTING_STARTED:** read this file. If `setupComplete` is `true` and the user did not ask to re-setup, skip the questionnaire and use `profile` + existing rules.

**After Steps 2–3:** set `setupComplete` to `true`, fill `profile`, and commit `config/project-setup.json`.

**Re-setup only when** the user says e.g. _“re-run GETTING_STARTED”_, _“reset project setup”_, or _“specialize again”_.

---

## For Cursor Agent

When the user points you at this file (or asks to fork / specialize this template):

0. **Check `config/project-setup.json`.** If `setupComplete` is `true` and the user did not ask to re-setup, **stop** — do not re-ask Step 1; use the saved `profile`.
1. **Profile before toolchain** — complete **Phase 1** in [Agent order of operations](#agent-order-of-operations). Do **not** check Node, npm, nvm, Playwright, or run `npm install` until Step 1 is collected.
2. **Do not invent** project name, `app.url`, auth, test folders, tags, or TC-ID prefixes.
3. **Collect the Step 1 profile from the user first.** Use Cursor’s **Ask / Questions** flow (structured multiple-choice or short clarifying questions) for each field you cannot infer from the repo or conversation. Finish the question round before editing files or running shell commands.
4. Only after the profile is complete, specialize **`.cursor/rules/**/\*.mdc`** per **Step 2\*\* — adapt paths, URLs, examples, and registries; do not delete core patterns.
5. Then **Phase 3**: help with install, `npm run test:chromium`, and anything still needing manual verification (secrets, staging URLs).

**Minimum questions to ask** (if not already provided):

- Project name and short description
- Application under test (product name)
- `app.url` (baseURL) and local dev URL (if any)
- `app.frontendRoot` (UI source path, or live site only)
- Auth required? How?
- Test folder areas under `src/tests/`
- Playwright tags (`@smoke`, `@regression`, …)
- TC-ID prefix scheme (e.g. `AC-HP` = Acme Homepage)
- Seed / API setup (yes/no + notes)
- Stable fixture prefix (optional)

---

## For Claude Code

When the user asks you to follow **GETTING_STARTED.md** or set up this Playwright template for their product:

0. **Check `config/project-setup.json`.** If `setupComplete` is `true` and the user did not ask to re-setup, **stop** — do not re-ask Step 1; use the saved `profile`.
1. **Profile before toolchain** — complete **Phase 1** in [Agent order of operations](#agent-order-of-operations). Do **not** check Node, npm, nvm, Playwright, or run `npm install` until Step 1 is collected.
2. **Do not assume** missing project facts — ask the user directly in the conversation when information is incomplete.
3. **Gather the full Step 1 profile** with clear, grouped questions before editing `CLAUDE.md`, `.claude/skills/`, config, or test files — and before any install or version-check commands.
4. Then specialize per **Step 3** — same facts as Cursor rules; keep wording consistent if both tools are used.
5. Then **Phase 3**: install, test runs, and items the user must set in `config/local.js` or CI secrets.

Use the same **minimum questions** listed in the Cursor section above.

---

## Step 1 — Define your project (required)

Fill in this profile **before** replacing demo specs and before running the customization prompts below. **Humans** can type answers in the template; **agents** should ask the user and record answers — do not leave placeholders like `<<<…>>>` in committed rules.

```text
Project name:           _________________________________
Short description:      _________________________________
Application under test: _________________________________  (e.g. "Acme Admin", "Shop checkout")

app.url (baseURL):      _________________________________  (e.g. https://staging.example.com)
Local dev URL (if any): _________________________________  (e.g. http://localhost:3000 → config/local.js)

app.frontendRoot:       _________________________________  (path to UI source, or "none — live site only")
Frontend stack:         _________________________________  (e.g. Next.js, React SPA, none)

Auth required?           [ ] No   [ ] Yes — describe: _________________________________
Package manager:        npm (default in this template)

Test areas (folders):   _________________________________  (e.g. app/, admin/, snapshot/)
Playwright tags:        _________________________________  (e.g. @smoke, @regression, @checkout)
TC-ID prefix scheme:    _________________________________  (e.g. AC-HP = Acme Homepage — see test-case-id-convention)
Stable fixture prefix:  _________________________________  (optional, e.g. "E2E Fixture —")
Seed / API setup?        [ ] No   [ ] Yes — notes: _________________________________
```

### Configure the repo

**Agents:** skip this subsection until Step 1 is complete and Steps 2–3 are done (or the user asks only for install help).

**Humans:**

1. Run `npm install` (uses `config/default.js` for playwright.dev).
2. For your own app: `cp config/local.example.js config/local.js` and set `app.url` / `app.frontendRoot`.
3. Replace demo specs under `src/tests/` (playwright.dev examples) with your scenarios.
4. Add `src/helpers/app/` when you have product-specific flows.
5. Extend `TC_PREFIX_SHEET_LABELS` in `scripts/test-case-metadata.ts` for your prefixes.
6. Skim `project/project-rules-index.mdc` — know which rules agents will follow.

---

## Step 2 — Specialize Cursor rules (`.cursor/rules/`)

**Human:** use **Cursor Agent** with the prompt below after Step 1 is complete.

**Cursor Agent:** if Step 1 is not filled in yet, use **Ask / Questions** to collect the profile first, then apply the steps in the prompt — do not wait for the user to paste `<<< … >>>` blocks manually.

The agent should **adapt** the existing rules — update paths, URLs, examples, tag lists, and TC registries — without deleting the underlying patterns (snapshots, tc-doc, single-scenario-per-test, seed patterns, etc.).

### Cursor customization prompt

Copy everything inside the block (or tell Cursor: _“Follow GETTING_STARTED.md Step 2”_). Replace the `<<< … >>>` sections **or** let the agent fill them after asking you questions:

```markdown
I am setting up this Playwright E2E repository for my product. Specialize the **existing** `.cursor/rules/**/*.mdc` files for my project. Do NOT remove rule files or strip the core patterns — **tailor** them with my project facts.

If my project profile below is incomplete, **ask me questions** (use Ask / Questions) to collect every field **before** editing files, checking Node/npm/nvm, or running install commands.

## My project profile

- **Project name:** <<<PROJECT_NAME>>>
- **Description:** <<<SHORT_DESCRIPTION>>>
- **Application under test:** <<<APP_NAME>>>
- **app.url (baseURL):** <<<BASE_URL>>>
- **Local dev URL:** <<<LOCAL_URL or "n/a — set in config/local.js">>>
- **app.frontendRoot:** <<<FRONTEND_ROOT or "live site only">>>
- **Frontend stack:** <<<STACK>>>
- **Auth:** <<<AUTH_DESCRIPTION>>>
- **Test folder areas:** <<<TEST_FOLDERS e.g. src/tests/app/, src/tests/admin/>>>
- **Playwright tags:** <<<TAGS e.g. @smoke, @regression, @admin>>>
- **TC-ID prefixes:** <<<PREFIX_TABLE e.g. AC-HP = Homepage, AC-AD = Admin>>>
- **Stable fixture prefix (optional):** <<<FIXTURE_PREFIX or "none">>>
- **Seed/API setup:** <<<SEED_NOTES or "not used yet">>>

## What to do

1. Read every file under `.cursor/rules/` (project/, helpers/, tests/, seed/, frontend-source-aria-only.mdc).
2. Update **playwright-rule.mdc** with my E2E_TESTS_DIR, `config/app.url`, `app.frontendRoot`, and tag list.
3. Update rules that describe the application under test with my app name, `app.frontendRoot`, and monorepo notes if any.
4. Update **helper-layout** and **domain-flow-helpers** with my `src/helpers/app/` area names aligned to my test folders.
5. Update **test-case-id-convention.mdc** with my TC prefix registry; keep the `TC-{PLATFORM}-{MODULE}-{NNN}` format.
6. Update **project-storagestate-mapping.mdc** with my folder → Playwright project / storageState plan.
7. Update **website-coverage-expectations.mdc** with my key pages/features checklist — same pattern, my examples.
8. If I use seed: tailor **seed-environment**, **seed-cli**, **automation-prefix-prepare-contract** with my fixture prefix and entity names; if not, keep them as optional patterns and note "not configured yet".
9. Replace playwright.dev-specific examples with my-app examples where rules show sample copy.
10. Keep **npm-package-manager.mdc** on npm unless I said otherwise.
11. Do not add secrets, production passwords, or private URLs that must not be committed.

## Output

- Apply edits directly to `.cursor/rules/`.
- Write **`config/project-setup.json`** with `setupComplete: true`, `completedAt`, `specializedBy: "cursor-agent"`, and `profile` (Step 1 — no secrets).
- Summarize which files changed and what project-specific values were set.
- List anything you could not infer that I should fill in manually.
```

After Cursor finishes, run tests locally (`npm run test:chromium`) and skim the updated rules once.

---

## Step 3 — Specialize Claude Code (`CLAUDE.md` + `.claude/skills/`)

**Human:** use **Claude Code** with the prompt below after Step 1 is complete.

**Claude Code:** if the profile is missing, **ask the user** for each Step 1 field before editing skills or `CLAUDE.md`.

Customize **`CLAUDE.md`** and each **`SKILL.md`** under **`.claude/skills/`** for your project.

If you also use Cursor, keep wording **consistent** with your `.cursor/rules/` (same URLs, tags, folders) — edit both when conventions change.

### Claude Code customization prompt

```markdown
I am setting up this Playwright E2E repository for my product. Specialize **CLAUDE.md** and **.claude/skills/** for my project. Keep the rule _structure_ and cross-references — replace generic/playwright.dev examples with my application.

If my project profile below is incomplete, **ask me clarifying questions** to collect every field **before** editing files, checking Node/npm/nvm, or running install commands.

## My project profile

- **Project name:** <<<PROJECT_NAME>>>
- **Description:** <<<SHORT_DESCRIPTION>>>
- **Application under test:** <<<APP_NAME>>>
- **app.url (baseURL):** <<<BASE_URL>>>
- **Local dev URL:** <<<LOCAL_URL or "n/a — set in config/local.js">>>
- **app.frontendRoot:** <<<FRONTEND_ROOT or "live site only">>>
- **Frontend stack:** <<<STACK>>>
- **Auth:** <<<AUTH_DESCRIPTION>>>
- **Test folder areas:** <<<TEST_FOLDERS>>>
- **Playwright tags:** <<<TAGS>>>
- **TC-ID prefixes:** <<<PREFIX_TABLE>>>
- **Stable fixture prefix (optional):** <<<FIXTURE_PREFIX or "none">>>
- **Seed/API setup:** <<<SEED_NOTES or "not used yet">>>

## What to do

1. Read `CLAUDE.md` and every `SKILL.md` under `.claude/skills/`.
2. Rewrite **CLAUDE.md**:
   - Project title and description for my app
   - Quick start with my base URL notes
   - Commands table (unchanged npm scripts)
   - Project rules index — same skills, triggers worded for my areas
   - Setup section with this project's paths, auth, and seed notes
3. Update **application-under-test** skill with my `app.frontendRoot`, repo layout, and relationship to this E2E repo.
4. Update **playwright-rule**, **helper-layout**, **domain-flow-helpers**, **test-case-id-convention**, **tc-doc-manual-walkthrough**, **project-storagestate-mapping**, **website-coverage-expectations** (and seed skills if applicable) with my examples and prefixes.
5. Update **project-rules-index** skill so the index matches the final skill set.
6. Do not remove skills; do not hollow out patterns (snapshots, tc-doc, fixtures, failure policy).
7. No secrets in committed files.

## Output

- Apply edits to `CLAUDE.md` and `.claude/skills/`.
- Write **`config/project-setup.json`** with `setupComplete: true`, `completedAt`, `specializedBy: "claude-code"`, and `profile` (Step 1 — no secrets).
- Summarize changes and open questions.
```

### Using both Cursor and Claude Code

| Tool            | What to maintain                           |
| --------------- | ------------------------------------------ |
| **Cursor**      | `.cursor/rules/**/*.mdc`                   |
| **Claude Code** | `CLAUDE.md` + `.claude/skills/**/SKILL.md` |

When you change conventions (tags, TC prefixes, folder layout), update **both** so agents behave the same in either editor.

---

## Step 4 — Verify

```bash
npm run test:chromium
npm run validate:test-case-ids
npm run docs:scenarios          # optional — scenarios-reports/<date>/ (MD + CSV + XLSX)
```

Open a small spec and confirm the agent follows your specialized **playwright-rule** (tags, helpers path, `app.frontendRoot`).

---

## Why specialize instead of deleting?

| Starter default                              | After specialization               |
| -------------------------------------------- | ---------------------------------- |
| Generic `config/default.js` (playwright.dev) | Your `config/local.js` URLs        |
| Example TC prefix `PW-HP`                    | Your product prefixes (`AC-HP`, …) |
| Optional seed patterns                       | Your entities and fixture prefix   |
| playwright.dev navigation examples           | Your sidebar labels and routes     |
| `src/helpers/app/` placeholder               | Your real feature folders          |

The **patterns** (snapshot separation, tc-doc export, one scenario per test, idempotent seed) stay the same. Only the **labels and paths** become yours.

---

## Quick links

- [README.md](./README.md) — install, scripts, CI, `config/` layout
- [CLAUDE.md](./CLAUDE.md) — Claude Code entry point (customize in Step 3)
- `config/local.example.js` — copy to `config/local.js` for your app URL
- `.cursor/rules/` — Cursor rules (customize in Step 2)
