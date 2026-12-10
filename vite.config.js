import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',
  server: {
    watch: {
      ignored: ['**/public/videos/**'],
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
})
