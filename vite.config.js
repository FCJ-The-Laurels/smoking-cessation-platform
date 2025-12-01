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
    // Tăng chunk size warning limit (warning ở 600KB)
    chunkSizeWarningLimit: 600,

    rollupOptions: {
      output: {
        // Manual chunks để optimize code splitting (function syntax for rolldown)
        manualChunks(id) {
          // React core libraries (~150KB)
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/')) {
            return 'react-vendor';
          }

          // React Router (~50KB)
          if (id.includes('node_modules/react-router-dom/')) {
            return 'react-router';
          }

          // Material UI + Emotion (~400KB total, split to 2 chunks)
          if (
            id.includes('node_modules/@mui/material/') ||
            id.includes('node_modules/@emotion/react/') ||
            id.includes('node_modules/@emotion/styled/')
          ) {
            return 'mui-core';
          }

          // MUI Icons
          if (id.includes('node_modules/@mui/icons-material/')) {
            return 'mui-icons';
          }

          // AWS Cognito (~100KB)
          if (id.includes('node_modules/amazon-cognito-identity-js/')) {
            return 'aws-cognito';
          }

          // Animation library (~100KB)
          if (id.includes('node_modules/framer-motion/')) {
            return 'framer-motion';
          }

          // HTTP client + utilities (~50KB)
          if (
            id.includes('node_modules/axios/') ||
            id.includes('node_modules/react-hook-form/') ||
            id.includes('node_modules/@hookform/resolvers/') ||
            id.includes('node_modules/zod/')
          ) {
            return 'utils';
          }

          // Other node_modules go to vendor chunk
          if (id.includes('node_modules/')) {
            return 'vendor';
          }
        },

        // Simple asset naming (rolldown-vite compatible)
        assetFileNames: 'assets/[name]-[hash][extname]',
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
      },
    },

    // Source map cho production debugging (optional)
    sourcemap: false,

    // Minify options
    minify: 'esbuild',

    // Target modern browsers
    target: 'es2020',
  },
}))
