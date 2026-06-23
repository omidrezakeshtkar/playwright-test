---
name: getting-started-agent-flow
description: GETTING_STARTED flow — collect project profile via questions before toolchain checks
---

# GETTING_STARTED agent flow

When the user references **GETTING_STARTED.md** or asks to set up / fork this template:

## Setup marker (check first)

Read **`config/project-setup.json`** before starting GETTING_STARTED.

| `setupComplete` | User intent                                                                                  | Action                                                                                                                  |
| --------------- | -------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `true`          | Normal chat / tests / edits                                                                  | **Do not** re-run GETTING_STARTED or re-ask the full Step 1 questionnaire. Use `profile` in that file + existing rules. |
| `true`          | Explicit re-setup (e.g. “re-run GETTING_STARTED”, “reset project setup”, “specialize again”) | Confirm, then run the full flow and overwrite the marker.                                                               |
| `false`         | Setup / fork / specialize                                                                    | Run the full flow below.                                                                                                |

When setup finishes (Steps 2–3 done), **write** `config/project-setup.json` with `setupComplete: true`, `completedAt` (ISO date), `specializedBy`, and a `profile` object (Step 1 fields — **no secrets**). Commit this file with the rest of the specialization.

## Order (mandatory)

1. **Profile first** — collect every **Step 1** field with grouped chat questions. Cover: project name, app URL, `app.frontendRoot`, auth, test folders, tags, TC-ID prefixes, seed notes.
2. **Specialize** — edit `CLAUDE.md` and `.claude/skills/` (and `.cursor/rules/` if applicable) with those facts (GETTING_STARTED Steps 2–3).
3. **Toolchain last** — only then check Node / npm / nvm, suggest `npm install`, run tests, or debug the environment.

## Do not do early

Until Step 1 is complete, **do not**:

- Run `node -v`, `npm -v`, `nvm use`, or `which node`
- Run `npm install`, `npm ci`, or `playwright install`
- Run tests, lint, or docs scripts “to verify the template”

Exception: the user **only** asked for install / environment help — then toolchain checks are fine, but still ask for `app.url` and product context if you will edit config or rules.

## Do not guess

If a Step 1 field is missing, **ask** — do not invent URLs, prefixes, or auth flows.

Full checklist and prompts: **GETTING_STARTED.md**.
