import { screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ANALYTICS } from '../config'
import { LEVELS } from '../course/levels'
import { markLessonRead, markSolved, PROGRESS_KEY, type Progress } from '../progress/progress'
import { allTaskIds, taskAt, taskIds } from '../test/course'
import { renderAt } from '../test/render'
import { gaLoaded } from './ga'
import { progressEvents } from './milestones'
import { FINAL_LEVEL, type EventBatch } from './schema'
import { getSettings, setConsent, setOwnerKey, setStatsOff } from './settings'
import { flush, onLiveSite, pendingEvents, startAnalytics, track, visitSource } from './track'

const empty: Progress = { solved: {}, drafts: {}, lessons: {} }
const solvedEntry = (firstTry = true) => ({ at: '2026-12-20T10:00:00.000Z', firstTry })
const withSolved = (ids: string[], lessons: string[] = []): Progress => ({
  solved: Object.fromEntries(ids.map((id) => [id, solvedEntry()])),
  drafts: {},
  lessons: Object.fromEntries(lessons.map((id) => [id, { at: '2026-12-20T10:00:00.000Z' }])),
})

describe('milestones from progress', () => {
  it('a first solved task is a solve, a new learner and a first solve', () => {
    const id = taskAt('l1-names-prices').task.id
    expect(progressEvents(empty, withSolved([id]))).toEqual([
      { name: 'task_solved', task: id, level: 1, kind: 'write', detail: 'first-try' },
      { name: 'learner_start' },
      { name: 'first_solve' },
    ])
  })

  it('a first lesson starts a learner without a first solve', () => {
    const lesson = LEVELS[1]!.lessons[0]!.id
    expect(progressEvents(empty, withSolved([], [lesson]))).toEqual([
      { name: 'lesson_complete', lesson, level: 1 },
      { name: 'learner_start' },
    ])
  })

  it('finishing a level and the course each happen once', () => {
    const level0 = taskIds(0)
    const last = level0.at(-1)!
    const events = progressEvents(withSolved(level0.slice(0, -1)), withSolved(level0))
    expect(events.map((e) => e.name)).toEqual(['task_solved', 'level_complete'])
    expect(events[1]).toEqual({ name: 'level_complete', level: 0 })
    expect(events[0]?.task).toBe(last)

    const all = allTaskIds()
    const finish = progressEvents(withSolved(all.slice(0, -1)), withSolved(all))
    expect(finish.map((e) => e.name)).toEqual(['task_solved', 'level_complete', 'course_complete'])
    expect(progressEvents(withSolved(all), withSolved(all))).toEqual([])
  })

  it('finishing the final level counts as the course, whatever is left in earlier levels', () => {
    expect(FINAL_LEVEL).toBe(LEVELS.at(-1)?.id)
    const final = taskIds(FINAL_LEVEL)
    const finish = progressEvents(withSolved(final.slice(0, -1)), withSolved(final))
    expect(finish.slice(1)).toEqual([
      { name: 'level_complete', level: FINAL_LEVEL },
      { name: 'course_complete' },
    ])
    // Going back to finish an earlier level later doesn't count the course a second time.
    const later = progressEvents(
      withSolved([...final, ...taskIds(0).slice(0, -1)]),
      withSolved([...final, ...taskIds(0)]),
    )
    expect(later.map((e) => e.name)).toEqual(['task_solved', 'level_complete'])
  })

  it('a solve after a failed check carries no first-try mark', () => {
    const id = taskAt('l1-names-prices').task.id
    const after: Progress = { ...empty, solved: { [id]: solvedEntry(false) } }
    expect(progressEvents(empty, after)[0]).not.toHaveProperty('detail')
  })
})

describe('tracking', () => {
  const fetchMock = vi.fn<(...args: unknown[]) => Promise<Response>>((..._args: unknown[]) =>
    Promise.resolve(new Response(null, { status: 204 })),
  )
  const sent = () =>
    fetchMock.mock.calls.map(
      ([, init]) => JSON.parse(String((init as RequestInit).body)) as EventBatch,
    )

  beforeEach(() => {
    ANALYTICS.hosts.push('localhost')
    vi.stubGlobal('fetch', fetchMock)
    fetchMock.mockClear()
    document.head.querySelectorAll('script[src*="googletagmanager"]').forEach((s) => s.remove())
  })
  afterEach(() => {
    ANALYTICS.hosts.splice(ANALYTICS.hosts.indexOf('localhost'), 1)
    vi.unstubAllGlobals()
  })

  it('sends nothing off the real site', () => {
    ANALYTICS.hosts.splice(ANALYTICS.hosts.indexOf('localhost'), 1)
    expect(onLiveSite()).toBe(false)
    track({ name: 'task_open', task: 'l1-names-prices' })
    flush()
    expect(fetchMock).not.toHaveBeenCalled()
    ANALYTICS.hosts.push('localhost')
  })

  it('batches events with a session number, language and device, and no personal data', () => {
    track({ name: 'task_open', task: 'l1-names-prices', level: 1, kind: 'write' })
    track({ name: 'hint_open', task: 'l1-names-prices', n: 1 })
    expect(pendingEvents()).toHaveLength(2)
    flush()
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(url).toBe(`${ANALYTICS.endpoint}/v1/progress`)
    expect(init.headers).toEqual({ 'Content-Type': 'text/plain' })
    const [batch] = sent()
    expect(batch).toMatchObject({ lang: 'en', device: 'desktop' })
    expect(batch?.sid).toMatch(/^[a-z0-9]{12}$/)
    expect(batch?.events).toEqual([
      { name: 'task_open', task: 'l1-names-prices', level: 1, kind: 'write' },
      { name: 'hint_open', task: 'l1-names-prices', n: 1 },
    ])
    expect(Object.keys(batch ?? {}).sort()).toEqual(['device', 'events', 'lang', 'sid'])
  })

  it('sends on its own after a short wait, and at once when 20 are waiting', () => {
    vi.useFakeTimers()
    try {
      track({ name: 'task_open' })
      expect(fetchMock).not.toHaveBeenCalled()
      vi.advanceTimersByTime(5_000)
      expect(fetchMock).toHaveBeenCalledTimes(1)
      for (let i = 0; i < 20; i++) track({ name: 'task_open' })
      expect(fetchMock).toHaveBeenCalledTimes(2)
    } finally {
      vi.useRealTimers()
    }
  })

  it('uses a beacon when the page is closing', () => {
    const beacon = vi.fn<() => boolean>(() => true)
    vi.stubGlobal('navigator', { ...navigator, sendBeacon: beacon })
    track({ name: 'task_open' })
    flush(true)
    expect(beacon).toHaveBeenCalledTimes(1)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('stops course statistics when switched off, and in the owner’s browser', () => {
    setStatsOff(true)
    track({ name: 'task_open' })
    expect(pendingEvents()).toHaveLength(0)
    setStatsOff(false)
    setOwnerKey('secret')
    expect(onLiveSite()).toBe(false)
    track({ name: 'task_open' })
    expect(pendingEvents()).toHaveLength(0)
  })

  it('loads Google Analytics only after consent, and stops it when withdrawn', () => {
    startAnalytics()
    expect(gaLoaded()).toBe(false)
    expect(document.querySelector('script[src*="googletagmanager"]')).toBeNull()
    expect(pendingEvents()[0]).toMatchObject({ name: 'session_start', detail: 'direct' })

    setConsent('granted')
    expect(gaLoaded()).toBe(true)
    const script = document.querySelector<HTMLScriptElement>('script[src*="googletagmanager"]')
    expect(script?.src).toContain('id=G-VPLBN694EN')
    const config = window.dataLayer?.find((entry) => (entry as IArguments)[0] === 'config') as
      IArguments | undefined
    expect(config?.[2]).toEqual({
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    })

    setConsent('denied')
    expect((window as unknown as Record<string, unknown>)['ga-disable-G-VPLBN694EN']).toBe(true)
  })

  it('turns progress changes into events once started', () => {
    startAnalytics()
    const id = taskAt('l1-names-prices').task.id
    markSolved(id, true)
    markSolved(id, true) // already solved: nothing new
    markLessonRead(LEVELS[1]!.lessons[0]!.id)
    expect(pendingEvents().map((e) => e.name)).toEqual([
      'session_start',
      'task_solved',
      'learner_start',
      'first_solve',
      'lesson_complete',
    ])
  })

  it('names where a visit came from', () => {
    expect(visitSource('', '')).toBe('direct')
    expect(visitSource('https://www.linkedin.com/feed/', '')).toBe('linkedin.com')
    expect(visitSource('http://localhost:3000/levels', '')).toBe('direct')
    expect(visitSource('https://t.co/x', '?utm_source=Newsletter_Dec')).toBe('utm:newsletter_dec')
    expect(visitSource('not a url', '')).toBe('direct')
  })
})

describe('consent banner and privacy page', () => {
  beforeEach(() => {
    ANALYTICS.hosts.push('localhost')
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve(new Response(null, { status: 204 }))),
    )
  })
  afterEach(() => {
    ANALYTICS.hosts.splice(ANALYTICS.hosts.indexOf('localhost'), 1)
    vi.unstubAllGlobals()
  })

  it('asks once on the real site and remembers the answer', async () => {
    const { user } = renderAt('/')
    const banner = await screen.findByRole('region', { name: 'Cookie choice' })
    expect(banner).toHaveTextContent('Google Analytics')
    expect(screen.getByRole('link', { name: 'privacy page' })).toHaveAttribute('href', '/privacy')
    await user.click(screen.getByRole('button', { name: 'No thanks' }))
    expect(screen.queryByRole('region', { name: 'Cookie choice' })).not.toBeInTheDocument()
    expect(getSettings().consent).toBe('denied')
  })

  it('shows also over a full-screen lesson', async () => {
    renderAt(taskAt('l1-names-prices').path.replace(/tasks\/\d+/, 'lessons/1'))
    expect(await screen.findByRole('region', { name: 'Cookie choice' })).toBeInTheDocument()
  })

  it('does not ask anywhere else', async () => {
    ANALYTICS.hosts.splice(ANALYTICS.hosts.indexOf('localhost'), 1)
    renderAt('/')
    await screen.findByRole('heading', { level: 1 })
    expect(screen.queryByRole('region', { name: 'Cookie choice' })).not.toBeInTheDocument()
    ANALYTICS.hosts.push('localhost')
  })

  it('lets visitors change both choices on the privacy page', async () => {
    const { user } = renderAt('/privacy')
    expect(await screen.findByRole('heading', { level: 1, name: 'Privacy' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'nazarmamonov@gmail.com' })).toHaveAttribute(
      'href',
      'mailto:nazarmamonov@gmail.com',
    )
    expect(
      screen.getByText("You haven't chosen yet, so Google Analytics is off."),
    ).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Allow Google Analytics' }))
    expect(screen.getByText('Google Analytics is allowed in this browser.')).toBeInTheDocument()
    expect(getSettings().consent).toBe('granted')

    await user.click(screen.getByRole('button', { name: 'Switch off' }))
    expect(screen.getByText('Course statistics are off in this browser.')).toBeInTheDocument()
    expect(getSettings().statsOff).toBe(true)
  })

  it('is linked from the footer in both languages', async () => {
    const { user } = renderAt('/')
    await user.click(await screen.findByRole('link', { name: 'Privacy' }))
    await waitFor(() =>
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Privacy'),
    )
    await user.click(screen.getByRole('button', { name: 'УКР' }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Конфіденційність')
    expect(screen.getByRole('link', { name: 'Конфіденційність' })).toBeInTheDocument()
  })
})

describe('checking answers in a task', () => {
  beforeEach(() => ANALYTICS.hosts.push('localhost'))
  afterEach(() => ANALYTICS.hosts.splice(ANALYTICS.hosts.indexOf('localhost'), 1))

  it('records the open, each check with its result, and the solve', async () => {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(empty))
    setConsent('denied')
    startAnalytics()
    const { user } = renderAt(taskAt('l1-names-prices').path)
    const editor = await screen.findByRole('textbox', { name: 'SQL editor' })
    await waitFor(() => expect(screen.getByRole('button', { name: 'Check answer' })).toBeEnabled())

    const checks = () => pendingEvents().filter((e) => e.name === 'task_check')
    const answer = async (sql: string, expected: number) => {
      await user.clear(editor)
      await user.click(editor)
      await user.paste(sql)
      await user.click(screen.getByRole('button', { name: 'Check answer' }))
      await waitFor(() => expect(checks()).toHaveLength(expected))
      await waitFor(() =>
        expect(screen.getByRole('button', { name: 'Check answer' })).toBeEnabled(),
      )
    }
    await answer('SELECT name FROM products', 1)
    await answer('SELECT nme FROM products', 2)
    await answer('SELECT name, price FROM products', 3)

    const events = pendingEvents().filter((e) => e.name !== 'session_start')
    expect(events.map((e) => [e.name, e.detail])).toEqual([
      ['task_open', undefined],
      ['task_check', 'wrong:column-count'],
      ['task_check', 'error:unknown-column'],
      ['task_check', 'pass'],
      ['task_solved', undefined],
      ['learner_start', undefined],
      ['first_solve', undefined],
    ])
    expect(events[0]).toMatchObject({ task: 'l1-names-prices', level: 1, kind: 'write' })
  })
})
