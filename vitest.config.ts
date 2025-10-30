import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    globals: true,
    include: ["utils/**/*.test.ts", "**/*.spec.ts"],
    coverage: {
      enabled: false
    }
  }
});
