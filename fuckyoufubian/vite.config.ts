import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
    dedupe: ['vue', 'vue-router', 'lucide-vue-next'],
  },
  optimizeDeps: {
    exclude: ['@fuckyou/template'],
  },
  server: {
    host: '0.0.0.0',
    allowedHosts: true,
    port: 5173,
    fs: {
      allow: ['..'],
    },
  },
  preview: {
    host: '0.0.0.0',
    allowedHosts: true,
    port: 4173,
  },
})
