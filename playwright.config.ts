import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.E2E_PORT ?? 3100);
const baseURL = `http://localhost:${PORT}`;

/**
 * End-to-end tests run against a real dev server with the local mock provider.
 * Orders live in the in-memory store, so one worker keeps the run deterministic.
 * Production behaviour (Postgres, Dojo keys) is covered by unit tests and the
 * sandbox checklist in README.md.
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  workers: 1,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  timeout: 90_000,
  expect: { timeout: 15_000 },
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : [['list']],
  use: {
    baseURL,
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: `npx next dev --port ${PORT}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: {
      NODE_ENV: 'development',
      PAYMENT_PROVIDER: 'mock',
      DOJO_WEBHOOK_SECRET: 'test_webhook_secret_for_local_only',
      NEXT_PUBLIC_APP_URL: baseURL,
      DATABASE_URL: '',
    },
  },
});
