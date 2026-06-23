import { test, expect } from '@playwright/test';

import { openPage } from '../../helpers/utils/openPage';

test.describe('Playwright.dev homepage visual snapshot', () => {
  test(
    'TC-PW-SN-002 hero region matches screenshot',
    { tag: ['@snapshot', '@visual', '@smoke'] },
    async ({ page }) => {
      await openPage(page, { route: '/' });

      await expect(page.getByRole('banner')).toHaveScreenshot('homepage-hero.png');
    },
  );
});
