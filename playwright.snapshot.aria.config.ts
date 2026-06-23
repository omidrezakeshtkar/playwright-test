import { defineConfig, devices } from '@playwright/test';
import path from 'path';

process.env.NODE_CONFIG_DIR = path.join(__dirname, 'config');

const config = require('config');

export default defineConfig({
  testDir: './src/tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  reporter: [
    ['html', { outputFolder: 'playwright-report/', open: 'never' }],
    ['junit', { outputFile: 'playwright-report/report-snapshot-aria.xml', open: 'never' }],
  ],
  timeout: 60 * 1000,
  use: {
    baseURL: config.get('app').url,
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium-snapshot-aria',
      testMatch: '**/snapshot/**/*.aria.spec.ts',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1280, height: 720 },
      },
    },
  ],
});
