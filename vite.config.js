import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // three.js is one large chunk that only loads with the 3D view.
  build: { chunkSizeWarningLimit: 900 },
  test: { include: ['test/**/*.test.{js,jsx}'] },
})
