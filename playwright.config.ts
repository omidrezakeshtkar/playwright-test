import { defineConfig, devices } from '@playwright/test';
import path from 'path';

// Playwright VS Code extension reads NODE_CONFIG_DIR + `config` package (not dotenv).
process.env.NODE_CONFIG_DIR = path.join(__dirname, 'config');

const config = require('config');

export default defineConfig({
  testDir: './src/tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html', { outputFolder: 'playwright-report/', open: 'never' }],
    ['junit', { outputFile: 'playwright-report/report.xml', open: 'never' }],
  ],

  timeout: 5 * 60 * 1000,

  use: {
    baseURL: config.get('app').url,
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
      testIgnore: '**/snapshot/**',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'webkit',
      testIgnore: '**/snapshot/**',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
