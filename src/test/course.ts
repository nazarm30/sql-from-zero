import { ALL_PARTS, BONUS, LEVELS, lessonPath, taskPath } from '../course/levels'
import type { Level, Task } from '../course/types'

/**
 * Where a task lives in the course, found by its id. Tests use this instead of fixed
 * numbers, so they keep working as content is added and tasks move.
 */
export function taskAt(id: string) {
  for (const level of ALL_PARTS) {
    const index = level.tasks.findIndex((task) => task.id === id)
    const task = level.tasks[index]
    if (task) {
      const number = index + 1
      return { level, task, number, total: level.tasks.length, path: taskPath({ level, number }) }
    }
  }
  throw new Error(`No task with id ${id}`)
}

export function lessonAt(id: string) {
  for (const level of LEVELS) {
    const index = level.lessons.findIndex((lesson) => lesson.id === id)
    const lesson = level.lessons[index]
    if (lesson) {
      const number = index + 1
      return { level, lesson, number, path: lessonPath({ level, number }) }
    }
  }
  throw new Error(`No lesson with id ${id}`)
}

export const taskIds = (levelId: number) => (LEVELS[levelId]?.tasks ?? []).map((task) => task.id)
export const bonusIds = () => BONUS.tasks.map((task) => task.id)
/** Every task of the course; the bonus isn't part of it. */
export const allTaskIds = () => LEVELS.flatMap((level) => level.tasks.map((task) => task.id))
export const totalTasks = () => allTaskIds().length

/** A level that has no tasks yet, if any are left. */
export const levelWithoutTasks = () => LEVELS.find((level) => level.tasks.length === 0)

/** A small made-up level, so logic tests don't depend on the course content. */
export function fakeLevel(taskCount: number, lessonsBefore: number[] = []): Level {
  const tasks: Task[] = Array.from({ length: taskCount }, (_, i) => ({
    id: `fake-task-${i + 1}`,
    title: { en: `Task ${i + 1}`, uk: `Завдання ${i + 1}` },
    from: 'maya',
    message: { en: '', uk: '' },
    reply: { en: '', uk: '' },
    solution: 'SELECT 1',
    hints: [],
  }))
  return {
    id: 99,
    title: { en: 'Fake level', uk: 'Вигаданий рівень' },
    summary: { en: '', uk: '' },
    concepts: [],
    newTables: [],
    lessons: lessonsBefore.map((beforeTask, i) => ({
      id: `fake-lesson-${i + 1}`,
      title: { en: `Lesson ${i + 1}`, uk: `Урок ${i + 1}` },
      beforeTask,
      steps: [],
    })),
    tasks,
  }
}
