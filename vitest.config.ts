import { defineConfig } from "vitest/config";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      "@": dirname,
    },
  },
  test: {
    environment: "jsdom",
    exclude: ["node_modules/**", ".next/**", "e2e/**"],
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
  },
});
