import { defineConfig, devices } from '@playwright/test'

/**
 * End-to-end tests run against the real production build (pre-rendered HTML + hydration),
 * served by `vite preview`. They use the locally installed Google Chrome (channel: 'chrome'),
 * so no extra browser download is needed. Run with: npm run test:e2e
 */
const PORT = 4173
/** Set BASE_URL to test a deployed site instead, e.g. BASE_URL=https://sk-jain-and-sons.vercel.app */
const BASE_URL = process.env.BASE_URL

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: BASE_URL ?? `http://localhost:${PORT}`,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    timezoneId: 'Asia/Kolkata',
    locale: 'en-IN',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], channel: 'chrome' } },
    { name: 'mobile', use: { ...devices['Pixel 7'], channel: 'chrome' } },
  ],
  webServer: BASE_URL ? undefined : {
    command: `npx vite preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
  },
})
