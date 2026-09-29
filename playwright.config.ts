import { defineConfig } from '@playwright/test';
import { tmpdir } from 'node:os';
import path from 'node:path';
export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  workers: 1,
  timeout: 45000,
  retries: 0,
  use: { baseURL: 'http://localhost:3016', channel: 'chrome', trace: 'retain-on-failure' },
  webServer: {
    command: 'npm run dev -- --port 3016',
    url: 'http://localhost:3016/commerce',
    reuseExistingServer: false,
    timeout: 60000,
    env: {
      COMMERCE_STATE_DIR: path.join(tmpdir(), `heav3ns-e2e-${process.pid}`),
      SUPABASE_URL: '',
      SUPABASE_SERVICE_ROLE_KEY: '',
      COMMERCE_ADMIN_TOKEN: '',
      NEXT_TELEMETRY_DISABLED: '1',
    },
  },
});
