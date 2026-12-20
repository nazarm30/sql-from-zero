import type { TaskLocation } from '../../course/levels'
import { getProgress, markSolved } from '../../progress/progress'
import { levelProgress } from '../../progress/stats'

/**
 * Failed checks before the solution is offered. A Write or Fix task also offers it once
 * every hint is used; a Challenge has no hints and waits for three tries.
 */
export const ATTEMPTS_BEFORE_SOLUTION = { write: 2, fix: 2, challenge: 3 } as const

export interface SolveResult {
  firstTry: boolean
  /** This answer finished the level for the first time. */
  levelCompleted: boolean
}

/** Saves a correct answer and says whether it was the one that completed the level. */
export function recordSolve(location: TaskLocation, firstTry: boolean): SolveResult {
  const wasSolved = Boolean(getProgress().solved[location.task.id])
  markSolved(location.task.id, firstTry)
  const done = levelProgress(location.level, getProgress().solved).status === 'done'
  return { firstTry, levelCompleted: done && !wasSolved }
}
