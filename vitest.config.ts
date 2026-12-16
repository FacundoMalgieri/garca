import babel from "@rolldown/plugin-babel";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import path from "path";
import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    react(),
    // plugin-react 6 dropped its `babel` option; the React Compiler now runs
    // through @rolldown/plugin-babel with the preset plugin-react exports.
    babel({
      presets: [reactCompilerPreset()],
    }),
  ],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    include: ["**/*.test.{ts,tsx}"],
    // Sin esto, un worktree en .claude/worktrees/ hace correr la suite dos veces
    // y la copia falla por resolución de módulos.
    exclude: [...configDefaults.exclude, "**/.claude/**"],
    coverage: {
      provider: "istanbul",
      reporter: ["text", "json", "html"],
      exclude: [
        "node_modules/",
        "src/test/",
        "**/*.d.ts",
        "**/*.config.*",
        "**/types/**",
        // Scrapers - require real AFIP connection, tested manually
        "src/lib/scrapers/afip/index.ts",
        "src/lib/scrapers/afip/steps/**",
        "src/lib/scrapers/afip/events.ts",
        "src/lib/scrapers/monotributo/index.ts",
        // API routes that call scrapers
        "src/app/api/arca/**",
        "src/app/api/monotributo/**",
        // External widget - depends on Cloudflare script
        "src/components/TurnstileWidget/**",
      ],
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});

