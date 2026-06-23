---
name: project-storagestate-mapping
description: Map test folders to Playwright projects and storageState (auth patterns)
---

# Test folder ↔ Playwright project mapping

Document how folders map to **projects**, **tags**, and **storageState** in `playwright.config.ts`.

## This template (demo)

| Folder / pattern                     | Project               | Auth                         |
| ------------------------------------ | --------------------- | ---------------------------- |
| `src/tests/*.spec.ts` (non-snapshot) | `chromium`, `webkit`  | none — public playwright.dev |
| `src/tests/snapshot/**`              | snapshot configs only | none                         |

## When you add authentication

Typical pattern from [Playwright docs](https://playwright.dev/docs/auth):

```typescript
projects: [
  { name: 'setup', testMatch: /.*\.setup\.ts/ },
  {
    name: 'chromium-authenticated',
    use: { storageState: 'playwright/.auth/user.json' },
    dependencies: ['setup'],
  },
  {
    name: 'chromium-guest',
    testIgnore: /.*authenticated.*/,
  },
];
```

## Required

- Place role-specific specs under folders that match their project (e.g. `src/tests/admin/`, `src/tests/app/`).
- If a role/project is not implemented yet, use `test.skip` with an explicit reason — do not run privileged tests as guest.
