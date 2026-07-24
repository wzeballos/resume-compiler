import { defineConfig } from "vitest/config";
export default defineConfig({
  test: {
    environment: "node",
    globals: true,
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
      exclude: [
        "node_modules",
        "dist",
        "*.config.*",
        "{vite,vitest,webpack,rollup,esbuild,web vite,parcel}.config.*",
        "test/**",
        "tests/**",
        "src/**/*.{test,spec}.{ts,tsx}",
      ],
    },
  },
});
//# sourceMappingURL=vitest.config.js.map
