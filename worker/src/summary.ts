/** Everything the private dashboard shows, worked out from the events table in one round trip. */

import { FINAL_LEVEL, type Summary } from '../../src/analytics/schema'

/** The part of D1 this file uses, so tests can pass a local SQLite database instead. */
export interface SummaryDb {
  prepare(sql: string): SummaryStatement
  batch(statements: SummaryStatement[]): Promise<{ results: unknown[] }[]>
}
export interface SummaryStatement {
  bind(...values: unknown[]): SummaryStatement
}

export const DAILY_DAYS = 90

const QUERIES = {
  counts: 'SELECT name, COUNT(*) AS count FROM events GROUP BY name',
  learningSessions: `SELECT COUNT(DISTINCT sid) AS n FROM events
    WHERE name IN ('task_check', 'lesson_complete', 'task_solved')`,
  countryCount: `SELECT COUNT(DISTINCT country) AS n FROM events
    WHERE name = 'session_start' AND country <> 'XX'`,
  firstDay: 'SELECT MIN(day) AS day FROM events',
  daily: `SELECT day,
      SUM(name = 'session_start') AS sessions,
      SUM(name = 'learner_start') AS learners,
      SUM(name = 'task_solved') AS tasksSolved,
      SUM(name = 'task_check') AS checks
    FROM events WHERE day >= ? GROUP BY day ORDER BY day`,
  levels: `SELECT level, COUNT(*) AS completions FROM events
    WHERE name = 'level_complete' AND level IS NOT NULL GROUP BY level ORDER BY level`,
  countries: `SELECT country,
      SUM(name = 'session_start') AS sessions,
      SUM(name = 'learner_start') AS learners
    FROM events WHERE name IN ('session_start', 'learner_start')
    GROUP BY country ORDER BY sessions DESC, learners DESC`,
  languages: `SELECT lang, COUNT(*) AS sessions FROM events
    WHERE name = 'session_start' GROUP BY lang ORDER BY sessions DESC`,
  devices: `SELECT device, COUNT(*) AS sessions FROM events
    WHERE name = 'session_start' GROUP BY device ORDER BY sessions DESC`,
  referrers: `SELECT COALESCE(detail, 'direct') AS source, COUNT(*) AS sessions FROM events
    WHERE name = 'session_start' GROUP BY source ORDER BY sessions DESC LIMIT 20`,
  tasks: `SELECT task, MAX(level) AS level, MAX(kind) AS kind,
      SUM(name = 'task_open') AS opens,
      SUM(name = 'task_check') AS checks,
      SUM(name = 'task_check' AND detail = 'pass') AS passes,
      SUM(name = 'task_solved') AS solves,
      SUM(name = 'task_solved' AND detail = 'first-try') AS firstTry,
      SUM(name = 'task_skip') AS skips,
      SUM(name = 'hint_open') AS hints,
      SUM(name = 'solution_open') AS solutions
    FROM events WHERE task IS NOT NULL GROUP BY task`,
  lessons: `SELECT lesson, MAX(level) AS level,
      SUM(name = 'lesson_open') AS opens,
      SUM(name = 'lesson_complete') AS completions
    FROM events WHERE lesson IS NOT NULL GROUP BY lesson`,
  failures: `SELECT detail AS reason, COUNT(*) AS count FROM events
    WHERE name = 'task_check' AND detail IS NOT NULL AND detail <> 'pass'
    GROUP BY detail ORDER BY count DESC LIMIT 20`,
} as const

type Row = Record<string, unknown>
const num = (value: unknown) => (typeof value === 'number' ? value : Number(value ?? 0) || 0)

export async function buildSummary(db: SummaryDb, now = new Date()): Promise<Summary> {
  const since = new Date(now.getTime() - (DAILY_DAYS - 1) * 86_400_000).toISOString().slice(0, 10)
  const names = Object.keys(QUERIES) as (keyof typeof QUERIES)[]
  const statements = names.map((key) =>
    key === 'daily' ? db.prepare(QUERIES[key]).bind(since) : db.prepare(QUERIES[key]),
  )
  const results = await db.batch(statements)
  const rows = Object.fromEntries(
    names.map((key, i) => [key, (results[i]?.results ?? []) as Row[]]),
  ) as Record<keyof typeof QUERIES, Row[]>

  const count = Object.fromEntries(rows.counts.map((r) => [String(r.name), num(r.count)]))
  const c = (name: string) => count[name] ?? 0

  return {
    generatedAt: now.toISOString(),
    firstDay: (rows.firstDay[0]?.day as string | null | undefined) ?? null,
    totals: {
      sessions: c('session_start'),
      learningSessions: num(rows.learningSessions[0]?.n),
      learners: c('learner_start'),
      firstSolves: c('first_solve'),
      // From the final level rather than course_complete, so learners who finished it before
      // the two meant the same thing are counted too, and nobody is counted twice.
      courseCompletions: num(rows.levels.find((r) => num(r.level) === FINAL_LEVEL)?.completions),
      tasksSolved: c('task_solved'),
      checks: c('task_check'),
      passes: rows.tasks.reduce((sum, r) => sum + num(r.passes), 0),
      lessonsCompleted: c('lesson_complete'),
      hints: c('hint_open'),
      solutions: c('solution_open'),
      skips: c('task_skip'),
      countries: num(rows.countryCount[0]?.n),
    },
    daily: rows.daily.map((r) => ({
      day: String(r.day),
      sessions: num(r.sessions),
      learners: num(r.learners),
      tasksSolved: num(r.tasksSolved),
      checks: num(r.checks),
    })),
    levels: rows.levels.map((r) => ({ level: num(r.level), completions: num(r.completions) })),
    countries: rows.countries.map((r) => ({
      country: String(r.country ?? 'XX'),
      sessions: num(r.sessions),
      learners: num(r.learners),
    })),
    languages: rows.languages.map((r) => ({ lang: String(r.lang), sessions: num(r.sessions) })),
    devices: rows.devices.map((r) => ({ device: String(r.device), sessions: num(r.sessions) })),
    referrers: rows.referrers.map((r) => ({ source: String(r.source), sessions: num(r.sessions) })),
    tasks: rows.tasks.map((r) => ({
      task: String(r.task),
      level: r.level === null ? null : num(r.level),
      kind: (r.kind as string | null) ?? null,
      opens: num(r.opens),
      checks: num(r.checks),
      passes: num(r.passes),
      solves: num(r.solves),
      firstTry: num(r.firstTry),
      skips: num(r.skips),
      hints: num(r.hints),
      solutions: num(r.solutions),
    })),
    lessons: rows.lessons.map((r) => ({
      lesson: String(r.lesson),
      level: r.level === null ? null : num(r.level),
      opens: num(r.opens),
      completions: num(r.completions),
    })),
    failures: rows.failures.map((r) => ({ reason: String(r.reason), count: num(r.count) })),
  }
}
