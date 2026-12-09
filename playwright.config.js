import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './test/e2e',
  reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:3000', browserName: 'chromium' },
  webServer: {
    command: 'npm start',
    url: 'http://127.0.0.1:3000/health',
    reuseExistingServer: !process.env.CI,
    timeout: 30_000
  }
});
