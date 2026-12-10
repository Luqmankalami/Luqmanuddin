import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages configuration:
// Target repo: https://github.com/Luqmankalami/Luqmankalami.github.io
// User pages deploy at the root domain (https://Luqmankalami.github.io/), so base is '/'.
// If deploying to a project repository (e.g., https://Luqmankalami.github.io/portfolio/),
// change base to '/portfolio/'.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
