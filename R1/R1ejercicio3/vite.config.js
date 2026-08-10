import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuración estándar de Vite para un proyecto React independiente
export default defineConfig({
  plugins: [react()],
})
