import { test, expect } from '@playwright/test';

import { openPage } from '../../helpers/utils/openPage';

test.describe('Playwright.dev homepage aria snapshot', () => {
  test(
    'TC-PW-SN-001 hero region matches accessibility tree',
    { tag: ['@snapshot', '@aria-label', '@smoke'] },
    async ({ page }) => {
      await openPage(page, { route: '/' });

      await expect(page.getByRole('banner')).toMatchAriaSnapshot();
    },
  );
});
