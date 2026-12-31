import { defineConfig } from "@playwright/test";
import { API_PORT, API_URL, INTERNAL_KEY, WEB_PORT, WEB_URL } from "./tests/config.mts";

// Tests the production build against a fake API, so no database or AI is needed.
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  workers: 2, // more browsers at once made tests time out on an 8 GB machine
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  // Long enough for the admin list's 5-second checks for finished drafts.
  expect: { timeout: 10_000 },
  use: {
    baseURL: WEB_URL,
    channel: "chrome", // the installed Chrome, which GitHub's runners also have
    trace: "retain-on-failure",
  },
  webServer: [
    { command: "node tests/fake-api.mts", url: `${API_URL}/health`, env: { PORT: String(API_PORT) } },
    {
      command: `npm run start -- -p ${WEB_PORT}`,
      url: `${WEB_URL}/login`,
      env: { API_URL, INTERNAL_API_KEY: INTERNAL_KEY },
    },
  ],
});
