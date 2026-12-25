import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    fs: { allow: [".."] },
    proxy: {
      "/api": "http://127.0.0.1:3000",
      "/logo.png": "http://127.0.0.1:3000",
      "/uploads": "http://127.0.0.1:3000",
      "/flag-icons": "http://127.0.0.1:3000"
    }
  }
});
