---
name: single-scenario-per-test
description: One primary scenario outcome per Playwright test
---

# Single scenario per test

## One `test()` = one verifiable outcome

- Each test proves **one** behavior (e.g. “filter by English sets `language=en` in the URL”).
- Setup steps are fine if they serve that outcome.
- Do **not** bundle unrelated assertions (apply filter **and** change sort in one test).

## Apply vs clear

Split into separate tests:

- one for **apply** (filter active → URL/state reflects it)
- one for **clear** (reset → filter removed)

## Enumerations

One sort mode, one filter value, or one tab per test unless the requirement is explicitly “each option works” as separate tests.

## Helpers vs specs

Reuse `src/helpers/` for repeated UI steps; keep **business assertions** in the spec.

## Exceptions

Document rare exceptions above the `describe` block (e.g. a single “page loads” smoke). Default: **no** bundling.
