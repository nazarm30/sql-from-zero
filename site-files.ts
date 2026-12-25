/**
 * Build-time files that depend on where the site lives: link-preview tags in index.html,
 * the web app manifest, robots.txt and sitemap.xml.
 *
 * SITE_URL is set by the deploy workflow from GitHub Pages ("https://nazarm30.github.io/sql-from-zero"
 * today, the custom domain once there is one), so moving the site changes nothing here.
 */
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { runnerImport, type Plugin } from 'vite'
import type { Level } from './src/course/types'

const TITLE = 'SQL from Zero: learn SQL by working at a plant shop'
const DESCRIPTION =
  'A free, story-driven SQL course for complete beginners. Learn SQL by answering real questions at a plant shop, right in your browser. In English and Ukrainian.'

export interface SitePage {
  /** With a trailing slash, as GitHub Pages serves a folder's index.html. */
  path: string
  title: string
}

/** Every page worth listing for search engines: home, levels, lessons, tasks and the bonus. */
export function sitePages(LEVELS: readonly Level[], BONUS: Level): SitePage[] {
  const name = 'SQL from Zero'
  return [
    { path: '/', title: name },
    { path: '/levels/', title: `Levels · ${name}` },
    ...LEVELS.flatMap((level) => [
      { path: `/levels/${level.id}/`, title: `Level ${level.id}: ${level.title.en} · ${name}` },
      ...level.lessons.map((lesson, i) => ({
        path: `/levels/${level.id}/lessons/${i + 1}/`,
        title: `${lesson.title.en} · Level ${level.id} lesson · ${name}`,
      })),
      ...level.tasks.map((task, i) => ({
        path: `/levels/${level.id}/tasks/${i + 1}/`,
        title: `${task.title.en} · Level ${level.id}, task ${i + 1} · ${name}`,
      })),
    ]),
    { path: '/bonus/', title: `${BONUS.title.en} · ${name}` },
    ...BONUS.tasks.map((task, i) => ({
      path: `/bonus/tasks/${i + 1}/`,
      title: `${task.title.en} · Bonus task ${i + 1} · ${name}`,
    })),
    { path: '/privacy/', title: `Privacy · ${name}` },
  ]
}

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export function siteFiles(siteUrl: string): Plugin {
  const site = siteUrl.replace(/\/$/, '')
  let base = '/'
  let outDir = 'dist'
  // Code a page type needs beyond the main bundle, so its HTML can start loading it at once.
  const preload: Record<'task' | 'lesson', string[]> = { task: [], lesson: [] }
  let pages: SitePage[] = []
  return {
    name: 'site-files',
    async buildStart() {
      // The course is TypeScript the app imports; Vite's runner loads it here the same way.
      const { module } = await runnerImport<{ LEVELS: Level[]; BONUS: Level }>(
        resolve(import.meta.dirname, 'src/course/levels.ts'),
        { configFile: false },
      )
      pages = sitePages(module.LEVELS, module.BONUS)
    },
    configResolved(config) {
      base = config.base
      outDir = config.build.outDir
    },
    transformIndexHtml() {
      const meta = (property: string, content: string) => ({
        tag: 'meta',
        attrs: property.startsWith('og:') ? { property, content } : { name: property, content },
        injectTo: 'head' as const,
      })
      return [
        {
          tag: 'link',
          attrs: { rel: 'apple-touch-icon', href: `${base}apple-touch-icon.png` },
          injectTo: 'head',
        },
        {
          tag: 'link',
          attrs: { rel: 'manifest', href: `${base}manifest.webmanifest` },
          injectTo: 'head',
        },
        meta('og:type', 'website'),
        meta('og:site_name', 'SQL from Zero'),
        meta('og:title', TITLE),
        meta('og:description', DESCRIPTION),
        meta('og:url', `${site}/`),
        meta('og:image', `${site}/og-image.png`),
        meta('og:image:width', '1200'),
        meta('og:image:height', '630'),
        meta('og:image:alt', 'SQL from Zero: a query on the shop’s products and its result'),
        meta('twitter:card', 'summary_large_image'),
      ]
    },
    generateBundle(_options, bundle) {
      for (const chunk of Object.values(bundle)) {
        if (chunk.type !== 'chunk' || !chunk.facadeModuleId) continue
        const kind = chunk.facadeModuleId.endsWith('/features/task/TaskPage.tsx')
          ? 'task'
          : chunk.facadeModuleId.endsWith('/features/lesson/LessonPage.tsx')
            ? 'lesson'
            : null
        if (!kind) continue
        const deps = chunk.imports.filter((file) => {
          const dep = bundle[file]
          return dep?.type === 'chunk' && !dep.isEntry
        })
        preload[kind] = [chunk.fileName, ...deps]
      }

      const manifest = {
        name: 'SQL from Zero',
        short_name: 'SQL from Zero',
        description: DESCRIPTION,
        start_url: base,
        scope: base,
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#1e5a3c',
        icons: [
          { src: `${base}icon-192.png`, sizes: '192x192', type: 'image/png' },
          { src: `${base}icon-512.png`, sizes: '512x512', type: 'image/png' },
          {
            src: `${base}icon-maskable-512.png`,
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      }
      this.emitFile({
        type: 'asset',
        fileName: 'manifest.webmanifest',
        source: JSON.stringify(manifest, null, 2),
      })

      // Crawlers only read robots.txt at the root of a domain, so this one starts to count once
      // the site has its own domain. The dashboard is private either way.
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nDisallow: ${base}stats\n\nSitemap: ${site}/sitemap.xml\n`,
      })

      const urls = pages.map((page) => `  <url><loc>${site}${page.path}</loc></url>`).join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
    },
    /**
     * GitHub Pages answers unknown paths with 404.html, so the app still opens on any deep
     * link, but with a 404 status that search engines and some link previews give up on.
     * A copy of index.html in a folder per page gives every real page a 200 and its own title.
     */
    closeBundle() {
      const index = resolve(outDir, 'index.html')
      copyFileSync(index, resolve(outDir, '404.html'))
      const html = readFileSync(index, 'utf8')
      for (const page of pages) {
        if (page.path === '/') continue
        const title = escapeHtml(page.title)
        const kind = page.path.includes('/tasks/')
          ? 'task'
          : page.path.includes('/lessons/')
            ? 'lesson'
            : null
        const links = (kind ? preload[kind] : [])
          .map((file) => `<link rel="modulepreload" crossorigin href="${base}${file}">`)
          .join('')
        const folder = resolve(outDir, `.${page.path}`)
        mkdirSync(folder, { recursive: true })
        writeFileSync(
          resolve(folder, 'index.html'),
          html
            .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
            .replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`)
            .replace(/(<meta property="og:url" content=")[^"]*/, `$1${site}${page.path}`)
            .replace('</head>', `${links}</head>`),
        )
      }
    },
  }
}
