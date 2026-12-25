import { mkdtempSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { siteFiles, sitePages } from './site-files'
import { BONUS, LEVELS } from './src/course/levels'
import { allTaskIds, bonusIds } from './src/test/course'

describe('site files', () => {
  it('lists every level, lesson and task once, as folders', () => {
    const pages = sitePages(LEVELS, BONUS)
    const paths = pages.map((p) => p.path)
    expect(new Set(paths).size).toBe(paths.length)
    expect(paths.every((p) => p.endsWith('/'))).toBe(true)
    expect(paths.filter((p) => p.includes('/tasks/'))).toHaveLength(
      allTaskIds().length + bonusIds().length,
    )
    expect(paths).toContain('/bonus/')
    expect(pages.find((p) => p.path === '/bonus/tasks/1/')?.title).toBe(
      'Half-price weekend · Bonus task 1 · SQL from Zero',
    )
    expect(paths).toContain('/levels/3/lessons/4/')
    expect(pages.find((p) => p.path === '/levels/1/tasks/1/')?.title).toBe(
      'Names and prices · Level 1, task 1 · SQL from Zero',
    )
    expect(paths).not.toContain('/stats/')
  })

  it('writes a page per route with its own title and address, plus the 404 fallback', async () => {
    const out = mkdtempSync(join(tmpdir(), 'sfz-'))
    writeFileSync(
      join(out, 'index.html'),
      '<html><head><title>SQL from Zero</title><meta property="og:title" content="x"><meta property="og:url" content="y"></head></html>',
    )
    const plugin = siteFiles('https://example.org/sfz/')
    const hook = <T>(h: T) =>
      (typeof h === 'function' ? h : (h as { handler: T }).handler) as never as (
        ...args: unknown[]
      ) => void
    hook(plugin.configResolved)({ base: '/sfz/', build: { outDir: out } })
    await hook(plugin.buildStart)()
    hook(plugin.closeBundle)()

    expect(existsSync(join(out, '404.html'))).toBe(true)
    const task = readFileSync(join(out, 'levels/1/tasks/1/index.html'), 'utf8')
    expect(task).toContain('<title>Names and prices · Level 1, task 1 · SQL from Zero</title>')
    expect(task).toContain('og:title" content="Names and prices · Level 1, task 1 · SQL from Zero"')
    expect(task).toContain('og:url" content="https://example.org/sfz/levels/1/tasks/1/"')
  })
})
