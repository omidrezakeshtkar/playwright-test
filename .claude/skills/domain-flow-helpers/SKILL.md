---
name: domain-flow-helpers
description: Extract multi-step UI flows into typed helpers under src/helpers
---

# Domain flow helpers

When a test repeats a **multi-step user flow**, extract it into a helper instead of duplicating Playwright chains.

## Where to put code

| Kind             | Directory                           | Examples                             |
| ---------------- | ----------------------------------- | ------------------------------------ |
| Generic          | `src/helpers/utils/`                | `openPage`, screenshot utilities     |
| Shared app flows | `src/helpers/app/_shared/`          | `authenticate.ts`, header navigation |
| Feature flows    | `src/helpers/app/<area>/<feature>/` | checkout, settings, admin lists      |

## API shape

```typescript
import { Page } from '@playwright/test';

export interface IOpenDashboardOptions {
  section?: 'Home' | 'Settings';
}

export const openDashboard = async (page: Page, options?: IOpenDashboardOptions): Promise<void> => {
  // accessibility-first selectors, verified against app.frontendRoot or live UI
};
```

- `page` is always the first argument.
- Use literal unions for fixed UI choices in options interfaces.
- Search existing helpers before adding new ones.

Complements `skill and` skill.
