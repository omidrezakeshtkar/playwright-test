---
name: ad-hoc-cleanup-scripts
description: One-off manual data cleanup belongs in scripts/, not seed CLI
---

# Ad-hoc cleanup scripts

**Seed** = idempotent environment baseline consumed by the automated suite. **Scripts** = manual, one-off, exploratory operations.

## Hard rule

- **Never** add one-off cleanup as a `seed …` subcommand — that couples throwaway work to prepare/teardown.
- Put orchestration in **`scripts/<verb>-<entity>-<qualifier>.ts`**.
- Reuse auth/HTTP helpers from `seed/` if they exist; keep the **script** as the entry point.

## When to use `scripts/`

- Delete junk rows by name on a shared environment
- Exploratory fixups outside the fixture contract
- Operator-driven dry-run then `--apply` workflows

## Required shape (destructive scripts)

1. **Dry-run by default** — print candidates; require `--apply` or `--yes` to mutate.
2. **Log clearly** — counts, each candidate, final summary.
3. **Protect stable fixtures** — skip rows matching your documented automation prefix / registry.
4. **Precise matching** — support `--exact` when substring match is too greedy; always show candidates before apply.

## When NOT to use

Stable automation fixtures owned by seed teardown → use seed CLI (`e2e-teardown`, `clean-orphans`, etc.), not ad-hoc scripts.

## Typecheck

`scripts/**/*.ts` is in `tsconfig.json` — run `npx tsc --noEmit` after adding scripts.
