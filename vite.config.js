import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react()],
  server: {
    // Com VITE_API_BASE_URL=/ no .env.local, o Vite repassa /api para o backend local
    // (mesmo comportamento do rewrite da Vercel em produção).
    proxy: {
      "/api": { target: process.env.VITE_DEV_API_TARGET || "http://localhost:5000", changeOrigin: true },
    },
  },
});
