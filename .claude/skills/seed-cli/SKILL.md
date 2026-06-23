---
name: seed-cli
description: Extending a seed CLI — argv registry and interactive menu pattern
---

# Seed CLI — extending commands (pattern)

When you add `seed/` to a project:

1. **Entry:** `seed/seed-cli.ts` via `npm run seed`
2. **Registry:** `seed/cli/registry.ts` — longest-prefix match for subcommands
3. **Handlers:** call entity modules under `seed/<entity>/` — no duplicate HTTP logic in the CLI file
4. **Help:** generated from command definitions (`helpLine`, `helpSection`)

## E2E wrap (optional)

- `seed e2e-prepare` — ensure stable fixtures before the suite
- `seed e2e-teardown` — clean disposable data after the suite
- Enable with `E2E_SEED_WRAP=1` in `globalSetup` / `globalTeardown`

## Destructive flows

Support `--yes` / `SEED_ASSUME_YES=1` for CI; prompt in interactive mode.

Keep `seed/**/*.ts` in `tsconfig.json` `include`.
