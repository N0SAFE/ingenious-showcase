import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";

export default defineConfig({
  plugins: [tsConfigPaths(), tailwindcss(), tanstackStart(), react()],
  server: {
    port: 4173,
    host: "127.0.0.1",
    strictPort: true,
    allowedHosts: ["portfolio.sebille.net", "localhost", "127.0.0.1"],
    middlewareMode: false,
  },
  preview: {
    port: 4173,
    host: "127.0.0.1",
    strictPort: true,
    allowedHosts: ["portfolio.sebille.net", "localhost", "127.0.0.1"],
  },
});
