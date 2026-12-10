import { defineConfig } from "vite";

export default defineConfig({
  root: "src", // <--- THIS LINE IS CRITICAL
  clearScreen: false,
  server: {
    port: 1420,
    strictPort: true,
  },
});
