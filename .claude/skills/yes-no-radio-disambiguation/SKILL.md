---
name: yes-no-radio-disambiguation
description: Disambiguate Yes/No radio groups with radiogroup name scoping
---

# Yes/No radio disambiguation

When multiple radio groups reuse labels (`Yes`/`No`, `Enabled`/`Disabled`):

```typescript
await page
  .getByRole('radiogroup', { name: 'Disable registration' })
  .getByRole('radio', { name: 'Yes' })
  .click();
```

## Forbidden

Bare `page.getByRole('radio', { name: 'Yes' })` when multiple groups exist.

## Fallback

If no accessible group name exists, add ARIA on the frontend — do not rely on nth-index selectors.
