import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  define: {
    // Fix for amazon-cognito-identity-js in browser
    global: 'globalThis',
    'process.env': {},
  },
  resolve: {
    alias: {
      './runtimeConfig': './runtimeConfig.browser',
    },
  },
  // Development mode optimization - pre-bundle dependencies like production
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      '@mui/system',
      '@mui/base',
      '@mui/material',
      '@emotion/react',
      '@emotion/styled',
      '@emotion/cache',
      'buffer',
      'amazon-cognito-identity-js',
      '@tanstack/react-query',
      'axios',
      'framer-motion',
    ],
  },
  // Development server configuration
  server: {
    // Proxy API requests to bypass CORS in development
    proxy: {
      '/api': {
        target: 'https://v7agf76rrh.execute-api.ap-southeast-1.amazonaws.com/prod',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path,
        configure: (proxy) => {
          proxy.on('proxyReq', (proxyReq, req) => {
            // Forward Authorization header only
            // API Gateway will automatically inject X-User-Id from token
            if (req.headers.authorization) {
              proxyReq.setHeader('Authorization', req.headers.authorization);
            }
          });
        },
      },
    },
  },
  // Xóa debugger statements trong production
  // Note: Không xóa console để logger utility có thể xử lý
  // console.error vẫn cần trong production để track lỗi
  esbuild: {
    drop: mode === 'production' ? ['debugger'] : [],
  },
  build: {
    // Increase chunk size warning limit
    chunkSizeWarningLimit: 1500,

    rollupOptions: {
      output: {
        // Dùng chunking mặc định của Vite để tránh xung đột thứ tự tải vendor
        assetFileNames: 'assets/[name]-[hash][extname]',
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
      },
    },

    // Source map for production debugging (disabled for smaller build)
    sourcemap: false,

    // Minify with esbuild (faster than terser)
    minify: 'esbuild',

    // Target modern browsers for smaller bundles
    target: 'es2020',
  },
}))
