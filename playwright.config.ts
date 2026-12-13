import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  use: {
    baseURL: process.env.TEST_URL || "http://127.0.0.1:4173/",
    channel: process.env.BROWSER_CHANNEL,
    reducedMotion: "reduce",
  },
  webServer: process.env.TEST_URL
    ? undefined
    : {
        command: "npm run preview -- --host 127.0.0.1 --strictPort",
        port: 4173,
      },
});
