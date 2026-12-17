import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Dev server runs on http://localhost:5171 (strictPort: fails instead of picking another port).
export default defineConfig({
  plugins: [react()],
  server: { port: 5171, strictPort: true },
  preview: { port: 5171, strictPort: true },
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          motion: ['gsap', 'lenis'],
          swiper: ['swiper'],
        },
      },
    },
  },
})
