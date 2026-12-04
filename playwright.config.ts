import { defineConfig, devices } from '@playwright/test';

// En CI, BASE_URL apunta a la vista previa. Sin ella se sirve el build local con Wrangler.
const previewUrl = process.env.BASE_URL;

export default defineConfig({
  testDir: 'tests/e2e',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  use: { baseURL: previewUrl ?? 'http://localhost:8787', trace: 'on-first-retry' },
  projects: [
    { name: 'chromium', use: devices['Desktop Chrome'] },
    { name: 'firefox', use: devices['Desktop Firefox'] },
    { name: 'webkit', use: devices['Desktop Safari'] },
  ],
  webServer: previewUrl
    ? undefined
    : {
        command: 'npm run preview:local',
        url: 'http://localhost:8787',
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
});
