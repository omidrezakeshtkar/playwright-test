import { test, expect } from '@playwright/test';

import { openPage } from '../helpers/utils/openPage';

test.describe('Playwright.dev homepage', () => {
  /* tc-doc
  precondition: Browser opens the site at the configured base URL (default playwright.dev).
  testData: None
  steps: |
    1. Open the homepage.
    2. Confirm the browser tab title includes "Playwright".
    3. Confirm the main hero heading mentions reliable web automation.
  expected: The homepage loads and the hero is visible.
  */
  test(
    'TC-PW-HP-001 loads with correct title and hero',
    { tag: ['@smoke', '@regression', '@priority-high'] },
    async ({ page }) => {
      await openPage(page, { route: '/' });

      await expect(page).toHaveTitle(/Playwright/);
      await expect(page.getByRole('heading', { level: 1 })).toContainText(
        'Playwright enables reliable web automation',
      );
    },
  );

  test(
    'TC-PW-HP-002 shows Playwright Test, CLI, and MCP sections',
    { tag: ['@smoke', '@regression', '@priority-medium'] },
    async ({ page }) => {
      await openPage(page, { route: '/' });

      await expect(page.getByRole('heading', { level: 3, name: 'Playwright Test' })).toBeVisible();
      await expect(page.getByRole('heading', { level: 3, name: 'Playwright CLI' })).toBeVisible();
      await expect(page.getByRole('heading', { level: 3, name: 'Playwright MCP' })).toBeVisible();
    },
  );

  test(
    'TC-PW-HP-003 Get started navigates to installation docs',
    { tag: ['@regression', '@priority-medium'] },
    async ({ page }) => {
      await openPage(page, { route: '/' });

      await page.getByRole('link', { name: 'Get started' }).click();

      await expect(page).toHaveURL(/\/docs\/intro/);
      await expect(page.getByRole('heading', { level: 1, name: 'Installation' })).toBeVisible();
    },
  );
});
