import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 5370, strictPort: true },
  preview: { port: 5370 },
  build: { chunkSizeWarningLimit: 700 },
})
