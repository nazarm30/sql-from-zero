import { LEVELS } from '../course/levels'
import { kindOf } from '../course/types'
import type { Progress } from '../progress/progress'
import { courseProgress, levelProgress } from '../progress/stats'
import type { TrackedEvent } from './schema'

let taskIndex: Map<string, Pick<TrackedEvent, 'level' | 'kind'>> | null = null
let lessonIndex: Map<string, number> | null = null

/** Where a task sits in the course, for the event's level and kind. */
export function taskInfo(taskId: string): Pick<TrackedEvent, 'level' | 'kind'> {
  taskIndex ??= new Map(
    LEVELS.flatMap((level) =>
      level.tasks.map((task) => [task.id, { level: level.id, kind: kindOf(task) }] as const),
    ),
  )
  return taskIndex.get(taskId) ?? {}
}

export function lessonLevel(lessonId: string): number | undefined {
  lessonIndex ??= new Map(
    LEVELS.flatMap((level) => level.lessons.map((lesson) => [lesson.id, level.id] as const)),
  )
  return lessonIndex.get(lessonId)
}

const isEmpty = (p: Progress) =>
  Object.keys(p.solved).length === 0 && Object.keys(p.lessons).length === 0

/**
 * The events a change in progress stands for: tasks solved and lessons finished for the first
 * time, and the once-per-browser milestones that let the statistics count learners without
 * any ID. Called with the progress before and after each change.
 */
export function progressEvents(before: Progress, after: Progress): TrackedEvent[] {
  const events: TrackedEvent[] = []

  for (const lesson of Object.keys(after.lessons)) {
    if (!before.lessons[lesson]) {
      events.push({ name: 'lesson_complete', lesson, level: lessonLevel(lesson) })
    }
  }
  for (const [task, entry] of Object.entries(after.solved)) {
    if (!before.solved[task]) {
      events.push({
        name: 'task_solved',
        task,
        ...taskInfo(task),
        ...(entry.firstTry ? { detail: 'first-try' } : {}),
      })
    }
  }
  if (events.length === 0) return events

  if (isEmpty(before)) events.push({ name: 'learner_start' })

  const solvedBefore = courseProgress(before.solved)
  const solvedAfter = courseProgress(after.solved)
  if (solvedBefore.solved === 0 && solvedAfter.solved > 0) events.push({ name: 'first_solve' })

  for (const level of LEVELS) {
    const was = levelProgress(level, before.solved).status
    const now = levelProgress(level, after.solved).status
    if (was !== 'done' && now === 'done') events.push({ name: 'level_complete', level: level.id })
  }

  if (solvedAfter.total > 0 && solvedBefore.solved < solvedAfter.total) {
    if (solvedAfter.solved === solvedAfter.total) events.push({ name: 'course_complete' })
  }
  return events
}
