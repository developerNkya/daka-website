import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  workers: 2,
  use: { baseURL: 'http://127.0.0.1:5183', reducedMotion: 'reduce' },
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 5183 --strictPort --bypass-lock',
    url: 'http://127.0.0.1:5183',
    timeout: 30000,
    env: {
      VITE_SUPABASE_URL: 'https://daka-test.supabase.co',
      VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_test',
      VITE_TURNSTILE_SITE_KEY: 'test-widget',
      VITE_FINANCIAL_HUB_URL: 'https://portal.example.test/register',
    },
  },
})
