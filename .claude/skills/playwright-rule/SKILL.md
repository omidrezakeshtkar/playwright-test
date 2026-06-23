---
name: playwright-rule
description: Playwright E2E standards, paths, config, tags, and verification protocol (public template)
---

# Playwright E2E — project configuration

Paths are relative to the repo root unless stated otherwise.

| Variable                      | Purpose                             | Default in this template                        |
| ----------------------------- | ----------------------------------- | ----------------------------------------------- |
| **E2E_TESTS_DIR**             | Spec directory                      | `src/tests`                                     |
| **E2E_HELPERS_UTILS_DIR**     | Generic helpers                     | `src/helpers/utils`                             |
| **E2E_HELPERS_APP_DIR**       | App-specific helpers                | `src/helpers/app` (optional)                    |
| **config `app.url`**          | Playwright `baseURL`                | `https://playwright.dev` in `config/default.js` |
| **config `app.frontendRoot`** | UI source for selector verification | unset — use live site or HTML export            |

**Configuration:** use `config/` (node-config). Copy `config/local.example.js` → `config/local.js` when forking. Override in CI with `PW_E2E_APP_URL`. See `config-conventions` skill.

**App mapping:** see `application-under-test` skill.

## Tag definitions

| Tag           | Meaning                                                  |
| ------------- | -------------------------------------------------------- |
| `@smoke`      | Critical paths; runnable without special seeded data     |
| `@regression` | Broader coverage; may depend on fixtures or seeded state |
| `@snapshot`   | Under `src/tests/snapshot/`; snapshot configs only       |
| `@aria-label` | Aria snapshot specs (`*.aria.spec.ts`)                   |
| `@visual`     | Visual snapshot specs (`*.visual.spec.ts`)               |

Every functional test must include **at least one** of `@smoke` or `@regression`.

**TC-\* titles, `tc-doc`, priority tags:** `` skill.

## Locate the frontend first

Before writing or changing tests:

1. Read **config `app.frontendRoot`** (pages/components), **or**
2. Inspect the live app at **config `app.url`**, **or**
3. Use an HTML snapshot the user provides.

If `app.frontendRoot` points at tests, mocks, or fixtures — warn the user and stop until corrected.

## Anti-hallucination (mandatory)

Never write or modify tests without verified UI structure.

- Do **not** guess selectors, roles, labels, routes, or flows.
- Do **not** infer behavior from folder names or test titles alone.
- Prefer accessibility-first locators: `getByRole`, `getByLabel`, `getByText`.
- Avoid brittle CSS chains and `data-testid` unless the project standard allows it.

## Fix-failed-tests protocol

1. Read the failing spec and **failure output** (ask if missing).
2. Inspect relevant UI under **config `app.frontendRoot`** or live **config `app.url`**.
3. Align selectors and expectations to real markup — do not guess.
4. Allowed app changes: **accessibility naming only** (`aria-label` / related ARIA) when that is the direct cause. See `frontend-source-aria-only` skill.
5. Product bugs: report — do not patch around without team agreement. See `failure-remediation-policy` skill.

## Helpers

- Extract repeated flows into `src/helpers/` — see `helper-layout` and `domain-flow-helpers` skills.
- Import `Page` from `@playwright/test`; never type `page` as `any`.
- Options interfaces: `I{Name}Options`. Helpers are `async` with explicit return types.
- Put reusable flows in helpers; keep **business assertions** in specs.

## Selector & expectation style

**Forbidden** — locator variable for a single assertion:

```typescript
const hero = page.getByRole('heading', { level: 1 });
await expect(hero).toBeVisible();
```

**Preferred** — inline:

```typescript
await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
```

**Forbidden** — conditional visibility:

```typescript
if (await locator.isVisible()) {
  await expect(locator).toBeVisible();
}
```

**Allowed** — explicit wait then assert:

```typescript
await page.getByRole('link', { name: 'Docs' }).waitFor({ state: 'visible' });
await expect(page.getByRole('link', { name: 'Docs' })).toBeVisible();
```

## Test structure

- Mirror product areas under `src/tests/<area>/<feature>/` when the suite grows.
- One scenario per `test()` — `` skill.
- Snapshots isolated — `` skill.
- Auth / projects — `` skill.

## Quality

- No duplicate tests or helpers — search before adding.
- No comments in test bodies; use `tc-doc` for manual steps.
- Specs must read as scenarios a human can follow.
- Use **npm** — `npm-package-manager` skill.

## Rule index

When unsure which rule applies, read `project-rules-index` skill.
