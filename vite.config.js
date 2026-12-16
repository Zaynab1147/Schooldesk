import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectDirectory = dirname(fileURLToPath(import.meta.url))
const envDirectory = resolve(projectDirectory, '..')

export default defineConfig(({ mode }) => {
  const { LIVE_PUBLIC_KEY = '' } = loadEnv(mode, envDirectory, 'LIVE_PUBLIC_KEY')

  return {
    define: {
      'import.meta.env.VITE_PAYSTACK_PUBLIC_KEY': JSON.stringify(LIVE_PUBLIC_KEY),
    },
    plugins: [react(), tailwindcss()],
  }
})