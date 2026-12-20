import { LEVELS, type TaskLocation } from '../course/levels'
import type { Level } from '../course/types'
import type { Progress } from './progress'

export type LevelStatus = 'coming-soon' | 'not-started' | 'in-progress' | 'done'

export interface LevelProgress {
  solved: number
  total: number
  status: LevelStatus
}

type Solved = Progress['solved']

/**
 * How far a student is in a level. Counts only tasks that exist now, so a saved id from a
 * task that was later removed can't inflate the numbers.
 */
export function levelProgress(level: Level, solved: Solved): LevelProgress {
  const total = level.tasks.length
  const done = level.tasks.filter((task) => solved[task.id]).length
  const status: LevelStatus =
    total === 0 ? 'coming-soon' : done === total ? 'done' : done > 0 ? 'in-progress' : 'not-started'
  return { solved: done, total, status }
}

export function courseProgress(solved: Solved): { solved: number; total: number } {
  return LEVELS.reduce(
    (sum, level) => {
      const { solved: done, total } = levelProgress(level, solved)
      return { solved: sum.solved + done, total: sum.total + total }
    },
    { solved: 0, total: 0 },
  )
}

/** The first unsolved task in a level, or null if it has none left. */
export function nextInLevel(level: Level, solved: Solved): TaskLocation | null {
  const index = level.tasks.findIndex((task) => !solved[task.id])
  const task = level.tasks[index]
  return task ? { level, task, number: index + 1 } : null
}

/** Where to continue: the first unsolved task in the recommended order. */
export function nextUp(solved: Solved): TaskLocation | null {
  for (const level of LEVELS) {
    const next = nextInLevel(level, solved)
    if (next) return next
  }
  return null
}

/** The first task of the first level that has any, for "Start the course". */
export function firstTask(): TaskLocation | null {
  const level = LEVELS.find((l) => l.tasks.length > 0)
  const task = level?.tasks[0]
  return level && task ? { level, task, number: 1 } : null
}
