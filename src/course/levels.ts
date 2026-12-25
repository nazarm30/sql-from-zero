import { level0Lessons } from './lessons/level0'
import { level1Lessons } from './lessons/level1'
import { level2Lessons } from './lessons/level2'
import { level3Lessons } from './lessons/level3'
import { level4Lessons } from './lessons/level4'
import { level5Lessons } from './lessons/level5'
import { level6Lessons } from './lessons/level6'
import { level7Lessons } from './lessons/level7'
import { level8Lessons } from './lessons/level8'
import { BONUS_PLACE } from '../analytics/schema'
import { BONUS_PARTS } from './tasks/bonus'
import { level0 } from './tasks/level0'
import { level1 } from './tasks/level1'
import { level2 } from './tasks/level2'
import { level3 } from './tasks/level3'
import { level4 } from './tasks/level4'
import { level5 } from './tasks/level5'
import { level6 } from './tasks/level6'
import { level7 } from './tasks/level7'
import { level8 } from './tasks/level8'
import type { Lesson, Level, TableName, Task } from './types'

/** The nine levels in their recommended order. Tasks arrive level by level. */
export const LEVELS: Level[] = [
  {
    id: 0,
    title: { en: 'Welcome to Fern & Fig', uk: 'Ласкаво просимо до Fern & Fig' },
    summary: {
      en: 'Maya welcomes you and explains why the shop needs SQL.',
      uk: 'Мая вітає вас і пояснює, навіщо магазину SQL.',
    },
    concepts: ['SELECT *'],
    newTables: ['products'],
    lessons: level0Lessons,
    tasks: level0,
  },
  {
    id: 1,
    title: { en: 'First day: the catalogue', uk: 'Перший день: каталог' },
    summary: {
      en: 'Maya hands you the product catalogue.',
      uk: 'Мая передає вам каталог товарів.',
    },
    concepts: ['SELECT', 'AS', 'DISTINCT', 'ORDER BY', 'LIMIT'],
    newTables: [],
    lessons: level1Lessons,
    tasks: level1,
  },
  {
    id: 2,
    title: { en: 'Who buys from us?', uk: 'Хто в нас купує?' },
    summary: {
      en: 'Leo and Priya ask who our customers are.',
      uk: 'Лео і Прія питають, хто наші клієнти.',
    },
    concepts: ['WHERE', 'AND / OR / NOT', 'IN', 'BETWEEN', 'LIKE', 'IS NULL'],
    newTables: ['customers'],
    lessons: level2Lessons,
    tasks: level2,
  },
  {
    id: 3,
    title: { en: 'Counting the orders', uk: 'Рахуємо замовлення' },
    summary: {
      en: 'Priya and Maya want the numbers behind the orders.',
      uk: 'Прія і Мая хочуть бачити цифри за замовленнями.',
    },
    concepts: ['COUNT', 'SUM', 'AVG', 'MIN / MAX', 'ROUND', 'GROUP BY'],
    newTables: ['orders'],
    lessons: level3Lessons,
    tasks: level3,
  },
  {
    id: 4,
    title: { en: 'The Monday report', uk: 'Звіт на понеділок' },
    summary: {
      en: 'Maya wants a report on her desk every Monday.',
      uk: 'Мая хоче щопонеділка бачити звіт у себе на столі.',
    },
    concepts: ['HAVING', 'WHERE vs HAVING', 'Query order'],
    newTables: [],
    lessons: level4Lessons,
    tasks: level4,
  },
  {
    id: 5,
    title: { en: 'Sorting into groups', uk: 'Розкладаємо по групах' },
    summary: {
      en: 'Leo wants customers and products sorted into groups.',
      uk: 'Лео хоче розкласти клієнтів і товари по групах.',
    },
    concepts: ['CASE WHEN', 'ELSE', 'SUM(CASE …)', 'Percentages'],
    newTables: [],
    lessons: level5Lessons,
    tasks: level5,
  },
  {
    id: 6,
    title: { en: 'Connecting the dots', uk: 'Зводимо дані докупи' },
    summary: {
      en: 'Order lines arrive, and now the tables need to talk.',
      uk: 'З’являються рядки замовлень, і тепер таблиці треба пов’язати між собою.',
    },
    concepts: ['Keys', 'INNER JOIN', 'LEFT JOIN', 'RIGHT / FULL', 'CROSS JOIN'],
    newTables: ['order_items', 'gift_wraps'],
    lessons: level6Lessons,
    tasks: level6,
  },
  {
    id: 7,
    title: { en: 'Two channels, one business', uk: 'Два канали, один бізнес' },
    summary: {
      en: 'Market stall sales meet online orders.',
      uk: 'Продажі на ринку зустрічаються з онлайн-замовленнями.',
    },
    concepts: ['UNION', 'UNION ALL', 'INTERSECT', 'EXCEPT'],
    newTables: ['market_sales', 'newsletter_subscribers'],
    lessons: level7Lessons,
    tasks: level7,
  },
  {
    id: 8,
    title: { en: 'Season review', uk: 'Підсумки сезону' },
    summary: {
      en: 'Maya decides next season’s budget. Your answers decide where it goes.',
      uk: 'Мая визначає бюджет на наступний сезон. Від ваших відповідей залежить, куди він піде.',
    },
    concepts: ['Everything together'],
    final: true,
    newTables: [],
    lessons: level8Lessons,
    tasks: level8,
  },
]

/**
 * Bonus practice: extra tasks from every level, open to everyone. It has a level's shape so
 * the same screens can show it, but it is not in LEVELS: the course has nine levels, and
 * neither its progress nor finishing it depends on the bonus.
 */
export const BONUS: Level = {
  id: BONUS_PLACE,
  bonus: true,
  title: { en: 'Bonus practice', uk: 'Бонусна практика' },
  summary: {
    en: 'The season is over, but the questions keep coming. Practise everything you’ve learned, from picking rows to joining four tables.',
    uk: 'Сезон закінчився, але питань не меншає. Потренуйте все, що вивчили: від вибору рядків до з’єднання чотирьох таблиць.',
  },
  concepts: [],
  newTables: [],
  lessons: [],
  tasks: BONUS_PARTS.flatMap((part) => part.tasks),
}

/** Everything with tasks in it: the nine levels, then the bonus. */
export const ALL_PARTS: readonly Level[] = [...LEVELS, BONUS]

/** A level's own page. */
export const levelPath = (level: Level) => (level.bonus ? '/bonus' : `/levels/${level.id}`)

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
  const level = ALL_PARTS.find((l) => l.id === levelId)
  const task = level?.tasks[number - 1]
  return level && task ? { level, task, number } : null
}

/**
 * The task after this one, moving on to the next level that has tasks. The course ends with
 * Level 8: nothing leads on into the bonus by itself.
 */
export function nextTask(current: TaskLocation): TaskLocation | null {
  const sameLevel = findTask(current.level.id, current.number + 1)
  if (sameLevel) return sameLevel
  const later = LEVELS.find((l) => l.id > current.level.id && l.tasks.length > 0)
  return later ? findTask(later.id, 1) : null
}

/** The task before this one, across levels; null for the very first task of the course. */
export function previousTask(current: TaskLocation): TaskLocation | null {
  const sameLevel = findTask(current.level.id, current.number - 1)
  if (sameLevel) return sameLevel
  const earlier = LEVELS.findLast((l) => l.id < current.level.id && l.tasks.length > 0)
  return earlier ? findTask(earlier.id, earlier.tasks.length) : null
}

export const taskPath = ({ level, number }: Pick<TaskLocation, 'level' | 'number'>) =>
  `${levelPath(level)}/tasks/${number}`

export interface LessonLocation {
  level: Level
  lesson: Lesson
  /** 1-based position among the level's lessons, as used in the URL. */
  number: number
}

export function findLesson(levelId: number, number: number): LessonLocation | null {
  const level = LEVELS.find((l) => l.id === levelId)
  const lesson = level?.lessons[number - 1]
  return level && lesson ? { level, lesson, number } : null
}

export function findLessonById(id: string): LessonLocation | null {
  for (const level of LEVELS) {
    const index = level.lessons.findIndex((lesson) => lesson.id === id)
    const lesson = level.lessons[index]
    if (lesson) return { level, lesson, number: index + 1 }
  }
  return null
}

/** The lesson that teaches what a task practises: the last one placed before it, or its own. */
export function lessonForTask({ level, task, number }: TaskLocation): LessonLocation | null {
  if (task.lesson) return findLessonById(task.lesson)
  let found: LessonLocation | null = null
  level.lessons.forEach((lesson, i) => {
    if (lesson.beforeTask <= number) found = { level, lesson, number: i + 1 }
  })
  return found
}

export const lessonPath = ({ level, number }: Pick<LessonLocation, 'level' | 'number'>) =>
  `/levels/${level.id}/lessons/${number}`
