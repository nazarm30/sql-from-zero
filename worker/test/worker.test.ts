import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { beforeEach, describe, expect, it } from 'vitest'
import type { Summary } from '../../src/analytics/schema'
import worker, { keyMatches, type Env } from '../src/index'
import { localD1 } from './localD1'

const SITE = 'https://nazarm30.github.io'
const KEY = 'olive fern pebble lantern window'

let db: ReturnType<typeof localD1>
let env: Env

beforeEach(() => {
  db = localD1()
  env = {
    DB: db as unknown as D1Database,
    ALLOWED_ORIGINS: `${SITE}, http://localhost:4173`,
    STATS_KEY: KEY,
  }
})

function request(path: string, init: RequestInit & { country?: string } = {}) {
  const req = new Request(`https://sfz-api.example.workers.dev${path}`, init)
  Object.defineProperty(req, 'cf', { value: { country: init.country ?? 'GB' } })
  return req
}

const send = (
  events: unknown[],
  init: { origin?: string | null; country?: string; sid?: string } = {},
) =>
  worker.fetch(
    request('/v1/progress', {
      method: 'POST',
      headers:
        init.origin === null ? {} : { Origin: init.origin ?? SITE, 'Content-Type': 'text/plain' },
      body: JSON.stringify({
        sid: init.sid ?? 'abcdefgh1234',
        lang: 'en',
        device: 'mobile',
        events,
      }),
      country: init.country,
    }),
    env,
  )

const summary = (key: string | null = KEY, origin: string | null = SITE) =>
  worker.fetch(
    request('/v1/summary', {
      headers: {
        ...(origin ? { Origin: origin } : {}),
        ...(key ? { Authorization: `Bearer ${key}` } : {}),
      },
    }),
    env,
  )

const rows = () => db.sqlite.prepare('SELECT * FROM events ORDER BY id').all()

describe('event intake', () => {
  it('stores events from the site with the country and no IP address', async () => {
    const response = await send(
      [{ name: 'task_open', level: 1, task: 'l1-select-all', kind: 'write' }],
      {
        country: 'UA',
      },
    )
    expect(response.status).toBe(204)
    expect(response.headers.get('Access-Control-Allow-Origin')).toBe(SITE)
    const [row] = rows()
    expect(row).toMatchObject({
      name: 'task_open',
      country: 'UA',
      lang: 'en',
      device: 'mobile',
      level: 1,
      task: 'l1-select-all',
      kind: 'write',
      sid: 'abcdefgh1234',
    })
    expect(String(row?.day)).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    expect(Object.keys(row ?? {})).not.toContain('ip')
  })

  it('is set up to accept the site’s own domain and its old GitHub Pages address', async () => {
    const config = readFileSync(join(import.meta.dirname, '../wrangler.jsonc'), 'utf8')
    env.ALLOWED_ORIGINS = /"ALLOWED_ORIGINS": "([^"]*)"/.exec(config)?.[1] ?? ''
    for (const origin of ['https://sqlfromzero.com', 'https://nazarm30.github.io']) {
      const response = await send([{ name: 'task_open' }], { origin })
      expect(response.status).toBe(204)
      expect(response.headers.get('Access-Control-Allow-Origin')).toBe(origin)
    }
    expect((await send([{ name: 'task_open' }], { origin: 'http://sqlfromzero.com' })).status).toBe(
      403,
    )
    expect(rows()).toHaveLength(2)
  })

  it('refuses requests that do not come from the site', async () => {
    expect((await send([{ name: 'task_open' }], { origin: 'https://evil.example' })).status).toBe(
      403,
    )
    expect((await send([{ name: 'task_open' }], { origin: null })).status).toBe(403)
    expect(rows()).toHaveLength(0)
  })

  it('answers 400 to a broken body and stores nothing', async () => {
    const response = await worker.fetch(
      request('/v1/progress', { method: 'POST', headers: { Origin: SITE }, body: '{oops' }),
      env,
    )
    expect(response.status).toBe(400)
    expect(rows()).toHaveLength(0)
  })

  it('answers the browser preflight only for the site', async () => {
    const ok = await worker.fetch(
      request('/v1/summary', { method: 'OPTIONS', headers: { Origin: SITE } }),
      env,
    )
    expect(ok.status).toBe(204)
    expect(ok.headers.get('Access-Control-Allow-Headers')).toContain('Authorization')
    const other = await worker.fetch(
      request('/v1/summary', { method: 'OPTIONS', headers: { Origin: 'https://evil.example' } }),
      env,
    )
    expect(other.status).toBe(403)
  })
})

describe('summary', () => {
  it('needs the key', async () => {
    expect((await summary(null)).status).toBe(401)
    expect((await summary('wrong key')).status).toBe(401)
    expect((await summary(KEY, 'https://evil.example')).status).toBe(403)
    env.STATS_KEY = undefined
    expect((await summary()).status).toBe(503)
  })

  it('works out the numbers the dashboard shows', async () => {
    // Two learners in two countries: one solves a task after a failed check, one finishes a level.
    await send(
      [
        { name: 'session_start', detail: 'linkedin.com' },
        { name: 'lesson_open', level: 1, lesson: 'l1-lesson-1' },
        { name: 'lesson_complete', level: 1, lesson: 'l1-lesson-1' },
        { name: 'learner_start' },
        { name: 'task_open', level: 1, task: 'l1-a', kind: 'write' },
        { name: 'task_check', level: 1, task: 'l1-a', kind: 'write', detail: 'wrong:columns' },
        { name: 'hint_open', level: 1, task: 'l1-a', kind: 'write', n: 1 },
        { name: 'task_check', level: 1, task: 'l1-a', kind: 'write', detail: 'pass' },
        { name: 'task_solved', level: 1, task: 'l1-a', kind: 'write' },
        { name: 'first_solve' },
      ],
      { country: 'UA', sid: 'session0001' },
    )
    await send(
      [
        { name: 'session_start' },
        { name: 'learner_start' },
        { name: 'task_check', level: 0, task: 'l0-a', kind: 'write', detail: 'pass' },
        { name: 'task_solved', level: 0, task: 'l0-a', kind: 'write', detail: 'first-try' },
        { name: 'first_solve' },
        { name: 'level_complete', level: 0 },
        { name: 'task_skip', level: 1, task: 'l1-a', kind: 'write' },
      ],
      { country: 'GB', sid: 'session0002' },
    )
    await send([{ name: 'session_start', detail: 'google.com' }], {
      country: 'GB',
      sid: 'session0003',
    })

    const response = await summary()
    expect(response.status).toBe(200)
    const data = (await response.json()) as Summary

    expect(data.totals).toEqual({
      sessions: 3,
      learningSessions: 2,
      learners: 2,
      firstSolves: 2,
      courseCompletions: 0,
      tasksSolved: 2,
      checks: 3,
      passes: 2,
      lessonsCompleted: 1,
      hints: 1,
      solutions: 0,
      skips: 1,
      countries: 2,
    })
    expect(data.daily).toHaveLength(1)
    expect(data.daily[0]).toMatchObject({ sessions: 3, learners: 2, tasksSolved: 2, checks: 3 })
    expect(data.levels).toEqual([{ level: 0, completions: 1 }])
    expect(data.countries).toEqual([
      { country: 'GB', sessions: 2, learners: 1 },
      { country: 'UA', sessions: 1, learners: 1 },
    ])
    expect(data.referrers).toEqual(
      expect.arrayContaining([
        { source: 'linkedin.com', sessions: 1 },
        { source: 'google.com', sessions: 1 },
        { source: 'direct', sessions: 1 },
      ]),
    )
    expect(data.devices).toEqual([{ device: 'mobile', sessions: 3 }])
    expect(data.tasks.find((t) => t.task === 'l1-a')).toEqual({
      task: 'l1-a',
      level: 1,
      kind: 'write',
      opens: 1,
      checks: 2,
      passes: 1,
      solves: 1,
      firstTry: 0,
      skips: 1,
      hints: 1,
      solutions: 0,
    })
    expect(data.lessons).toEqual([{ lesson: 'l1-lesson-1', level: 1, opens: 1, completions: 1 }])
    expect(data.failures).toEqual([{ reason: 'wrong:columns', count: 1 }])
    expect(data.firstDay).toBe(data.daily[0]?.day)
  })

  it('counts everyone who finished the final level as finishing the course, once each', async () => {
    // Finished it before course_complete was sent with the final level…
    await send([{ name: 'level_complete', level: 8 }], { sid: 'session0001' })
    // …and after.
    await send([{ name: 'level_complete', level: 8 }, { name: 'course_complete' }], {
      sid: 'session0002',
    })
    await send([{ name: 'level_complete', level: 7 }], { sid: 'session0003' })
    const data = (await (await summary()).json()) as Summary
    expect(data.totals.courseCompletions).toBe(2)
  })

  it('is empty but valid before anyone has visited', async () => {
    const data = (await (await summary()).json()) as Summary
    expect(data.totals.sessions).toBe(0)
    expect(data.firstDay).toBeNull()
    expect(data.tasks).toEqual([])
  })
})

describe('the rest', () => {
  it('has a health check and nothing else', async () => {
    const health = await worker.fetch(request('/v1/health'), env)
    expect(await health.json()).toEqual({ ok: true })
    expect((await worker.fetch(request('/'), env)).status).toBe(404)
  })

  it('compares keys exactly', async () => {
    expect(await keyMatches(KEY, KEY)).toBe(true)
    expect(await keyMatches(`${KEY} `, KEY)).toBe(false)
    expect(await keyMatches('', KEY)).toBe(false)
  })
})
