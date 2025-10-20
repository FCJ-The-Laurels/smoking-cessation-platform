import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  define: {
    // Fix for amazon-cognito-identity-js in browser
    global: 'globalThis',
  },
  resolve: {
    alias: {
      './runtimeConfig': './runtimeConfig.browser',
    },
  },
  // Xóa debugger statements trong production
  // Note: Không xóa console để logger utility có thể xử lý
  // console.error vẫn cần trong production để track lỗi
  esbuild: {
    drop: mode === 'production' ? ['debugger'] : [],
  },
}))
