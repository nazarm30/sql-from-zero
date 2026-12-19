import type { Task } from '../types'

/** Level 1 · First day: the catalogue. Maya asks; only the products table is available. */
export const level1: Task[] = [
  {
    id: 'l1-names-prices',
    title: { en: 'Names and prices', uk: 'Назви й ціни' },
    from: 'maya',
    message: {
      en: "Morning, and welcome aboard! Let's start simple: I'd like the name and price of every product we sell.",
      uk: 'Доброго ранку і ласкаво просимо в команду! Почнімо з простого: мені потрібні назва й ціна кожного товару, який ми продаємо.',
    },
    reply: {
      en: "That's the list I wanted. Short and clear!",
      uk: 'Саме такий список я й хотіла. Коротко і ясно!',
    },
    solution: 'SELECT name, price\nFROM products;',
    hints: [
      {
        en: 'List the columns you want after SELECT, separated by a comma. Then name the table after FROM.',
        uk: 'Перелічіть потрібні колонки після SELECT через кому, а після FROM вкажіть таблицю.',
      },
      {
        en: 'The query has this shape: `SELECT column1, column2 FROM products`',
        uk: 'Запит має такий вигляд: `SELECT колонка1, колонка2 FROM products`',
      },
    ],
  },
  {
    id: 'l1-stock',
    title: { en: "What's on the shelves", uk: 'Що є на полицях' },
    from: 'maya',
    message: {
      en: 'Priya will ask me about stock any minute. Can you show each product’s name, its category and how many units we have in stock?',
      uk: 'Прія ось-ось спитає мене про запаси. Покажіть, будь ласка, назву кожного товару, його категорію і скільки одиниць є на складі.',
    },
    reply: {
      en: 'Great, now I can answer her before she even asks.',
      uk: 'Чудово, тепер я відповім їй ще до того, як вона спитає.',
    },
    solution: 'SELECT name, category, stock\nFROM products;',
    hints: [
      {
        en: 'Three columns this time: `name`, `category` and `stock`.',
        uk: 'Цього разу три колонки: `name`, `category` і `stock`.',
      },
      {
        en: 'Columns appear in the result in the order you list them after SELECT.',
        uk: 'Колонки з’являються в результаті в тому порядку, в якому ви перелічили їх після SELECT.',
      },
    ],
  },
  {
    id: 'l1-aliases',
    title: { en: 'Clearer column names', uk: 'Зрозуміліші назви колонок' },
    from: 'maya',
    message: {
      en: 'I’m pasting a price list into our newsletter. Show each product’s name and price, but call the columns `product` and `price_usd` so readers know what they’re looking at.',
      uk: 'Я вставляю прайс-лист у нашу розсилку. Покажіть назву й ціну кожного товару, але назвіть колонки `product` і `price_usd`, щоб читачам було зрозуміло, що вони бачать.',
    },
    reply: {
      en: 'Much clearer. Our readers will thank you.',
      uk: 'Набагато зрозуміліше. Читачі вам подякують.',
    },
    solution: 'SELECT name AS product, price AS price_usd\nFROM products;',
    hints: [
      {
        en: 'AS gives a column a new name in the result: `name AS product`.',
        uk: 'AS дає колонці нову назву в результаті: `name AS product`.',
      },
      {
        en: 'Do the same for `price`, and keep the comma between the two columns.',
        uk: 'Зробіть те саме для `price` і не забудьте кому між двома колонками.',
      },
    ],
    check: { checkColumnNames: true },
  },
  {
    id: 'l1-margin',
    title: { en: 'What we earn on each product', uk: 'Скільки ми заробляємо на кожному товарі' },
    from: 'maya',
    message: {
      en: 'For every product, show the name, the price, what it costs us, and how much we keep: the price minus the cost. Call that last column `margin`.',
      uk: 'Для кожного товару покажіть назву, ціну, скільки він коштує нам і скільки нам лишається: ціна мінус собівартість. Назвіть останню колонку `margin`.',
    },
    reply: {
      en: 'So that’s where the money is. Very useful!',
      uk: 'Ось де наші гроші. Дуже корисно!',
    },
    solution: 'SELECT name, price, cost, price - cost AS margin\nFROM products;',
    hints: [
      {
        en: 'SQL can do maths right in SELECT: `price - cost` works like a new column.',
        uk: 'SQL уміє рахувати прямо в SELECT: `price - cost` працює як нова колонка.',
      },
      {
        en: 'Give the calculated column its name with AS: `price - cost AS margin`.',
        uk: 'Дайте обчисленій колонці назву через AS: `price - cost AS margin`.',
      },
    ],
    check: { checkColumnNames: true },
  },
  {
    id: 'l1-categories',
    title: { en: 'What kinds of things we sell', uk: 'Що саме ми продаємо' },
    from: 'maya',
    message: {
      en: 'A reporter asked me what kinds of products we sell. Show me each category once, with no repeats.',
      uk: 'Журналістка спитала, які види товарів ми продаємо. Покажіть кожну категорію один раз, без повторів.',
    },
    reply: {
      en: 'Four categories. Easy to remember in an interview!',
      uk: 'Чотири категорії. Легко запам’ятати для інтерв’ю!',
    },
    solution: 'SELECT DISTINCT category\nFROM products;',
    hints: [
      {
        en: '`SELECT category FROM products` shows the category of every product, so each one repeats many times.',
        uk: '`SELECT category FROM products` покаже категорію кожного товару, тож кожна повториться багато разів.',
      },
      {
        en: 'DISTINCT right after SELECT keeps each value only once.',
        uk: 'DISTINCT одразу після SELECT залишає кожне значення лише один раз.',
      },
    ],
    check: { requires: ['DISTINCT'] },
  },
]
