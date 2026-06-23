---
name: mutations-on-disposable-only
description: Edit/delete tests must target disposable fixtures only
---

# Mutations must target disposable fixtures

For edit / delete / destructive scenarios:

- Create disposable data in the test or `beforeEach`
- Mutate **only** that data

## Forbidden

- Editing shared stable fixtures used by other tests
- Clicking “first row” without a deterministic, disposable target

## Allowed

- Read-only assertions against stable seed data (search, filter, view)

Cross-reference: `` skill.
