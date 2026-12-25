import { API_PATHS, BONUS_PLACE, FINAL_LEVEL, type Summary } from '../../analytics/schema'
import { ANALYTICS } from '../../config'
import { ALL_PARTS, BONUS, LEVELS } from '../../course/levels'
import { kindOf } from '../../course/types'

/** Turns the service's summary into rows the dashboard shows, in course order. */

export const DAILY_METRICS = [
  { key: 'sessions', label: 'Visits' },
  { key: 'learners', label: 'New learners' },
  { key: 'tasksSolved', label: 'Tasks solved' },
  { key: 'checks', label: 'Answers checked' },
] as const

export type DailyMetric = (typeof DAILY_METRICS)[number]['key']
export type DailyRow = Summary['daily'][number]

/** Every day from the first with data (or `days` back) to today, with zeros where nothing happened. */
export function fillDays(daily: Summary['daily'], today: Date, days = 90): DailyRow[] {
  const byDay = new Map(daily.map((row) => [row.day, row]))
  const first = daily[0]?.day
  const end = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate())
  const earliest = end - (days - 1) * 86_400_000
  const start = first ? Math.max(Date.parse(`${first}T00:00:00Z`), earliest) : end - 13 * 86_400_000
  const rows: DailyRow[] = []
  for (let t = start; t <= end; t += 86_400_000) {
    const day = new Date(t).toISOString().slice(0, 10)
    rows.push(byDay.get(day) ?? { day, sessions: 0, learners: 0, tasksSolved: 0, checks: 0 })
  }
  return rows
}

export interface TaskRow {
  id: string
  level: number
  number: number
  title: string
  kind: string
  opens: number
  checks: number
  passes: number
  solves: number
  firstTry: number
  skips: number
  hints: number
  solutions: number
  /** Share of checks that passed, or null with no checks yet. */
  passRate: number | null
}

/** Every task, the course's and then the bonus ones, with its numbers (zeros if nobody tried it). */
export function taskRows(summary: Summary): TaskRow[] {
  const stats = new Map(summary.tasks.map((t) => [t.task, t]))
  return ALL_PARTS.flatMap((level) =>
    level.tasks.map((task, i) => {
      const s = stats.get(task.id)
      const checks = s?.checks ?? 0
      const passes = s?.passes ?? 0
      return {
        id: task.id,
        level: level.id,
        number: i + 1,
        title: task.title.en,
        kind: kindOf(task),
        opens: s?.opens ?? 0,
        checks,
        passes,
        solves: s?.solves ?? 0,
        firstTry: s?.firstTry ?? 0,
        skips: s?.skips ?? 0,
        hints: s?.hints ?? 0,
        solutions: s?.solutions ?? 0,
        passRate: checks > 0 ? passes / checks : null,
      }
    }),
  )
}

/** "L3 · 4" for a level's task, "Bonus · 4" for a bonus one. */
export const taskPlace = (row: Pick<TaskRow, 'level' | 'number'>) =>
  `${row.level === BONUS_PLACE ? 'Bonus' : `L${row.level}`} · ${row.number}`

/** How much the bonus practice is used. It is no part of finishing the course. */
export function bonusNumbers(summary: Summary): { solves: number; finished: number } {
  const ids = new Set(BONUS.tasks.map((task) => task.id))
  return {
    solves: summary.tasks.reduce((sum, t) => sum + (ids.has(t.task) ? t.solves : 0), 0),
    finished: summary.levels.find((l) => l.level === BONUS_PLACE)?.completions ?? 0,
  }
}

export type TaskOrder = 'course' | 'hardest' | 'skipped'

/** Hardest first puts tasks with enough checks to judge (5+) above the rest. */
export function sortTasks(rows: TaskRow[], order: TaskOrder): TaskRow[] {
  if (order === 'course') return rows
  const sorted = [...rows]
  if (order === 'skipped') return sorted.sort((a, b) => b.skips - a.skips)
  const judged = (r: TaskRow) => (r.checks >= 5 ? 0 : 1)
  return sorted.sort(
    (a, b) => judged(a) - judged(b) || (a.passRate ?? 2) - (b.passRate ?? 2) || b.checks - a.checks,
  )
}

export interface LessonRow {
  id: string
  level: number
  number: number
  title: string
  opens: number
  completions: number
}

export function lessonRows(summary: Summary): LessonRow[] {
  const stats = new Map(summary.lessons.map((l) => [l.lesson, l]))
  return LEVELS.flatMap((level) =>
    level.lessons.map((lesson, i) => ({
      id: lesson.id,
      level: level.id,
      number: i + 1,
      title: lesson.title.en,
      opens: stats.get(lesson.id)?.opens ?? 0,
      completions: stats.get(lesson.id)?.completions ?? 0,
    })),
  )
}

/** Learners who started, then first solves and each level finished; the last one is the course. */
export function funnelRows(summary: Summary): { label: string; value: number }[] {
  const levels = new Map(summary.levels.map((l) => [l.level, l.completions]))
  return [
    { label: 'Started', value: summary.totals.learners },
    { label: 'Solved a first task', value: summary.totals.firstSolves },
    ...LEVELS.filter((level) => level.id !== FINAL_LEVEL).map((level) => ({
      label: `Finished Level ${level.id}`,
      value: levels.get(level.id) ?? 0,
    })),
    { label: 'Finished the course', value: summary.totals.courseCompletions },
  ]
}

const REASONS: Record<string, string> = {
  'wrong:no-result': 'Wrong: query returned no table',
  'wrong:column-count': 'Wrong: number of columns',
  'wrong:too-many-rows': 'Wrong: too many rows',
  'wrong:too-few-rows': 'Wrong: too few rows',
  'wrong:wrong-order': 'Wrong: row order',
  'wrong:column-order': 'Wrong: column order',
  'wrong:wrong-values': 'Wrong: values',
  'wrong:column-names': 'Wrong: column names',
  'wrong:missing-keyword': 'Wrong: required keyword missing',
  timeout: 'Query took too long',
}

/** "error:unknown-column" → "SQL error: unknown column"; Predict picks → "Predict: wrong option". */
export function reasonLabel(reason: string): string {
  if (REASONS[reason]) return REASONS[reason]
  if (reason.startsWith('error:')) return `SQL error: ${reason.slice(6).replace(/-/g, ' ')}`
  if (reason.startsWith('wrong:option-')) return 'Predict: wrong option'
  return reason
}

/** Predict picks are one reason in the list, not one per option number. */
export function failureRows(summary: Summary): { label: string; value: number }[] {
  const totals = new Map<string, number>()
  for (const { reason, count } of summary.failures) {
    const label = reasonLabel(reason)
    totals.set(label, (totals.get(label) ?? 0) + count)
  }
  return [...totals].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value)
}

let regionNames: Intl.DisplayNames | null = null
export function countryName(code: string): string {
  if (code === 'XX') return 'Unknown'
  try {
    regionNames ??= new Intl.DisplayNames(['en'], { type: 'region' })
    return regionNames.of(code) ?? code
  } catch {
    return code
  }
}

export const percent = (part: number, whole: number) =>
  whole > 0 ? `${Math.round((part / whole) * 100)}%` : '–'

export const formatNumber = (n: number) => n.toLocaleString('en-GB')

/** A CSV file from rows of plain values, quoted where needed. */
export function toCsv(header: string[], rows: (string | number | null)[][]): string {
  const cell = (value: string | number | null) => {
    const text = value === null ? '' : String(value)
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
  }
  return [header, ...rows].map((row) => row.map(cell).join(',')).join('\n') + '\n'
}

export function downloadCsv(name: string, csv: string) {
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

/** A clean axis top and step for 0..max, e.g. 0, 5, 10, 15 or 0, 200, 400, 600. */
export function niceScale(max: number, ticks = 4): { top: number; step: number } {
  if (max <= 0) return { top: ticks, step: 1 }
  const raw = max / ticks
  const power = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 2.5, 5, 10].map((m) => m * power).find((s) => s >= raw) ?? 10 * power
  const rounded = Math.max(1, step % 1 === 0 ? step : Math.ceil(step))
  return { top: Math.ceil(max / rounded) * rounded, step: rounded }
}

/** Reads the summary with the dashboard key. Throws Error('wrong-key') for a 401. */
export async function fetchSummary(key: string): Promise<Summary> {
  const response = await fetch(`${ANALYTICS.endpoint}${API_PATHS.summary}`, {
    headers: { Authorization: `Bearer ${key}` },
    cache: 'no-store',
  })
  if (response.status === 401) throw new Error('wrong-key')
  if (!response.ok) throw new Error(`The service answered ${response.status}.`)
  return (await response.json()) as Summary
}
