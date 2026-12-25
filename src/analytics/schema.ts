/**
 * What the site sends to the course statistics service, shared by the site and the service
 * (worker/) so the two can't drift apart. Nothing here identifies a person.
 */

export const EVENT_NAMES = [
  /** The site was opened; detail is the referring site or "direct". */
  'session_start',
  'lesson_open',
  /** A lesson read to its last step for the first time. */
  'lesson_complete',
  'task_open',
  /** An answer checked; detail is "pass" or why it failed. */
  'task_check',
  /** A task solved for the first time; detail is "first-try" when no check failed before. */
  'task_solved',
  'task_skip',
  /** n is the hint's number. */
  'hint_open',
  'solution_open',
  /** detail is the language switched to. */
  'lang_switch',
  // Milestones: each happens once per browser, because they come from the progress the
  // site already keeps for the student. They count learners without any ID.
  /** The first lesson read or task solved. */
  'learner_start',
  'first_solve',
  /** Every task in a level solved; level says which. */
  'level_complete',
  /** The final level solved. Earlier levels may have been done on another device. */
  'course_complete',
] as const

export type EventName = (typeof EVENT_NAMES)[number]

/**
 * Solving every task of this level counts as finishing the course, even when earlier levels
 * are unsolved in this browser: they were most likely done on another device.
 */
export const FINAL_LEVEL = 8

/**
 * What events from the bonus practice carry in their `level` field. It isn't a level and
 * doesn't count towards the course; this only keeps its tasks apart from the levels' tasks.
 */
export const BONUS_PLACE = 9

export const TASK_KINDS = ['write', 'fix', 'predict', 'challenge'] as const
export const DEVICES = ['mobile', 'desktop'] as const

export interface TrackedEvent {
  name: EventName
  level?: number
  task?: string
  lesson?: string
  kind?: (typeof TASK_KINDS)[number]
  detail?: string
  n?: number
}

/** One request: events from one page load, sent together. */
export interface EventBatch {
  /** Random, made on page load, kept only in memory. */
  sid: string
  lang: string
  device: (typeof DEVICES)[number]
  events: TrackedEvent[]
}

export const LIMITS = {
  eventsPerBatch: 50,
  batchBytes: 16_384,
  idLength: 40,
  detailLength: 80,
} as const

export const API_PATHS = {
  intake: '/v1/progress',
  summary: '/v1/summary',
  health: '/v1/health',
} as const

/** What the private dashboard receives from the service. */
export interface Summary {
  generatedAt: string
  /** The first day with any data, or null before the first visit. */
  firstDay: string | null
  totals: {
    sessions: number
    /** Sessions in which someone checked an answer or finished a lesson. */
    learningSessions: number
    learners: number
    firstSolves: number
    /** Learners who finished the final level. */
    courseCompletions: number
    tasksSolved: number
    checks: number
    passes: number
    lessonsCompleted: number
    hints: number
    solutions: number
    skips: number
    countries: number
  }
  daily: { day: string; sessions: number; learners: number; tasksSolved: number; checks: number }[]
  levels: { level: number; completions: number }[]
  countries: { country: string; sessions: number; learners: number }[]
  languages: { lang: string; sessions: number }[]
  devices: { device: string; sessions: number }[]
  referrers: { source: string; sessions: number }[]
  tasks: {
    task: string
    level: number | null
    kind: string | null
    opens: number
    checks: number
    passes: number
    solves: number
    firstTry: number
    skips: number
    hints: number
    solutions: number
  }[]
  lessons: { lesson: string; level: number | null; opens: number; completions: number }[]
  failures: { reason: string; count: number }[]
}
