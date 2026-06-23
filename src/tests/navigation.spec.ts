import { test, expect } from '@playwright/test';

import { openPage } from '../helpers/utils/openPage';

test.describe('Playwright.dev navigation', () => {
  test(
    'TC-PW-NV-001 main nav links to docs, API, MCP, and CLI',
    { tag: ['@smoke', '@regression', '@priority-high'] },
    async ({ page }) => {
      await openPage(page, { route: '/' });

      const nav = page.getByRole('navigation', { name: 'Main' });

      await nav.getByRole('link', { name: 'Docs' }).click();
      await expect(page).toHaveURL(/\/docs\/intro/);

      await nav.getByRole('link', { name: 'API' }).click();
      await expect(page).toHaveURL(/\/docs\/api\/class-playwright/);

      await nav.getByRole('link', { name: 'MCP' }).click();
      await expect(page).toHaveURL(/\/mcp\/introduction/);

      await nav.getByRole('link', { name: 'CLI' }).click();
      await expect(page).toHaveURL(/\/agent-cli\/introduction/);
    },
  );

  test(
    'TC-PW-NV-002 footer getting started link opens installation docs',
    { tag: ['@regression', '@priority-medium'] },
    async ({ page }) => {
      await openPage(page, { route: '/' });

      await page.getByRole('contentinfo').getByRole('link', { name: 'Getting started' }).click();

      await expect(page).toHaveURL(/\/docs\/intro/);
      await expect(page.getByRole('heading', { level: 1, name: 'Installation' })).toBeVisible();
    },
  );

  test(
    'TC-PW-NV-003 logo returns to homepage',
    { tag: ['@regression', '@priority-medium'] },
    async ({ page }) => {
      await openPage(page, { route: '/docs/intro' });

      await page.getByRole('link', { name: 'Playwright logo Playwright' }).click();

      await expect(page).toHaveURL(/playwright\.dev\/?$/);
      await expect(page.getByRole('heading', { level: 1 })).toContainText(
        'Playwright enables reliable web automation',
      );
    },
  );
});
