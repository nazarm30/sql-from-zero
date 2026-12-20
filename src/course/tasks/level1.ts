import type { Task } from '../types'

/**
 * Level 1 · First day: the catalogue. Maya asks; only the products table is available.
 * One task of each kind so far; the level grows to 16 tasks with the course content.
 */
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
    id: 'l1-fix-comma',
    kind: 'fix',
    title: { en: 'One column short', uk: 'Бракує колонки' },
    from: 'maya',
    message: {
      en: "I tried writing my own query for names and prices, but I only get one column, and it's called price! It's in the editor. Can you fix it?",
      uk: 'Я спробувала сама написати запит для назв і цін, але бачу лише одну колонку, та ще й із назвою price! Він уже в редакторі. Можете його виправити?',
    },
    reply: {
      en: "A comma! I'd never have spotted that.",
      uk: 'Кома! Я б ніколи її не помітила.',
    },
    broken: 'SELECT name price\nFROM products;',
    solution: 'SELECT name, price\nFROM products;',
    hints: [
      {
        en: 'Run the query and look at the column name in the result. Where did `price` come from?',
        uk: 'Виконайте запит і подивіться на назву колонки в результаті. Звідки там узялося `price`?',
      },
      {
        en: 'Without a comma, SQL reads `price` as a new name for `name`, as if you wrote `name AS price`.',
        uk: 'Без коми SQL сприймає `price` як нову назву для `name`, ніби ви написали `name AS price`.',
      },
    ],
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
  {
    id: 'l1-predict-null',
    kind: 'predict',
    title: { en: 'Guess before you run', uk: 'Вгадайте, перш ніж виконати' },
    from: 'maya',
    message: {
      en: 'Quick game before lunch! Without running anything: how many rows do you think this query returns?',
      uk: 'Коротка гра перед обідом! Нічого не виконуючи, скажіть: скільки рядків, на вашу думку, поверне цей запит?',
    },
    reply: {
      en: "Ha, you got it! I'd have said two.",
      uk: 'Ха, вгадали! Я б сказала, що два.',
    },
    query: 'SELECT DISTINCT pet_safe\nFROM products;',
    question: { en: 'How many rows will it return?', uk: 'Скільки рядків він поверне?' },
    options: [
      {
        label: '2',
        why: {
          en: 'Plants have 0 or 1, but pots and the other products have no value at all, and DISTINCT counts that empty value, NULL, as one more.',
          uk: 'У рослин 0 або 1, але в горщиків та інших товарів значення немає взагалі, і DISTINCT рахує це порожнє значення, NULL, як ще одне.',
        },
      },
      {
        label: '3',
        why: {
          en: 'Yes: 0, 1 and NULL. Pots, care products and accessories have no pet_safe value, and DISTINCT treats that empty value as one more.',
          uk: 'Так: 0, 1 і NULL. У горщиків, засобів догляду й аксесуарів немає значення pet_safe, і DISTINCT вважає це порожнє значення ще одним.',
        },
      },
      {
        label: '30',
        why: {
          en: 'That would be without DISTINCT: one row per product. DISTINCT keeps each value once.',
          uk: 'Так було б без DISTINCT: по рядку на кожен товар. DISTINCT залишає кожне значення один раз.',
        },
      },
    ],
    answer: 1,
    verify: (result) => String(result.rows.length),
  },
  {
    id: 'l1-challenge-spring',
    kind: 'challenge',
    title: { en: 'Spring sale prices', uk: 'Весняні ціни' },
    from: 'maya',
    message: {
      en: "Spring is coming, and I'm planning a 20% sale. For every product, show its name, the sale price as `spring_price`, and what we'd still earn on it as `spring_margin`.",
      uk: 'Наближається весна, і я планую розпродаж зі знижкою 20%. Для кожного товару покажіть назву, ціну зі знижкою як `spring_price` і скільки ми все одно заробимо на ньому як `spring_margin`.',
    },
    reply: {
      en: "Good news: we still make money on everything. Let's do it!",
      uk: 'Добра новина: ми все одно заробляємо на кожному товарі. Робимо!',
    },
    solution:
      'SELECT name,\n       price * 0.8 AS spring_price,\n       price * 0.8 - cost AS spring_margin\nFROM products;',
    check: { checkColumnNames: true },
  },
]
