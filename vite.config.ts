import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [
      'sacerdotal-jeannine-trochaically.ngrok-free.dev', // tu URL de ngrok
    ],
  },
})