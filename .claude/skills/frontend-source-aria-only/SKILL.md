---
name: frontend-source-aria-only
description: Frontend source of truth and accessibility-only UI changes
---

# Frontend source and accessibility-only changes

When tests need UI verification or small frontend fixes:

## Source of truth

Set **config `app.frontendRoot`** to the application source path (monorepo app folder, `apps/web`, etc.). If you only test a deployed site, use **config `app.url`** and inspect the live UI.

Before writing selectors:

1. Read the page/component at **app.frontendRoot**, **or**
2. Open the page in the browser / codegen, **or**
3. Use a saved HTML reference from the user.

Do not invent labels, roles, or routes.

## Allowed frontend changes

When the app must change to support tests or accessibility:

- **Only** add or adjust **ARIA naming** (`aria-label`, `aria-labelledby`, roles) where appropriate.
- Do **not** refactor structure, styles, or unrelated logic for test convenience.

## Tests

Prefer `getByRole`, `getByLabel`, and `getByText` over `data-testid` unless your project standard documents otherwise.
