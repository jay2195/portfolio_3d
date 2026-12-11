import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Use relative asset paths so dist/index.html works in any subdirectory or when opened directly.
  base: './',
  plugins: [react()],
  server: { host: true, port: 5173 },
})
