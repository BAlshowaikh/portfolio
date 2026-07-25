/*
  vite.config.ts
  Vite build config. Adds the Tailwind v4 plugin (no separate PostCSS/
  tailwind.config.js needed) and the `@` -> `src` path alias used
  throughout the app's imports.
*/
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
