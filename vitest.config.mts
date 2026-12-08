import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    // Keep Vitest on src/ tests; Playwright owns e2e/.
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
    env: { TZ: "UTC" },
    coverage: {
      provider: "v8",
      include: ["src/lib/**"],
    },
  },
});
