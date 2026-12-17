import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { chatApi } from './server/vitePlugin'

export default defineConfig({
  plugins: [react(), tailwindcss(), chatApi()],
  base: process.env.VITE_BASE ?? '/',
  server: { port: 5173, host: true },
})
