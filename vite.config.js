import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages configuration:
// Target repo: https://github.com/Luqmankalami/Luqmanuddin
// Project pages deploy under /<repo-name>/ (https://luqmankalami.github.io/Luqmanuddin/),
// so base must be '/Luqmanuddin/'.
export default defineConfig({
  base: '/Luqmanuddin/',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
