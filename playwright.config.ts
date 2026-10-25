import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:5173';

export default defineConfig({
  testDir: './e2e',
  timeout: 60 * 1000,
  workers: 1,
  fullyParallel: false,
  use: {
    baseURL,
    trace: 'on-first-retry',
    navigationTimeout: 60 * 1000,
  },
  webServer: {
    command: 'pnpm --filter @workspace/upnexa exec vite --config vite.config.ts --host 127.0.0.1 --port 5173 --strictPort',
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
    stdout: 'pipe',
    stderr: 'pipe',
    env: {
      ...process.env,
      PORT: '5173',
      VITE_APP_URL: process.env.VITE_APP_URL || baseURL,
    },
  },
});