import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'   // ✅ এটা missing ছিল
import tailwindcss from '@tailwindcss/vite'
import path from "path"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})