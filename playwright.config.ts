
import { defineConfig, devices } from '@playwright/test';
import { env } from './utils/env';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: 30000,

  expect: {
    timeout: 5000,
  },

  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    [
      'allure-playwright',
      {
        resultsDir: 'allure-results',
        detail: true,
        suiteTitle: true,
        environmentInfo: {
          framework: 'Playwright',
          language: 'TypeScript',
          node_version: process.version,
          os: process.platform,
          test_environment: env.environment,
        },
      },
    ],
  ],

  use: {
    baseURL: env.baseURL,
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    actionTimeout: 10000,
  },

 projects: [
  {
    name: 'chromium',
    testIgnore: '**/api/**',
    use: { ...devices['Desktop Chrome'] },
  },
  {
    name: 'firefox',
    testIgnore: '**/api/**',
    use: { ...devices['Desktop Firefox'] },
  },
  {
    name: 'webkit',
    testIgnore: '**/api/**',
    use: { ...devices['Desktop Safari'] },
  },
  {
    name: 'api',
    testMatch: '**/api/**/*.spec.ts',
  },
],
});
