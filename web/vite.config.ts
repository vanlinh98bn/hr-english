import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative base: the same build works on GitHub Pages (sub-path) and Netlify (root).
  base: './',
  plugins: [react(), tailwindcss()],
  // Fixed IPv4 address and port: localStorage belongs to one exact address.
  server: { host: '127.0.0.1', port: 5180, strictPort: true },
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
