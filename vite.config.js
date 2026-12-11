import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      onwarn(warning, defaultHandler) {
        if (warning.code === 'EVAL') return
        defaultHandler(warning)
      },
    },
    rolldownOptions: {
      onwarn(warning, defaultHandler) {
        if (warning.code === 'EVAL') return
        defaultHandler(warning)
      },
    },
  },
})
