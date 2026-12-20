import {
  LEVELS,
  lessonPath,
  nextTask,
  taskPath,
  type LessonLocation,
  type TaskLocation,
} from '../course/levels'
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

export type NextStep =
  { kind: 'task'; location: TaskLocation } | { kind: 'lesson'; location: LessonLocation }

/**
 * What to do next in a level: the first unsolved task, or the lesson placed right before
 * it if that lesson hasn't been read. Skipping a lesson is fine; it is only offered once.
 */
export function nextStepInLevel(level: Level, progress: Progress): NextStep | null {
  const task = nextInLevel(level, progress.solved)
  return task && withLessonBefore(task, progress.lessons)
}

/**
 * Where Next task and Skip task lead: the following task, or the lesson placed right
 * before it if that lesson hasn't been read, so students don't have to open it themselves.
 */
export function stepAfterTask(
  current: TaskLocation,
  lessons: Progress['lessons'],
): NextStep | null {
  const task = nextTask(current)
  return task && withLessonBefore(task, lessons)
}

function withLessonBefore(task: TaskLocation, lessons: Progress['lessons']): NextStep {
  const { level } = task
  const index = level.lessons.findIndex((lesson) => lesson.beforeTask === task.number)
  const lesson = level.lessons[index]
  if (lesson && !lessons[lesson.id]) {
    return { kind: 'lesson', location: { level, lesson, number: index + 1 } }
  }
  return { kind: 'task', location: task }
}

/** The page a step lives on. */
export const stepPath = (step: NextStep) =>
  step.kind === 'lesson' ? lessonPath(step.location) : taskPath(step.location)

/** Where to continue in the whole course, in the recommended order. */
export function nextStep(progress: Progress): NextStep | null {
  for (const level of LEVELS) {
    const next = nextStepInLevel(level, progress)
    if (next) return next
  }
  return null
}
