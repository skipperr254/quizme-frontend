import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import path from "path"
import { defineConfig } from "vitest/config"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
    // Only needed so @testing-library/jest-dom's setup-time `expect.extend`
    // has a global `expect` to attach to. Test files still import
    // describe/it/expect explicitly from "vitest" — that's unaffected.
    globals: true,
    // The default `forks` pool hangs indefinitely in this environment;
    // `threads` runs the same tests without the timeout.
    pool: "threads",
  },
})
