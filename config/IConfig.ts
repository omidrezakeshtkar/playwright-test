export interface DefaultConfig {
  environment: 'development' | 'staging' | 'production';
  app: IAppConfig;
}

export interface IAppConfig {
  /** Playwright `baseURL` — e.g. https://playwright.dev or http://localhost:3000 */
  url: string;
  /** Optional path to UI source for selector verification (monorepo app folder) */
  frontendRoot?: string;
}
