import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    // Allow resolving .ts files from linked packages
    conditions: ["import", "module", "default"],
  },
  test: {
    // Inline the linked package so Vite transforms its .ts files
    server: {
      deps: {
        inline: ["cryptographic-coupons"],
      },
    },
  },
});
