---
name: test-case-id-convention
description: Test case IDs (TC-{PLATFORM}-{MODULE}-{NNN}), tc-doc blocks, priority tags, export tooling
---

# Test case ID convention

## Title shape

`TC-{PLATFORM}-{MODULE}-{NNN} <objective>`

- `PLATFORM` and `MODULE`: two uppercase letters each.
- `NNN`: `001`–`999` per prefix.
- Extend the registry in this file and in `scripts/test-case-metadata.ts` (`TC_PREFIX_SHEET_LABELS`) **before** first use.

## Registry (this template — demo against playwright.dev)

| Prefix  | Meaning               |
| ------- | --------------------- |
| `PW-HP` | Playwright homepage   |
| `PW-DO` | Playwright docs       |
| `PW-NV` | Playwright navigation |
| `PW-SN` | Snapshot demos        |
| `PW-TM` | Template / smoke      |

Add your own prefixes when you fork (e.g. `AC-LG` for Acme Login).

## Next ID

Before assigning a new number, find the current max for that prefix:

```bash
rg 'TC-PW-HP-' src/tests
npm run validate:test-case-ids
```

Do not guess duplicate numbers.

## Snapshot specs

Snapshot specs under `src/tests/snapshot/` use the same `TC-*` format. Priority tags optional unless your team requires them on snapshots.

## Manual scenario import

When mapping tester-written rows into code:

1. Inventory existing tests in the same **section** (folder or TC prefix).
2. Find the closest automated test by **behavior**, not only title.
3. **Prefer updating** that test with the manual ID/objective.
4. Add a new `test()` only when no reasonable match exists.

## Priority tags

Exactly **one** per functional test (recommended):

- `@priority-low` · `@priority-medium` · `@priority-high`

**High** — critical path, release blocking. **Medium** — important regressions. **Low** — polish.

When introducing priority in a folder, list every `test(` first, then assign so none are left untagged.

## `tc-doc` block

Place a block comment **immediately above** `test(`:

```typescript
/* tc-doc
precondition: Browser opens the homepage at the configured base URL.
testData: None
steps: |
  1. Open the site homepage.
  2. Confirm the main hero heading is visible.
expected: The homepage hero is displayed.
*/
test(
  'TC-PW-HP-001 Verify homepage hero',
  { tag: ['@smoke', '@priority-high'] },
  async ({ page }) => { ... },
);
```

Keys: `precondition`, `testData`, `steps`, `expected`. Optional `objective` overrides the export column.

Manual step quality: `` skill.

## Tooling

```bash
npm run docs:scenarios          # scenarios-reports/<date>/scenarios-all.md + test-cases.csv + .xlsx
npm run docs:test-cases         # scenarios-reports/<date>/ test-cases.csv + .xlsx only
npm run validate:test-case-ids
npm run validate:test-case-ids -- --strict-tc --strict-priority
```
