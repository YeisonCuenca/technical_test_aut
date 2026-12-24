import { defineConfig, devices } from '@playwright/test';
import type { SerenityFixtures, SerenityWorkerFixtures } from '@serenity-js/playwright-test';
import { env } from './src/config/env';

export default defineConfig<SerenityFixtures, SerenityWorkerFixtures>({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 2,
  reporter: [
    ['@serenity-js/playwright-test', {
      crew: [
        '@serenity-js/console-reporter',
      ],
    }],
    ['html', { open: 'never' }],
  ],
  use: {
    defaultActorName: 'Customer',
  },
  projects: [
    {
      name: 'e2e-chromium',
      testMatch: /tests\/e2e\/.*\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: env.baseUrl,
        trace: 'on',
        screenshot: 'on',
        video: 'retain-on-failure',
      },
    },
    {
      name: 'api',
      testMatch: /tests\/api\/.*\.spec\.ts/,
      fullyParallel: false,
      use: {
        trace: 'on',
        screenshot: 'off',
        video: 'off',
      },
    },
  ],
});