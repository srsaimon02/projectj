import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative links, so the game works from any folder, like github.io/job-hopper/
  base: './',
  plugins: [react()],
})
