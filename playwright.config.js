import {defineConfig} from '@playwright/test'

export default defineConfig({
  testDir: './tests/browser',
  timeout: 120000,
  expect: {timeout: 15000},
  fullyParallel: false,
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:5173',
    viewport: {width: 1440, height: 1000},
    headless: true,
    channel: process.env.PLAYWRIGHT_CHANNEL || 'chrome',
    launchOptions: {args: ['--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist']},
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  webServer: process.env.PLAYWRIGHT_BASE_URL ? undefined : {
    command: 'npm run dev -- --port 5173 --strictPort',
    url: 'http://localhost:5173',
    reuseExistingServer: true,
    timeout: 30000,
  },
})
