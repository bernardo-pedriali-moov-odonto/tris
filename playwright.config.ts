import { defineConfig, devices } from "@playwright/test";
import { existsSync } from "node:fs";
import { delimiter, join } from "node:path";

// Nix's Chromium includes its shared libraries; downloaded Linux binaries do not.
// Elsewhere, fall back to the browser installed by `playwright install chromium`.
const systemChromium = process.env.PATH?.split(delimiter)
  .map((directory) => join(directory, "chromium"))
  .find((executable) => existsSync(executable));

export default defineConfig({
  testDir: "./tests/browser",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 2,
  reporter: "list",
  outputDir: "generated-artifacts/playwright",
  use: {
    baseURL: "http://127.0.0.1:5173",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    launchOptions: { executablePath: systemChromium },
  },
  projects: [
    { name: "touch-chromium", use: { ...devices["Pixel 7"] } },
    { name: "desktop-chromium", use: { ...devices["Desktop Chrome"] } },
  ],
  webServer: {
    command: "npx vite --config tests/browser/vite.config.ts",
    url: "http://127.0.0.1:5173",
    reuseExistingServer: false,
  },
});
