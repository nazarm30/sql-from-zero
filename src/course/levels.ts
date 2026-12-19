import { level1 } from './tasks/level1'
import type { Level, TableName, Task } from './types'

/** The nine levels in their recommended order. Tasks arrive level by level. */
export const LEVELS: Level[] = [
  {
    id: 0,
    title: { en: 'Welcome to Fern & Fig', uk: 'Ласкаво просимо до Fern & Fig' },
    newTables: ['products'],
    tasks: [],
  },
  {
    id: 1,
    title: { en: 'First day: the catalogue', uk: 'Перший день: каталог' },
    newTables: [],
    tasks: level1,
  },
  {
    id: 2,
    title: { en: 'Who buys from us?', uk: 'Хто в нас купує?' },
    newTables: ['customers'],
    tasks: [],
  },
  {
    id: 3,
    title: { en: 'Counting the orders', uk: 'Рахуємо замовлення' },
    newTables: ['orders'],
    tasks: [],
  },
  {
    id: 4,
    title: { en: 'The Monday report', uk: 'Звіт на понеділок' },
    newTables: [],
    tasks: [],
  },
  {
    id: 5,
    title: { en: 'Sorting into groups', uk: 'Розкладаємо по групах' },
    newTables: [],
    tasks: [],
  },
  {
    id: 6,
    title: { en: 'Connecting the dots', uk: 'Зводимо дані докупи' },
    newTables: ['order_items', 'gift_wraps'],
    tasks: [],
  },
  {
    id: 7,
    title: { en: 'Two channels, one business', uk: 'Два канали, один бізнес' },
    newTables: ['market_sales', 'newsletter_subscribers'],
    tasks: [],
  },
  {
    id: 8,
    title: { en: 'Season review', uk: 'Підсумки сезону' },
    newTables: [],
    tasks: [],
  },
]

/** Every table a level can use: its own new ones plus all earlier levels'. */
export function tablesFor(level: Level): TableName[] {
  return LEVELS.filter((l) => l.id <= level.id).flatMap((l) => l.newTables)
}

export interface TaskLocation {
  level: Level
  task: Task
  /** 1-based position in the level, as shown to students and used in the URL. */
  number: number
}

export function findTask(levelId: number, number: number): TaskLocation | null {
  const level = LEVELS.find((l) => l.id === levelId)
  const task = level?.tasks[number - 1]
  return level && task ? { level, task, number } : null
}

/** The task after this one, moving on to the next level that has tasks. */
export function nextTask(current: TaskLocation): TaskLocation | null {
  const sameLevel = findTask(current.level.id, current.number + 1)
  if (sameLevel) return sameLevel
  const later = LEVELS.find((l) => l.id > current.level.id && l.tasks.length > 0)
  return later ? findTask(later.id, 1) : null
}

export const taskPath = ({ level, number }: Pick<TaskLocation, 'level' | 'number'>) =>
  `/levels/${level.id}/tasks/${number}`
