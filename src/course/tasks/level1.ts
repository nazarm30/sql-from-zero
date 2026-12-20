import type { Task } from '../types'

/**
 * Level 1 · First day: the catalogue. Maya asks; only the products table is available.
 * Lessons sit before tasks 1, 4, 9, 11 and 14; the last task is the level's Challenge.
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
    id: 'l1-light',
    title: { en: 'How much light?', uk: 'Скільки світла?' },
    from: 'maya',
    message: {
      en: 'A customer asked which of our plants like bright light. For now, just show every product’s name and how much light it needs.',
      uk: 'Покупчиня спитала, яким із наших рослин потрібне яскраве світло. Поки що просто покажіть назву кожного товару і скільки світла йому потрібно.',
    },
    reply: {
      en: 'Oh, the pots and tools have nothing in that column. Makes sense: they don’t need light!',
      uk: 'О, у горщиків та інструментів у цій колонці порожньо. Логічно: їм світло не потрібне!',
    },
    solution: 'SELECT name, light\nFROM products;',
    hints: [
      {
        en: 'Open the products table above to find the column about light.',
        uk: 'Відкрийте таблицю products угорі й знайдіть колонку про світло.',
      },
      {
        en: 'Two columns this time: `name` and `light`.',
        uk: 'Цього разу дві колонки: `name` і `light`.',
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
    id: 'l1-stock-value',
    title: { en: 'What our stock is worth', uk: 'Скільки коштують наші запаси' },
    from: 'maya',
    message: {
      en: 'Our accountant wants to know what our stock is worth. For every product, show its name and its price times its stock, as `stock_value`.',
      uk: 'Наша бухгалтерка хоче знати, скільки коштують наші запаси. Для кожного товару покажіть назву і ціну, помножену на запас, як `stock_value`.',
    },
    reply: {
      en: 'Thanks! I’ll send this straight to the accountant.',
      uk: 'Дякую! Одразу надішлю бухгалтерці.',
    },
    solution: 'SELECT name, price * stock AS stock_value\nFROM products;',
    hints: [
      {
        en: 'In a calculation, `*` multiplies: `price * stock`.',
        uk: 'В обчисленнях `*` множить: `price * stock`.',
      },
      {
        en: 'Name the new column with AS: `price * stock AS stock_value`.',
        uk: 'Назвіть нову колонку через AS: `price * stock AS stock_value`.',
      },
    ],
    check: { checkColumnNames: true },
  },
  {
    id: 'l1-spring-prices',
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
    hints: [
      {
        en: '20% off means paying 80% of the price: `price * 0.8`.',
        uk: 'Знижка 20% означає, що платять 80% ціни: `price * 0.8`.',
      },
      {
        en: 'For the margin, take the cost away from the sale price: `price * 0.8 - cost`. Name both new columns with AS.',
        uk: 'Для маржі відніміть собівартість від ціни зі знижкою: `price * 0.8 - cost`. Назвіть обидві нові колонки через AS.',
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
      en: 'Quick game before lunch! A reminder: every plant has 1 or 0 in `pet_safe`, and the other products have no value there at all. Without running anything: how many rows do you think this query returns?',
      uk: 'Коротка гра перед обідом! Нагадаю: у кожної рослини в `pet_safe` стоїть 1 або 0, а в інших товарів там немає значення взагалі. Нічого не виконуючи, скажіть: скільки рядків, на вашу думку, поверне цей запит?',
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
    id: 'l1-alphabetical',
    title: { en: 'An alphabetical price list', uk: 'Прайс-лист за абеткою' },
    from: 'maya',
    message: {
      en: 'I’m printing a price list for the market stall. Show each product’s name and price, in alphabetical order by name.',
      uk: 'Я друкую прайс-лист для ринку. Покажіть назву й ціну кожного товару в алфавітному порядку за назвою.',
    },
    reply: {
      en: 'Perfect. Customers will find things in a second.',
      uk: 'Чудово. Тепер покупці знайдуть усе за секунду.',
    },
    solution: 'SELECT name, price\nFROM products\nORDER BY name;',
    hints: [
      {
        en: 'Sorting goes at the end of the query: `ORDER BY` and a column.',
        uk: 'Сортування пишуть у кінці запиту: `ORDER BY` і колонка.',
      },
      {
        en: 'Text sorts from A to Z by default: `ORDER BY name`.',
        uk: 'Текст за замовчуванням сортується від A до Z: `ORDER BY name`.',
      },
    ],
    check: { orderMatters: true },
  },
  {
    id: 'l1-cheapest-first',
    title: { en: 'Cheapest first', uk: 'Спочатку найдешевші' },
    from: 'maya',
    message: {
      en: 'Students on a budget keep asking what’s cheapest. Show names and prices, cheapest first. When two prices are the same, sort those products by name.',
      uk: 'Студенти з обмеженим бюджетом постійно питають, що найдешевше. Покажіть назви й ціни, від найдешевших. Якщо ціни однакові, відсортуйте ці товари за назвою.',
    },
    reply: {
      en: 'The Echeveria wins at 6 dollars. I’ll tell the students!',
      uk: 'Перемагає ехеверія за 6 доларів. Скажу студентам!',
    },
    solution: 'SELECT name, price\nFROM products\nORDER BY price, name;',
    hints: [
      {
        en: 'Sort by price first: smallest first is the default.',
        uk: 'Спершу відсортуйте за ціною: від меншого до більшого — це порядок за замовчуванням.',
      },
      {
        en: 'Add a second column for ties, after a comma: `ORDER BY price, name`.',
        uk: 'Додайте другу колонку для однакових цін, через кому: `ORDER BY price, name`.',
      },
    ],
    check: { orderMatters: true },
  },
  {
    id: 'l1-most-stock',
    title: { en: 'What we have most of', uk: 'Чого в нас найбільше' },
    from: 'maya',
    message: {
      en: 'Which products fill the warehouse? Show each product’s name and stock, largest stock first. If two have the same stock, sort them by name.',
      uk: 'Які товари займають склад? Покажіть назву та запас кожного товару, від найбільшого запасу. Якщо запас однаковий, відсортуйте за назвою.',
    },
    reply: {
      en: '120 Echeverias! Maybe it’s time for a succulent sale.',
      uk: '120 ехеверій! Мабуть, час влаштувати розпродаж сукулентів.',
    },
    solution: 'SELECT name, stock\nFROM products\nORDER BY stock DESC, name;',
    hints: [
      {
        en: 'DESC after a column sorts it from largest to smallest.',
        uk: 'DESC після колонки сортує її від більшого до меншого.',
      },
      {
        en: 'Each column gets its own direction: `ORDER BY stock DESC, name`.',
        uk: 'Кожна колонка має власний напрямок: `ORDER BY stock DESC, name`.',
      },
    ],
    check: { orderMatters: true },
  },
  {
    id: 'l1-five-cheapest',
    title: { en: 'The five cheapest', uk: 'П’ять найдешевших' },
    from: 'maya',
    message: {
      en: 'For a “gifts under $12” corner at the stall, I need our five cheapest products: their names and prices.',
      uk: 'Для куточка «подарунки до $12» на ринку мені потрібні п’ять наших найдешевших товарів: їхні назви й ціни.',
    },
    reply: {
      en: 'All five are under $12. The gift corner is ready!',
      uk: 'Усі п’ять дешевші за $12. Подарунковий куточок готовий!',
    },
    solution: 'SELECT name, price\nFROM products\nORDER BY price\nLIMIT 5;',
    hints: [
      {
        en: 'Sort so the cheapest come first, then keep only the first rows.',
        uk: 'Відсортуйте так, щоб найдешевші були першими, а потім залиште лише перші рядки.',
      },
      {
        en: '`ORDER BY price LIMIT 5`: LIMIT always goes last.',
        uk: '`ORDER BY price LIMIT 5`: LIMIT завжди йде останнім.',
      },
    ],
    check: { requires: ['ORDER BY', 'LIMIT'] },
  },
  {
    id: 'l1-predict-limit',
    kind: 'predict',
    title: { en: 'Top of the list', uk: 'Перший у списку' },
    from: 'maya',
    message: {
      en: 'Quiz time again! Here are three of our products with their prices. Without running it: which one will this query return?',
      uk: 'Знову вікторина! Ось три наші товари з цінами. Не виконуючи запит, скажіть: який із них він поверне?',
    },
    reply: {
      en: 'The Bonsai kit. Funny, I don’t think we’ve ever sold one…',
      uk: 'Бонсай-набір. Смішно, здається, ми не продали жодного…',
    },
    query: 'SELECT name\nFROM products\nORDER BY price DESC\nLIMIT 1;',
    question: { en: 'Which product does it return?', uk: 'Який товар він поверне?' },
    options: [
      {
        label: 'Echeveria',
        detail: '$6',
        why: {
          en: 'That’s our cheapest product, so it would come first without DESC. DESC flips the order: the most expensive comes first.',
          uk: 'Це наш найдешевший товар: він був би першим без DESC. DESC перевертає порядок, тож першим іде найдорожчий.',
        },
      },
      {
        label: 'Bonsai Starter Kit',
        detail: '$89',
        why: {
          en: 'Yes: at $89 it’s our most expensive product, DESC puts it first, and LIMIT 1 keeps just that row.',
          uk: 'Так: за $89 це наш найдорожчий товар, DESC ставить його першим, а LIMIT 1 залишає лише цей рядок.',
        },
      },
      {
        label: 'Bird of Paradise',
        detail: '$58',
        why: {
          en: 'Close: it’s our most expensive plant, so it comes second. LIMIT 1 keeps only the first row, and the $89 Bonsai Starter Kit comes before it.',
          uk: 'Майже: це наша найдорожча рослина, тож вона друга. LIMIT 1 залишає лише перший рядок, а бонсай-набір за $89 іде перед нею.',
        },
      },
    ],
    answer: 1,
    verify: (result) => String(result.rows[0]?.[0]),
  },
  {
    id: 'l1-challenge-margin',
    kind: 'challenge',
    title: { en: 'Our best earners', uk: 'Наші найприбутковіші товари' },
    from: 'maya',
    message: {
      en: 'Last one for today: which 3 products earn us the most on each sale? Show their names and margins (price minus cost, called `margin`), biggest margin first.',
      uk: 'Останнє на сьогодні: які 3 товари приносять нам найбільше з кожного продажу? Покажіть їхні назви й маржу (ціна мінус собівартість, назва `margin`), від найбільшої.',
    },
    reply: {
      en: 'The Bonsai kit tops the list, if only someone would buy it! Great first day.',
      uk: 'Бонсай-набір на першому місці — якби ж хтось його купив! Чудовий перший день.',
    },
    solution: 'SELECT name, price - cost AS margin\nFROM products\nORDER BY margin DESC\nLIMIT 3;',
    check: { orderMatters: true, checkColumnNames: true },
  },
]
