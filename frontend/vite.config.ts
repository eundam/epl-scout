import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()], // Tailwind CSS 플러그인 등록
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') }, // @ = src 폴더
  },
})