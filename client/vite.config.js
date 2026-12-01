import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
  server: {
    proxy: {
      "/api": "http://localhost:3001",
      "/music": "http://localhost:3001",
      "/covers": "http://localhost:3001",
    },
  },
  build: {
 outDir: "../server/public",
  emptyOutDir: true,
},
});
