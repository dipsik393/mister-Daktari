import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dotenv from "dotenv";

dotenv.config();

// Use the backend URL from .env
const BASE_URL = process.env.VITE_BASE_URL || "http://localhost:5001";
console.log("Backend Base URL:", BASE_URL);

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: BASE_URL, // must be exactly http://localhost:5001
        changeOrigin: true,
        secure: false,     // only needed for HTTPS self-signed
      },
    },
  },
});