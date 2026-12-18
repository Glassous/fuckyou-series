import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, URL } from 'node:url'

function listRoutes(contentDir: string, extraRoutes: string[] = []): string[] {
  const routes = new Set<string>(extraRoutes)
  const walk = (dir: string, prefix: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const rel = prefix ? `${prefix}/${entry.name}` : entry.name
      if (entry.isDirectory()) {
        walk(path.join(dir, entry.name), rel)
      } else if (entry.name.endsWith('.md')) {
        routes.add(rel.replace(/\.md$/, ''))
        if (prefix) routes.add(prefix)
      }
    }
  }
  walk(contentDir, '')
  return [...routes].sort()
}

/** 静态托管（OpenResty/Nginx）不做 SPA 回退，为每个路由生成可直接访问的目录入口 */
function routeEntries(routes: string[]): Plugin {
  let outDir = ''
  return {
    name: 'route-entries',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const html = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8')
      for (const route of routes) {
        const dir = path.join(outDir, route)
        fs.mkdirSync(dir, { recursive: true })
        fs.writeFileSync(path.join(dir, 'index.html'), html)
      }
    },
  }
}

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
    routeEntries(
      listRoutes(fileURLToPath(new URL('./src/content', import.meta.url)), ['practice']),
    ),
  ],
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
    fs: {
      allow: ['..'],
    },
  },
  build: {
    chunkSizeWarningLimit: 2000,
  },
})
