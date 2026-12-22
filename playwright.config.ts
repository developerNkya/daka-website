import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  workers: 1,
  use: { baseURL: 'http://127.0.0.1:5183', reducedMotion: 'reduce' },
  webServer: {
    command: 'npm run build && node scripts/test-server.mjs',
    url: 'http://127.0.0.1:5183/workspace',
    timeout: 60000,
  },
})
