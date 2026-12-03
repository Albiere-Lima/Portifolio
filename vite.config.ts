import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Vite config — https://vitejs.dev/config/

export default defineConfig({
  base: '/Portifolio/',
  plugins: [
    react(),
    tailwindcss(),
  ],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
  server: {
    host: true,
    port: parseInt(process.env.PORT || '5173'),
    strictPort: true,
  },
  preview: {
    host: true,
    port: parseInt(process.env.PORT || '5173'),
  },
})