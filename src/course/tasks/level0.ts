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
    // The question changed after the course opened; the id stays, so nobody loses their progress.
    id: 'l0-predict-rows',
    kind: 'predict',
    title: { en: 'In plain words', uk: 'Простими словами' },
    from: 'maya',
    message: {
      en: 'One more thing before your first real day! My sister looked over my shoulder, saw this query and asked what it means. How would you explain it to her?',
      uk: 'І ще одне перед вашим першим справжнім робочим днем! Моя сестра зазирнула мені через плече, побачила цей запит і спитала, що він означає. Як би ви їй пояснили?',
    },
    reply: {
      en: "She gets it now! See you tomorrow: I'll bring the catalogue questions.",
      uk: 'Тепер їй усе ясно! До завтра: я прийду з питаннями про каталог.',
    },
    query: 'SELECT *\nFROM products;',
    question: { en: 'What does this query ask for?', uk: 'Про що просить цей запит?' },
    options: [
      {
        label: {
          en: 'Count how many products we sell',
          uk: 'Порахуй, скільки товарів ми продаємо',
        },
        why: {
          en: 'Nothing here counts. SELECT shows data; you’ll meet the word for counting in Level 3.',
          uk: 'Тут ніщо не рахує. SELECT показує дані, а слово для підрахунку ви зустрінете на рівні 3.',
        },
      },
      {
        label: {
          en: 'Show every column of the products table',
          uk: 'Покажи всі колонки таблиці products',
        },
        why: {
          en: 'Yes: the star `*` means every column, and FROM names the table.',
          uk: 'Так: зірочка `*` означає всі колонки, а FROM називає таблицю.',
        },
      },
      {
        label: { en: 'Show only the names of the products', uk: 'Покажи лише назви товарів' },
        why: {
          en: 'The star `*` means every column, not just the names. You’ll learn to pick columns in Level 1.',
          uk: 'Зірочка `*` означає всі колонки, а не лише назви. Вибирати колонки ви навчитеся на рівні 1.',
        },
      },
    ],
    answer: 1,
    verify: (result) =>
      result.columns.length === 8 && result.rows.length === 30
        ? 'Show every column of the products table'
        : 'something else',
  },
]
