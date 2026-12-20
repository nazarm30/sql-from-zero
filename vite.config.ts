/// <reference types="vitest/config" />
import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/**
 * GitHub Pages serves 404.html for any path it doesn't know. Making it a copy
 * of index.html lets the app handle deep links such as /levels/2 itself.
 */
function spaFallback(): Plugin {
  let outDir = 'dist'
  return {
    name: 'spa-fallback',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    closeBundle() {
      copyFileSync(resolve(outDir, 'index.html'), resolve(outDir, '404.html'))
    },
  }
}

// BASE_PATH is set by the deploy workflow, e.g. "/sql-from-zero/" on GitHub Pages.
// On a custom domain it stays "/".
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), spaFallback()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.tsx'],
    // The statistics service has its own tests, run from worker/.
    exclude: ['**/node_modules/**', 'worker/**'],
    css: { modules: { classNameStrategy: 'non-scoped' } },
  },
})
