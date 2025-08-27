import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/suites',
  fullyParallel: true,

  reporter: 'html',
  use: {
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    trace: 'on-first-retry',
    screenshot: 'on-first-failure',
    baseURL: 'https://enotes.pointschool.ru',
    navigationTimeout: 30*1000,
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  reporter: [
    ['list'],
    [require.resolve('allure-playwright'), {
      outputFolder: 'allure-results',
      detail: true
    }],
    ['json', {
      outputFile: 'test-results/json-report.json'
    }],
    ['html', {
      outputFolder: 'html-report',
      open: 'never'
    }]
  ],

  expect: {
    timeout: 5000,
    toMatchSnapshot: {threshold: 0.9},
    toHaveScreenshot: {maxDiffPixels: 30, caret: 'hide'}
  },

  snapshotDir: 'tests/screens'
});
