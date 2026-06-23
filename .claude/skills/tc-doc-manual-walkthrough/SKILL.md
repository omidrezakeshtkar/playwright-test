---
name: tc-doc-manual-walkthrough
description: tc-doc steps must mirror the real UI so manual testers can follow without reading code
---

# `tc-doc` steps — manual walkthrough quality

Complements `` skill.

## Goal

A manual tester with **only** `precondition`, `testData`, `steps`, and `expected` must reproduce the scenario on the live product — no Playwright code, no locator jargon.

## Rules

- **`steps`** use **exact visible UI copy**: button names, link text, headings, field labels, menu items.
- Number steps (`1.`, `2.`, …). Merge only when one control flow is obvious (open combobox → pick option).
- **`precondition`**: auth state and data setup — not full navigation unless the team standard says otherwise.
- **`expected`**: user-visible outcome in plain language.

## Source of truth

Verify labels against **config `app.frontendRoot`** or the running app at **config `app.url`**. Do not invent control names.

## Comment safety

`tc-doc` lives inside `/* … */`. Avoid `*/` inside the block (e.g. do not wrap paths in `**/` markdown). Use backticks for paths: `` `/docs/intro` ``.

## Example — good

```yaml
steps: |
  1. Open the homepage.
  2. In the main navigation, click **Docs**.
  3. Confirm the page heading **Installation** is visible.
expected: The installation documentation page is shown.
```

## Example — bad

```yaml
steps: |
  1. Go to /docs/intro
  2. Assert h1
```

## Snapshot specs

Include where to capture (region, landmark) so a human can reproduce aria/visual checks without reading code.
