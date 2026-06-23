---
name: automation-prefix-prepare-contract
description: Stable fixture prefix contract between seed prepare and teardown
---

# Automation prefix prepare contract

When stable fixtures use a shared prefix (e.g. `E2E Fixture —` or `Automation Test`):

- Teardown may delete prefixed rows
- Prepare must **recreate or repair** them every run

## Required

- Document prefix constants in one place (e.g. `seed/lib/constants.ts`)
- Wire new stable fixtures into `e2e-prepare`
- Do not assume prefixed data survives teardown

Cross-reference: `` skill.
