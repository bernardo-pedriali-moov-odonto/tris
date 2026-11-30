import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

const workspace = path.resolve(import.meta.dirname, "../..");

// A test-only entry point; no routes, flags or example URLs in the real app.
export default defineConfig({
  root: path.join(import.meta.dirname, "fixtures"),
  cacheDir: path.join(workspace, "node_modules/.vite-browser-tests"),
  publicDir: path.join(workspace, "client/public"),
  plugins: [react()],
  resolve: { alias: { "@": path.join(workspace, "client/src") } },
  css: { postcss: workspace },
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true,
    fs: { allow: [workspace] },
  },
});
