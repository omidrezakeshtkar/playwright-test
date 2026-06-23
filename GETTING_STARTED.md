# Getting started

This template includes **agent rules for Cursor** (`.cursor/rules/`) and **skills for Claude Code** (`.claude/skills/`). **25 rules** cover test structure, helpers, snapshots, TC IDs, seed patterns, config, and failure handling. Both trees should be **specialized for your application** — not thrown away.

**Read this file before writing tests or asking an AI agent to scaffold the suite.**

---

## Step 1 — Define your project (required)

Fill in this profile **before** `npm install`, before replacing demo specs, and before running the customization prompts below. Agents and teammates should treat it as the source of truth.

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

1. Run `npm install` (uses `config/default.js` for playwright.dev).
2. For your own app: `cp config/local.example.js config/local.js` and set `app.url` / `app.frontendRoot`.
3. Replace demo specs under `src/tests/` (playwright.dev examples) with your scenarios.
4. Add `src/helpers/app/` when you have product-specific flows.
5. Extend `TC_PREFIX_SHEET_LABELS` in `scripts/test-case-metadata.ts` for your prefixes.
6. Skim `project/project-rules-index.mdc` — know which rules agents will follow.

---

## Step 2 — Specialize Cursor rules (`.cursor/rules/`)

Use **Cursor** (Agent or Chat) with the prompt below. Paste your completed **Step 1** profile into the placeholders.

The agent should **adapt** the existing rules — update paths, URLs, examples, tag lists, and TC registries — without deleting the underlying patterns (snapshots, tc-doc, single-scenario-per-test, seed patterns, etc.).

### Cursor customization prompt

Copy everything inside the block, replace the `<<< … >>>` sections, and send to Cursor:

```markdown
I am setting up this Playwright E2E repository for my product. Specialize the **existing** `.cursor/rules/**/*.mdc` files for my project. Do NOT remove rule files or strip the core patterns — **tailor** them with my project facts.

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
- Summarize which files changed and what project-specific values were set.
- List anything you could not infer that I should fill in manually.
```

After Cursor finishes, run tests locally (`npm run test:chromium`) and skim the updated rules once.

---

## Step 3 — Specialize Claude Code (`CLAUDE.md` + `.claude/skills/`)

Use **Claude Code** with the prompt below (same Step 1 profile). Customize **`CLAUDE.md`** and **`.claude/skills/**/SKILL.md`\*\* directly for your project.

If you also use Cursor, keep wording **consistent** with your `.cursor/rules/` (same URLs, tags, folders) — edit both when conventions change.

### Claude Code customization prompt

```markdown
I am setting up this Playwright E2E repository for my product. Specialize **CLAUDE.md** and **.claude/skills/** for my project. Keep the rule _structure_ and cross-references — replace generic/playwright.dev examples with my application.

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
npm run docs:scenarios          # optional — check TEST_SCENARIOS.md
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
