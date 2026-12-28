import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  use: { baseURL: "http://localhost:3100", channel: "chrome" },
  webServer: { command: "npm start -- -p 3100", url: "http://localhost:3100" },
});
