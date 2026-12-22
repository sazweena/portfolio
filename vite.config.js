import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves the site from /portfolio/; Vercel and local dev use /
export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_PAGES ? '/portfolio/' : '/',
  server: { port: 5173, open: false },
})
