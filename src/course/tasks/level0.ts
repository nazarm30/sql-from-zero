import type { Task } from '../types'

/** Level 0 · Welcome to Fern & Fig. The first query, typed twice, and one prediction. */
export const level0: Task[] = [
  {
    id: 'l0-first-query',
    title: { en: 'Your first query', uk: 'Ваш перший запит' },
    from: 'maya',
    message: {
      en: 'Welcome to Fern & Fig! Your first query is already in the editor. Press Run to see our whole catalogue, then Check answer.',
      uk: 'Ласкаво просимо до Fern & Fig! Ваш перший запит уже в редакторі. Натисніть «Виконати», щоб побачити весь наш каталог, а потім «Перевірити».',
    },
    reply: {
      en: "That's everything we sell. Welcome to the team!",
      uk: 'Це все, що ми продаємо. Ласкаво просимо в команду!',
    },
    starter: 'SELECT *\nFROM products;',
    solution: 'SELECT *\nFROM products;',
    hints: [
      {
        en: 'Press the Run button under the editor, or Ctrl + Enter (⌘ + Enter on a Mac).',
        uk: 'Натисніть кнопку «Виконати» під редактором або Ctrl + Enter (⌘ + Enter на Mac).',
      },
      {
        en: 'If the query has changed, press Start over to bring it back.',
        uk: 'Якщо запит змінився, натисніть «Почати спочатку», щоб повернути його.',
      },
    ],
  },
  {
    id: 'l0-type-it',
    title: { en: 'Now type it yourself', uk: 'Тепер наберіть самі' },
    from: 'olena',
    message: {
      en: 'Your turn: type the same query yourself, in an empty editor. Typing it once is the best way to remember it.',
      uk: 'Ваша черга: наберіть той самий запит самостійно в порожньому редакторі. Набрати запит власноруч — найкращий спосіб його запам’ятати.',
    },
    reply: {
      en: 'Perfect. That’s your first query, written from scratch.',
      uk: 'Чудово. Це ваш перший запит, написаний з нуля.',
    },
    solution: 'SELECT *\nFROM products;',
    hints: [
      {
        en: 'Start with SELECT, then a star `*` for every column.',
        uk: 'Почніть із SELECT, далі зірочка `*` для всіх колонок.',
      },
      {
        en: 'Finish with FROM and the table’s name: `SELECT * FROM products`',
        uk: 'Завершіть словом FROM і назвою таблиці: `SELECT * FROM products`',
      },
    ],
  },
  {
    id: 'l0-predict-rows',
    kind: 'predict',
    title: { en: 'One column, how many rows?', uk: 'Одна колонка — скільки рядків?' },
    from: 'maya',
    message: {
      en: 'A little puzzle before your first real day. This query asks only for names. How many rows will it return?',
      uk: 'Невелика загадка перед вашим першим справжнім робочим днем. Цей запит просить лише назви. Скільки рядків він поверне?',
    },
    reply: {
      en: "Right! See you tomorrow: I'll bring the catalogue questions.",
      uk: 'Правильно! До завтра: я прийду з питаннями про каталог.',
    },
    query: 'SELECT name\nFROM products;',
    question: { en: 'How many rows will it return?', uk: 'Скільки рядків він поверне?' },
    options: [
      {
        label: '1',
        why: {
          en: 'One column doesn’t mean one row: you still get every product, just with fewer columns.',
          uk: 'Одна колонка не означає один рядок: ви все одно отримаєте всі товари, просто з меншою кількістю колонок.',
        },
      },
      {
        label: '8',
        why: {
          en: '8 is the number of columns in the whole table. This query asks for one column, but every row.',
          uk: '8 — це кількість колонок у всій таблиці. Цей запит просить одну колонку, але всі рядки.',
        },
      },
      {
        label: '30',
        why: {
          en: 'Yes: one row per product. SELECT picks columns; it doesn’t change how many rows come back.',
          uk: 'Так: по рядку на кожен товар. SELECT вибирає колонки, але не змінює кількість рядків.',
        },
      },
    ],
    answer: 2,
    verify: (result) => String(result.rows.length),
  },
]
