import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Served from the root of concordiabirthcare.com (GitHub Pages custom domain).
export default defineConfig({
  plugins: [react()],
  base: '/',
})
