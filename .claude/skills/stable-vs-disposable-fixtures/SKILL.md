---
name: stable-vs-disposable-fixtures
description: Stable vs disposable fixture buckets for seeded test data
---

# Stable vs disposable fixtures

Use two buckets when tests need created data:

| Bucket         | Purpose                                | Created by          | Used for                                   |
| -------------- | -------------------------------------- | ------------------- | ------------------------------------------ |
| **Stable**     | Deterministic names, idempotent ensure | seed / global setup | Read-only checks, filters, list assertions |
| **Disposable** | Unique per test or run                 | test / `beforeEach` | edit, delete, status toggles               |

## Rules

- Mutation tests target **disposable** data only
- Stable fixtures are read-only in specs unless the scenario explicitly tests stable-row maintenance
- Say which bucket in `tc-doc` `testData`

Cross-reference: `mutations-on-disposable-only` skill.
