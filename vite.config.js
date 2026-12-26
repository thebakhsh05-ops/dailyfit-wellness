import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command: _command }) => ({
  base: _command === 'build' ? '/dailyfit-wellness/' : '/',
  plugins: [react(), tailwindcss()],
}))
