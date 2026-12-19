import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  testIgnore: "**/unit/**",
  timeout: 90000,
  workers: 3,
  use: { baseURL: "http://127.0.0.1:5173", reducedMotion: "reduce" },
  webServer: {
    command: "npm run dev -- --host 127.0.0.1",
    url: "http://127.0.0.1:5173",
    reuseExistingServer: true,
  },
  projects: [
    { name: "Chromium", use: { browserName: "chromium" } },
    { name: "WebKit", use: { browserName: "webkit" } },
    { name: "Firefox", use: { browserName: "firefox" } },
  ],
});
