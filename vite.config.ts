/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { siteFiles } from './site-files.ts'

// BASE_PATH and SITE_URL are set by the deploy workflow from GitHub Pages, e.g.
// "/sql-from-zero/" and "https://nazarm30.github.io/sql-from-zero". On a custom domain they
// become "/" and "https://the-domain".
// GitHub reports a new domain as http:// until Enforce HTTPS is on; the site is always https://.
const siteUrl = (process.env.SITE_URL ?? 'https://sqlfromzero.com').replace(/^http:/, 'https:')

export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), siteFiles(siteUrl)],
  define: {
    // Analytics counts visits on the host the site is published to, so a new domain is
    // picked up without code changes. A build can still name hosts itself.
    'import.meta.env.VITE_ANALYTICS_HOSTS': JSON.stringify(
      process.env.VITE_ANALYTICS_HOSTS ?? new URL(siteUrl).hostname,
    ),
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.tsx'],
    // The statistics service has its own tests, run from worker/.
    exclude: ['**/node_modules/**', 'worker/**'],
    css: { modules: { classNameStrategy: 'non-scoped' } },
  },
})
