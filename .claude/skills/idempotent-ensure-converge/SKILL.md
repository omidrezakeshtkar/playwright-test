---
name: idempotent-ensure-converge
description: Idempotent seed ensure — find, create-if-missing, converge state
---

# Idempotent ensure pattern

All seed **ensure** flows should:

1. Find target by deterministic key (id, slug, title, email, …)
2. Create only if missing
3. Read current state
4. Compute delta vs expected
5. Update only drifted fields
6. Re-read and log before/after

## Logging

Use a prefix like `[seed:<entity>:<purpose>]` with target key and state transitions.

## Do not

- Recreate on every run without reason
- Apply silent destructive updates

Cross-reference: `skill,` skill.
