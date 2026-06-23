---
name: failure-remediation-policy
description: Failure remediation — fix tests first; limited a11y-only app changes
---

# Failure remediation policy

When fixing failing E2E tests:

## Required steps (in order)

1. Use **failure output** as source of truth (ask if missing).
2. Read the failing spec and relevant UI under **config `app.frontendRoot`** or live **config `app.url`**.
3. Fix **tests** to match real behavior and markup.

## Allowed app changes (test-fix PRs)

- Missing accessibility naming (`aria-label` / related ARIA) when that is the **direct** failure cause — see `frontend-source-aria-only` skill.

## Forbidden in test-fix PRs

- Unrelated refactors, styling, or layout changes
- Business-logic or API/backend fixes disguised as test fixes
- Patching around product bugs without team agreement

If failure is a product bug, **report it** and stop — do not weaken assertions to greenwash CI.

## Hard stop

If `app.frontendRoot` cannot be read and no HTML reference exists, stop and request paths before editing tests.
