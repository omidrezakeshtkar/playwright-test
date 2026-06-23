---
name: helper-layout
description: src/helpers layout — utils vs app, mirror test folders, thin specs
---

# Helpers — directory layout (`src/helpers`)

Specs stay thin: **assertions and scenario glue** in tests; **repeatable flows** in helpers.

## Top level

| Path                     | Role                                                                   |
| ------------------------ | ---------------------------------------------------------------------- |
| **`src/helpers/utils/`** | Generic helpers usable in any project (`openPage`, waits, screenshots) |
| **`src/helpers/app/`**   | App-specific flows (auth, navigation, feature wizards)                 |

Prefer `import` from `~/helpers/utils/...` inside app helpers instead of duplicating utilities.

**Do not** move product-specific logic into `utils/` only to share across specs.

## Mirror tests: area → feature

Organize app helpers to mirror `src/tests/`:

```text
src/tests/admin/journals/list.spec.ts
src/helpers/app/admin/journals/list.ts
```

1. **Area** — first segment under `src/tests/` (e.g. `admin`, `app`, `checkout`).
2. **Feature** — folder under that area; use the **same kebab-case name** as in tests.

Optional shared primitives: `src/helpers/app/_shared/` when multiple areas reuse the same flow (keep rare and well-named).

## What belongs in helpers

| In helpers                                           | In specs                                    |
| ---------------------------------------------------- | ------------------------------------------- |
| Multi-step navigation, form fills, dialog open/close | `expect` assertions about business outcomes |
| Stable locator wrappers (a11y-first inside)          | Tags, `tc-doc`, scenario titles             |
| Waits needed for synchronization                     | One verifiable outcome per `test()`         |

Helpers return `Page` / `Locator` or perform actions — not assertion policy beyond sync waits.

## File naming

- **camelCase** `.ts` files, one primary concern per file (`list.ts`, `sidebarNavigation.ts`).
- Optional `index.ts` barrels when exports are widely shared.

## Imports

- App helpers may import `~/helpers/utils/*` and sibling feature modules.
- Avoid circular imports — extract tiny shared pieces to `_shared/` or `utils/`.

## Seed vs helpers

**Seed** (`seed/`) prepares API/DB state — see `.cursor/rules/seed/`. **Helpers** drive the browser. Do not duplicate HTTP/env logic that belongs in `seed/lib/`.

## Summary

| Location                            | Role                               |
| ----------------------------------- | ---------------------------------- |
| `src/helpers/utils/`                | Generic, cross-project             |
| `src/helpers/app/<area>/<feature>/` | Product flows; mirror `src/tests/` |
| `src/tests/`                        | Scenarios, tags, `expect`, tc-doc  |

When the frontend changes, update **helpers first**, then touch fewer specs.
