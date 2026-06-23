import { test, expect } from '@playwright/test';

import { openPage } from '../helpers/utils/openPage';

test.describe('Playwright.dev documentation', () => {
  test(
    'TC-PW-DO-001 installation page shows getting started content',
    { tag: ['@smoke', '@regression', '@priority-high'] },
    async ({ page }) => {
      await openPage(page, { route: '/docs/intro' });

      await expect(page.getByRole('heading', { level: 1, name: 'Installation' })).toBeVisible();
      await expect(
        page.getByRole('heading', { level: 2, name: 'Installing Playwright' }),
      ).toBeVisible();
      await expect(page.getByText('npm init playwright@latest')).toBeVisible();
    },
  );

  test(
    'TC-PW-DO-002 sidebar navigates to writing tests',
    { tag: ['@regression', '@priority-medium'] },
    async ({ page }) => {
      await openPage(page, { route: '/docs/intro' });

      await page.getByRole('link', { name: 'Writing tests', exact: true }).click();

      await expect(page).toHaveURL(/\/docs\/writing-tests/);
      await expect(page.getByRole('heading', { level: 1, name: 'Writing tests' })).toBeVisible();
    },
  );

  test(
    'TC-PW-DO-003 what is next links to writing tests',
    { tag: ['@regression', '@priority-low'] },
    async ({ page }) => {
      await openPage(page, { route: '/docs/intro' });

      await page
        .getByRole('link', {
          name: 'Write tests using web-first assertions, fixtures and locators',
        })
        .click();

      await expect(page).toHaveURL(/\/docs\/writing-tests/);
    },
  );
});
