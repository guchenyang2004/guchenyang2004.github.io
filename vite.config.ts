import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import markdown from './plugins/vite-plugin-markdown'
import contentImages from './plugins/vite-plugin-content-images'
import { basename, resolve } from 'path'
import { copyFileSync, cpSync, writeFileSync } from 'fs'

// https://vitejs.dev/config/
export default defineConfig({
  base: process.env.BASE_URL || '/',
  plugins: [
    react(),
    markdown(),
    contentImages(),
    {
      name: 'portfolio-static-files',
      apply: 'build',
      writeBundle() {
        const outDir = resolve(__dirname, 'dist')
        const publicDir = resolve(__dirname, 'public')
        // GitHub Pages hosts the replay gallery. Vercel proxies its original URLs.
        const excluded = new Set([resolve(publicDir, 'screenshots')])
        if (process.env.SKIP_REPLAYS === '1') {
          excluded.add(resolve(publicDir, 'humaniod-rua'))
        }
        cpSync(publicDir, outDir, {
          recursive: true,
          filter: path => !excluded.has(path) && basename(path) !== '.DS_Store',
        })

        // Serve direct links on GitHub Pages without relying on a 404 response.
        for (const page of ['experience', 'publications', '404']) {
          copyFileSync(resolve(outDir, 'index.html'), resolve(outDir, `${page}.html`))
        }
        writeFileSync(resolve(outDir, '.nojekyll'), '')
      }
    }
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@content/zh': resolve(__dirname, 'content/zh'),
      '@content': resolve(__dirname, 'content'),
    }
  },
  build: {
    outDir: 'dist',
    copyPublicDir: false,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html')
      }
    }
  }
})
