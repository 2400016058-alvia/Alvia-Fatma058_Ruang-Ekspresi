import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/Alvia-Fatma058_Ruang-Ekspresi/", // WAJIB untuk GitHub Pages
})
