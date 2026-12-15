import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'react-vendor', test: /node_modules[\\/](react|react-dom|react-router-dom)/ },
            { name: 'motion-vendor', test: /node_modules[\\/](gsap|lenis)/ },
            { name: 'three-vendor', test: /node_modules[\\/](three|@react-three)/ },
          ],
        },
      },
    },
  },
})
