import { fireEvent, screen, waitFor, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { BONUS_PLACE, type Summary } from '../../analytics/schema'
import { getSettings } from '../../analytics/settings'
import { ANALYTICS } from '../../config'
import { allTaskIds, bonusIds } from '../../test/course'
import { renderAt } from '../../test/render'
import {
  bonusNumbers,
  failureRows,
  fillDays,
  funnelRows,
  niceScale,
  sortTasks,
  taskPlace,
  taskRows,
  toCsv,
  type TaskRow,
} from './statsData'

function summary(overrides: Partial<Summary> = {}): Summary {
  return {
    generatedAt: '2026-12-20T18:00:00.000Z',
    firstDay: '2026-12-18',
    totals: {
      sessions: 40,
      learningSessions: 25,
      learners: 12,
      firstSolves: 10,
      courseCompletions: 1,
      tasksSolved: 230,
      checks: 400,
      passes: 300,
      lessonsCompleted: 35,
      hints: 50,
      solutions: 9,
      skips: 14,
      countries: 3,
    },
    daily: [
      { day: '2026-12-18', sessions: 10, learners: 4, tasksSolved: 50, checks: 90 },
      { day: '2026-12-20', sessions: 30, learners: 8, tasksSolved: 180, checks: 310 },
    ],
    levels: [{ level: 0, completions: 9 }],
    countries: [
      { country: 'UA', sessions: 20, learners: 7 },
      { country: 'GB', sessions: 15, learners: 4 },
      { country: 'XX', sessions: 5, learners: 1 },
    ],
    languages: [{ lang: 'uk', sessions: 22 }],
    devices: [{ device: 'mobile', sessions: 18 }],
    referrers: [{ source: 'utm:linkedin', sessions: 12 }],
    tasks: [
      {
        task: 'l1-names-prices',
        level: 1,
        kind: 'write',
        opens: 12,
        checks: 20,
        passes: 10,
        solves: 10,
        firstTry: 6,
        skips: 1,
        hints: 3,
        solutions: 0,
      },
    ],
    lessons: [],
    failures: [
      { reason: 'wrong:option-1', count: 3 },
      { reason: 'wrong:option-3', count: 2 },
      { reason: 'error:unknown-column', count: 4 },
    ],
    ...overrides,
  }
}

describe('stats page', () => {
  const fetchMock = vi.fn<typeof fetch>()

  beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock)
    fetchMock.mockReset()
  })
  afterEach(() => vi.unstubAllGlobals())

  it('asks for the key, then shows the numbers', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify(summary()), { status: 200 }))
    const { user } = renderAt('/stats')
    await user.type(await screen.findByLabelText('Dashboard key'), 'olive fern pebble')
    await user.click(screen.getByRole('button', { name: 'Unlock' }))

    expect(await screen.findByText('Since 2026-12-18', { exact: false })).toBeInTheDocument()
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(url).toBe(`${ANALYTICS.endpoint}/v1/summary`)
    expect(init.headers).toEqual({ Authorization: 'Bearer olive fern pebble' })
    expect(getSettings().ownerKey).toBe('olive fern pebble')

    const totals = screen.getByRole('region', { name: 'Totals' })
    expect(within(totals).getByText('Learners').parentElement).toHaveTextContent('12')
    expect(within(totals).getByText('75% correct')).toBeInTheDocument()
    expect(screen.getByText('Ukraine')).toBeInTheDocument()
    expect(screen.getByText('Unknown')).toBeInTheDocument()
    expect(screen.getByText('utm:linkedin')).toBeInTheDocument()
    expect(
      screen.getByRole('rowheader', { name: /Names and prices/ }).closest('tr'),
    ).toHaveTextContent(/12\s*20\s*50%\s*10\s*60%/)
    expect(screen.getByText('Predict: wrong option')).toBeInTheDocument()
    expect(screen.getAllByRole('row').length).toBeGreaterThan(allTaskIds().length)
  })

  it('forgets a wrong key and says so', async () => {
    fetchMock.mockResolvedValue(new Response('{"error":"Wrong key."}', { status: 401 }))
    const { user } = renderAt('/stats')
    await user.type(await screen.findByLabelText('Dashboard key'), 'nope')
    await user.click(screen.getByRole('button', { name: 'Unlock' }))
    expect(await screen.findByRole('alert')).toHaveTextContent("That key didn't work")
    await waitFor(() => expect(getSettings().ownerKey).toBeNull())
  })

  it('says when the service cannot be reached', async () => {
    fetchMock.mockRejectedValue(new Error('Failed to fetch'))
    localStorage.setItem('sfz.statsKey', 'olive')
    renderAt('/stats')
    expect(await screen.findByRole('alert')).toHaveTextContent('Failed to fetch')
  })

  it('switches the daily chart between measures and offers a table', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify(summary()), { status: 200 }))
    localStorage.setItem('sfz.statsKey', 'olive')
    const { user } = renderAt('/stats')
    expect(await screen.findByRole('heading', { name: 'Visits per day' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Tasks solved' }))
    expect(screen.getByRole('heading', { name: 'Tasks solved per day' })).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: 'Tasks solved per day: 230 in total' }),
    ).toBeInTheDocument()
    // Keyboard users step through the days with a range input.
    const days = screen.getByRole('slider', { name: 'Tasks solved per day' })
    days.focus()
    expect(days).toHaveAttribute('aria-valuetext', '20 Dec: 180')
    fireEvent.change(days, { target: { value: '1' } })
    expect(days).toHaveAttribute('aria-valuetext', '19 Dec: 0')
    expect(screen.getByRole('status')).toHaveTextContent('019 Dec')

    await user.click(screen.getByText('Show as table'))
    expect(screen.getByRole('cell', { name: '2026-12-19' }).closest('tr')).toHaveTextContent(
      '2026-12-190000',
    )
  })
})

describe('dashboard data', () => {
  it('fills days without visits with zeros', () => {
    const days = fillDays(summary().daily, new Date('2026-12-21T09:00:00Z'))
    expect(days.map((d) => [d.day, d.sessions])).toEqual([
      ['2026-12-18', 10],
      ['2026-12-19', 0],
      ['2026-12-20', 30],
      ['2026-12-21', 0],
    ])
    expect(fillDays([], new Date('2026-12-21T09:00:00Z'))).toHaveLength(14)
  })

  it('lists every task in course order and ranks the hardest', () => {
    const rows = taskRows(summary())
    expect(rows).toHaveLength(allTaskIds().length + bonusIds().length)
    expect(taskPlace(rows[0]!)).toBe('L0 · 1')
    expect(taskPlace(rows.at(-1)!)).toBe('Bonus · 30')
    expect(rows.find((r) => r.id === 'l1-names-prices')?.passRate).toBe(0.5)
    const row = (id: string, checks: number, passes: number): TaskRow => ({
      ...rows[0]!,
      id,
      checks,
      passes,
      passRate: checks ? passes / checks : null,
    })
    const hardest = sortTasks(
      [row('a', 10, 9), row('b', 2, 0), row('c', 10, 3), row('d', 0, 0)],
      'hardest',
    )
    expect(hardest.map((r) => r.id)).toEqual(['c', 'a', 'b', 'd'])
  })

  it('builds the funnel from learners to the whole course', () => {
    const funnel = funnelRows(summary())
    expect(funnel[0]).toEqual({ label: 'Started', value: 12 })
    expect(funnel[2]).toEqual({ label: 'Finished Level 0', value: 9 })
    expect(funnel.at(-2)?.label).toBe('Finished Level 7')
    expect(funnel.at(-1)).toEqual({ label: 'Finished the course', value: 1 })
  })

  it('shows how much the bonus is used, apart from finishing the course', () => {
    const base = summary()
    const id = bonusIds()[0]!
    const withBonus = summary({
      tasks: [...base.tasks, { ...base.tasks[0]!, task: id, level: BONUS_PLACE, solves: 4 }],
      levels: [...base.levels, { level: BONUS_PLACE, completions: 2 }],
    })
    expect(bonusNumbers(withBonus)).toEqual({ solves: 4, finished: 2 })
    expect(funnelRows(withBonus)).toEqual(funnelRows(base))
  })

  it('puts Predict picks together and names SQL errors', () => {
    expect(failureRows(summary())).toEqual([
      { label: 'Predict: wrong option', value: 5 },
      { label: 'SQL error: unknown column', value: 4 },
    ])
  })

  it('writes CSV with quotes only where needed', () => {
    expect(
      toCsv(
        ['a', 'b'],
        [
          ['x, y', 1],
          ['say "hi"', null],
        ],
      ),
    ).toBe('a,b\n"x, y",1\n"say ""hi""",\n')
  })

  it('picks clean axis steps', () => {
    expect(niceScale(0)).toEqual({ top: 4, step: 1 })
    expect(niceScale(3)).toEqual({ top: 3, step: 1 })
    expect(niceScale(7)).toEqual({ top: 8, step: 2 })
    expect(niceScale(950)).toEqual({ top: 1000, step: 250 })
  })
})
