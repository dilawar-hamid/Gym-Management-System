import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/Gym-Management-System/',
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
})
