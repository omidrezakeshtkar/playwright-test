import { test, expect } from '@playwright/test';

import { openPage } from '../helpers/utils/openPage';

test(
  'TC-PW-TM-001 open playwright.dev homepage',
  { tag: ['@smoke', '@regression', '@priority-low'] },
  async ({ page }) => {
    await openPage(page, { route: '/' });

    await expect(page).toHaveTitle(/Playwright/);
  },
);
