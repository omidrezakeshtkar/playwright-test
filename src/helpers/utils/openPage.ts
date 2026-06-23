import { Page } from '@playwright/test';

interface IOpenPageOptions {
  route: string;
}

export const openPage = async (page: Page, options: IOpenPageOptions): Promise<void> => {
  const route = options.route.startsWith('/') ? options.route : `/${options.route}`;
  await page.goto(route);
};
