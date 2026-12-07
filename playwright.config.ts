import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:5173';

export default defineConfig({
  testDir: './e2e',
  timeout: 90 * 1000,
  workers: 1,
  fullyParallel: false,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL,
    trace: 'on-first-retry',
    navigationTimeout: 90 * 1000,
  },
  webServer: {
    command:
      'pnpm --filter @workspace/upnexa exec vite --config vite.config.ts --host 127.0.0.1 --port 5173 --strictPort',
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 180 * 1000,
    stdout: 'pipe',
    stderr: 'pipe',
    env: {
      ...process.env,
      PORT: '5173',
      VITE_APP_URL: process.env.VITE_APP_URL || baseURL,
      // Test-only values so the lazy Supabase client initializes. The contact
      // E2E test intercepts the network call; no real project is contacted.
      VITE_SUPABASE_URL:
        process.env.VITE_SUPABASE_URL || 'https://e2e-test.supabase.co',
      VITE_SUPABASE_ANON_KEY:
        process.env.VITE_SUPABASE_ANON_KEY || 'e2e-test-anon-key',
    },
  },
});
