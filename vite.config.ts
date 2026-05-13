import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {

  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [tailwindcss(), vue()],
    server: {
      proxy: {
        '/otp-api': {
          target: env.VITE_URL_BASE_OTP, 
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/otp-api/, '')
        }
      }
    }
  }
})