// ABOUTME: Vite configuration for the React client.
// ABOUTME: Configures React plugin and API proxy to the Express server.

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://localhost:3001",
    },
  },
});
