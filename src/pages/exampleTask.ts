import { LEVELS, type TaskLocation } from '../course/levels'
import type { Localized, WriteTask } from '../course/types'

/**
 * The task the landing page shows as an example. Its title, query and reply come straight from
 * the course; what's written here is only what the course doesn't hold: a shorter message
 * (without Leo's introduction) and the first rows of the result. exampleTask.test.ts runs the
 * query and compares, so the example always matches the real task.
 */
const EXAMPLE_ID = 'l2-canada'

export const EXAMPLE_MESSAGE: Localized = {
  en: 'We’re planning an ad campaign in Canada. Can you list our Canadian customers: first name, last name and city?',
  uk: 'Ми плануємо рекламну кампанію в Канаді. Покажіть, будь ласка, наших клієнтів із Канади: ім’я, прізвище й місто.',
}

export const EXAMPLE_RESULT = {
  rowCount: 23,
  columns: ['first_name', 'last_name', 'city'],
  firstRows: [
    ['Lucas', 'Brown', 'Toronto'],
    ['Max', 'Reed', 'Toronto'],
    ['Alice', 'Carter', 'Calgary'],
  ],
} as const

function findExample(): TaskLocation & { task: WriteTask } {
  for (const level of LEVELS) {
    const index = level.tasks.findIndex((task) => task.id === EXAMPLE_ID)
    const task = level.tasks[index]
    if (task && (task.kind === undefined || task.kind === 'write')) {
      return { level, task, number: index + 1 }
    }
  }
  throw new Error(`The landing page's example task ${EXAMPLE_ID} is not in the course`)
}

export const EXAMPLE = findExample()
