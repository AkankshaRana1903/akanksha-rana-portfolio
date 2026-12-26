import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
export default defineConfig({
  base: './',
  plugins: [react(), tailwind()],
  build: { rollupOptions: { output: { manualChunks: (id) => (/node_modules\/(three|@react-three)/.test(id) ? 'three' : undefined) } } },
})
