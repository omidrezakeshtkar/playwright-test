---
name: seed-environment
description: Optional seed layer — prepare test environment via API/UI (pattern for larger suites)
---

# Seed — environment preparation (optional pattern)

**Seed** is non-test code that **prepares or repairs** data/state so E2E runs are reliable. This public template does **not** ship a `seed/` tree by default; adopt this pattern when your app needs API or DB setup.

## What seed is

- Runnable on its own (`npm run seed` or similar)
- Idempotent where possible (check → create/update only when needed)
- Logged clearly for CI (`[seed:entity:action] before/after`)

## What seed is not

- Not Playwright assertions as the primary purpose
- Not one-off manual cleanup — use `scripts/` for ad-hoc tasks (`ad-hoc-cleanup-scripts` skill)

## Suggested layout (when you add seed)

```text
seed/
  seed-cli.ts
  cli/           # registry, help, interactive menu
  lib/           # auth, origin, shared constants
  <entity>/      # read.ts, create.ts, update.ts, delete.ts, index.ts
```

Wire optional `globalSetup` / `globalTeardown` to `e2e-prepare` / `e2e-teardown` when using `E2E_SEED_WRAP=1`.

See also: `skill,` skill.
