import type { Lesson } from '../types'

/** Olena's lessons for Level 7 · Two channels, one business. */
export const level7Lessons: Lesson[] = [
  {
    id: 'l7-lesson-new-tables',
    title: { en: 'The stall and the newsletter', uk: 'Ятка і розсилка' },
    beforeTask: 1,
    steps: [
      {
        title: {
          en: 'Our second channel: the market stall gets its own table',
          uk: 'Наш другий канал продажів: ятка на ринку має власну таблицю',
        },
        text: {
          en: 'The Saturday market stall finally has its own table, `market_sales`: one row per product sold, with the date, the product, the quantity and the price paid. It looks a lot like `order_items`, but stall sales have no order and no customer: people pay at the stall and walk away with their plant.',
          uk: 'Суботня ятка на ринку нарешті має власну таблицю `market_sales`: по рядку на кожен проданий товар, з датою, товаром, кількістю й сплаченою ціною. Вона дуже схожа на `order_items`, але в продажів на ятці немає замовлення і клієнта: люди платять на місці й ідуть зі своєю рослиною.',
        },
        example: { sql: 'SELECT *\nFROM market_sales;', show: 'live', rows: 4 },
        check: {
          question: {
            en: 'Why doesn’t `market_sales` have a `customer_id`?',
            uk: 'Чому в `market_sales` немає `customer_id`?',
          },
          options: [
            {
              label: {
                en: 'People buy at the stall without an account',
                uk: 'Люди купують на ятці без облікового запису',
              },
            },
            {
              label: { en: 'Someone forgot to add it', uk: 'Хтось забув її додати' },
              why: {
                en: 'There’s simply nothing to store: stall customers don’t register.',
                uk: 'Зберігати просто нічого: покупці на ятці не реєструються.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right: a sale at the stall belongs to no registered customer.',
            uk: 'Правильно: продаж на ятці не належить жодному зареєстрованому клієнту.',
          },
          wrong: {
            en: 'Not quite. Stall buyers don’t have accounts, so there’s no customer to point to.',
            uk: 'Не зовсім. Покупці на ятці не мають облікових записів, тож вказувати нема на кого.',
          },
        },
      },
      {
        title: { en: 'The newsletter list', uk: 'Список розсилки' },
        text: {
          en: '`newsletter_subscribers` is just a list of emails and the day each person subscribed. Some subscribers are customers; others have never bought anything. It has no `customer_id`, so the only thing it shares with `customers` is the email, and that’s what we’ll use to compare the two lists.',
          uk: '`newsletter_subscribers` — це просто список email-адрес і день, коли кожна людина підписалася. Деякі підписники є клієнтами, інші ще нічого не купували. Колонки `customer_id` тут немає, тож єдине спільне з `customers` — email, і саме за ним ми порівнюватимемо ці два списки.',
        },
        example: { sql: 'SELECT *\nFROM newsletter_subscribers;', show: 'live', rows: 4 },
        check: {
          question: {
            en: 'Which column can connect subscribers to customers?',
            uk: 'Яка колонка може пов’язати підписників із клієнтами?',
          },
          options: [
            { label: 'email' },
            {
              label: 'subscribed_date',
              why: {
                en: 'Many people can subscribe on the same day, so a date can’t tell who is who.',
                uk: 'Багато людей можуть підписатися в один день, тож дата не скаже, хто є хто.',
              },
            },
            {
              label: 'customer_id',
              why: {
                en: 'newsletter_subscribers has no customer_id: subscribers don’t need an account.',
                uk: 'У newsletter_subscribers немає customer_id: підписникам не потрібен обліковий запис.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: the same email in both tables means the same person.',
            uk: 'Так: той самий email в обох таблицях означає ту саму людину.',
          },
          wrong: {
            en: 'Not quite. The email is the only column both tables have.',
            uk: 'Не зовсім. Email — єдина колонка, що є в обох таблицях.',
          },
        },
      },
    ],
  },

  {
    id: 'l7-lesson-union',
    title: { en: 'Stacking results with UNION', uk: 'Складаємо результати через UNION' },
    beforeTask: 3,
    steps: [
      {
        title: {
          en: 'Two results in one list: UNION ALL stacks rows',
          uk: 'Два результати в одному списку: UNION ALL складає рядки',
        },
        text: {
          en: 'A JOIN puts tables **side by side**. **UNION ALL** puts two results **one on top of the other**: first every row of the first query, then every row of the second. Use it when two tables hold the same kind of thing, like sales online and sales at the stall.',
          uk: 'JOIN ставить таблиці **поруч**. **UNION ALL** складає два результати **один на одного**: спершу всі рядки першого запиту, а потім усі рядки другого. Він потрібен, коли дві таблиці зберігають щось однакове, як-от продажі онлайн і продажі на ятці.',
        },
        syntax: {
          form: {
            en: 'SELECT column FROM table_a\nUNION ALL\nSELECT column FROM table_b;',
            uk: 'SELECT колонка FROM таблиця_а\nUNION ALL\nSELECT колонка FROM таблиця_б;',
          },
          parts: [
            {
              name: 'SELECT … FROM …',
              about: {
                en: 'Two complete queries, with the same number of columns.',
                uk: 'Два повноцінні запити з однаковою кількістю колонок.',
              },
            },
            {
              name: 'UNION',
              about: {
                en: 'Goes between the queries. The semicolon comes only at the very end.',
                uk: 'Стоїть між запитами. Крапка з комою — лише в самому кінці.',
              },
            },
            {
              name: 'ALL',
              about: {
                en: 'Keeps every row, repeats included. The next step shows what happens without it.',
                uk: 'Залишає всі рядки разом із повторами. Що буде без нього, покаже наступний крок.',
              },
              optional: true,
            },
          ],
        },
        example: {
          lead: {
            en: 'The products sold at the stall on 3 January, followed by the products in online order 1001. Press **Play** to see them come together:',
            uk: 'Товари, продані на ятці 3 січня, а за ними — товари з онлайн-замовлення 1001. Натисніть **Відтворити**, щоб побачити, як вони складаються:',
          },
          sql: "SELECT product_id FROM market_sales\nWHERE sale_date = '2026-01-03'\nUNION ALL\nSELECT product_id FROM order_items\nWHERE order_id = 1001;",
          show: 'live',
          demo: {
            kind: 'union',
            repeats: 'kept',
            column: 'product_id',
            first: { table: 'market_sales', values: [18, 29] },
            second: { table: 'order_items', values: [1, 16] },
            captions: [
              {
                en: 'Two queries, two results: the products sold at the stall, and the products in the online order.',
                uk: 'Два запити — два результати: товари, продані на ятці, і товари з онлайн-замовлення.',
              },
              {
                en: 'UNION ALL puts the second result under the first. It’s one list with one column now, and all 4 rows are there.',
                uk: 'UNION ALL ставить другий результат під першим. Тепер це один список з однією колонкою, і всі 4 рядки на місці.',
              },
            ],
          },
        },
        check: {
          question: {
            en: 'The first query returns 2 rows and the second 2 rows. How many does UNION ALL return?',
            uk: 'Перший запит повертає 2 рядки, другий — 2. Скільки поверне UNION ALL?',
          },
          options: [{ label: '2' }, { label: '4' }],
          answer: 1,
          right: {
            en: 'Yes: all the rows of both, one result under the other.',
            uk: 'Так: усі рядки обох запитів, один результат під іншим.',
          },
          wrong: {
            en: 'Not quite. UNION ALL keeps every row of both queries: 2 + 2.',
            uk: 'Не зовсім. UNION ALL залишає кожен рядок обох запитів: 2 + 2.',
          },
        },
      },
      {
        title: { en: 'UNION removes repeats', uk: 'UNION прибирає повтори' },
        text: {
          en: 'Without ALL, **UNION** stacks the results and then removes repeated rows, like DISTINCT does. 25 people are both customers and subscribers: UNION ALL would list their emails twice, but UNION lists each one once.\n\nSo use UNION for “who are they?” and UNION ALL when every row counts, as with sales: two identical sales are still two sales.',
          uk: 'Без ALL **UNION** складає результати, а потім прибирає повторювані рядки, як це робить DISTINCT. 25 людей є і клієнтами, і підписниками: UNION ALL показав би їхні адреси двічі, а UNION показує кожну один раз.\n\nТож UNION підходить для питання «хто це?», а UNION ALL — коли важливий кожен рядок, як у продажах: два однакові продажі — це все одно два продажі.',
        },
        example: {
          lead: {
            en: 'Press **Play** to see what happens to the repeats in two short lists. The result for all the emails is below.',
            uk: 'Натисніть **Відтворити**, щоб побачити, що стається з повторами у двох коротких списках. Нижче — результат для всіх адрес.',
          },
          sql: 'SELECT email FROM customers\nUNION\nSELECT email FROM newsletter_subscribers;',
          show: 'live',
          demo: {
            kind: 'union',
            repeats: 'removed',
            column: 'email',
            first: {
              table: 'customers',
              values: ['osmith@gmail.com', 'hbell@gmail.com', 'theo_t@gmail.com'],
            },
            second: {
              table: 'newsletter_subscribers',
              values: ['hbell@gmail.com', 'theo_t@gmail.com', 'aclark@gmail.com'],
            },
            captions: [
              {
                en: 'Three customers and three subscribers. Two of the emails are on both lists.',
                uk: 'Три клієнти й три підписники. Дві адреси є в обох списках.',
              },
              {
                en: 'First, the second result goes under the first, just as with UNION ALL. The two repeats are marked.',
                uk: 'Спершу другий результат стає під першим, як і з UNION ALL. Два повтори позначено.',
              },
              {
                en: 'Then UNION removes the repeats, so each email is listed once: 4 rows, not 6.',
                uk: 'Потім UNION прибирає повтори, тож кожна адреса є в списку один раз: 4 рядки, а не 6.',
              },
            ],
          },
          diagram: { join: 'union', left: 'customers', right: 'newsletter_subscribers' },
        },
        check: {
          question: {
            en: 'Someone is both a customer and a subscriber. How many times does UNION list their email?',
            uk: 'Людина є і клієнтом, і підписником. Скільки разів UNION покаже її email?',
          },
          options: [{ label: '1' }, { label: '2' }],
          answer: 0,
          right: {
            en: 'Yes: UNION keeps each row once.',
            uk: 'Так: UNION залишає кожен рядок один раз.',
          },
          wrong: {
            en: 'Not quite. That’s UNION ALL. UNION removes the repeat.',
            uk: 'Не зовсім. Так робить UNION ALL. UNION прибирає повтор.',
          },
        },
      },
      {
        title: {
          en: 'Same columns, names from the first',
          uk: 'Ті самі колонки, назви — з першого',
        },
        text: {
          en: "The two results must fit together like bricks. Both queries need the same number of columns, in the same order, with the same meaning. The column names come from the first query, so AS is needed only there.\n\nA text in quotes, like `'Online'`, fills a column with the same word in every row: a handy label that says where each row came from.",
          uk: "Два результати мають підходити один до одного, як цеглини. Обидва запити повинні мати однакову кількість колонок, у тому самому порядку й з тим самим змістом. Назви колонок беруться з першого запиту, тож AS потрібен лише там.\n\nТекст у лапках, як-от `'Online'`, заповнює колонку тим самим словом у кожному рядку: це зручна мітка, звідки цей рядок.",
        },
        example: {
          lead: {
            en: 'How many lines did each channel sell?',
            uk: 'Скільки рядків продажів у кожного каналу?',
          },
          sql: "SELECT 'Online' AS channel, COUNT(*) AS lines\nFROM order_items\nUNION ALL\nSELECT 'Market', COUNT(*)\nFROM market_sales;",
          show: 'live',
        },
        check: {
          question: {
            en: 'What is the second column of the result called?',
            uk: 'Як називається друга колонка результату?',
          },
          options: [
            { label: 'lines' },
            {
              label: 'COUNT(*)',
              why: {
                en: 'The second query’s column has no name of its own here; names come from the first query.',
                uk: 'Колонка другого запиту тут не має власної назви; назви беруться з першого запиту.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right: the first query names the columns.',
            uk: 'Правильно: назви колонкам дає перший запит.',
          },
          wrong: {
            en: 'Not quite. Column names come from the first query: lines.',
            uk: 'Не зовсім. Назви колонок беруться з першого запиту: lines.',
          },
        },
      },
    ],
  },

  {
    id: 'l7-lesson-intersect-except',
    title: { en: 'In both, or only in one', uk: 'В обох або лише в одному' },
    beforeTask: 7,
    steps: [
      {
        title: {
          en: 'Comparing two lists: INTERSECT keeps what’s in both',
          uk: 'Порівнюємо два списки: INTERSECT залишає те, що є в обох',
        },
        text: {
          en: 'UNION adds lists together. Its two relatives compare them. **INTERSECT** keeps only the rows that appear in **both** results, each one once. It’s written the same way: one query, the word INTERSECT, and another query with the same columns.',
          uk: 'UNION додає списки один до одного. Два його родичі їх порівнюють. **INTERSECT** залишає лише рядки, які є в **обох** результатах, кожен по одному разу. Пишеться він так само: один запит, слово INTERSECT і другий запит із такими самими колонками.',
        },
        example: {
          lead: {
            en: 'The products sold both at the stall and online:',
            uk: 'Товари, які продавали і на ятці, і онлайн:',
          },
          sql: 'SELECT product_id FROM market_sales\nINTERSECT\nSELECT product_id FROM order_items;',
          show: 'live',
          diagram: { join: 'intersect', left: 'market_sales', right: 'order_items' },
        },
        check: {
          question: {
            en: 'Product 4 sold at the stall and online; product 1 only online. Which one is in this result?',
            uk: 'Товар 4 продавали на ятці й онлайн, товар 1 — лише онлайн. Який із них є в цьому результаті?',
          },
          options: [
            { label: { en: 'Product 4', uk: 'Товар 4' } },
            {
              label: { en: 'Product 1', uk: 'Товар 1' },
              why: {
                en: 'Product 1 is missing from the stall’s results, so it isn’t in both.',
                uk: 'Товару 1 немає в результатах ятки, тож він не в обох.',
              },
            },
            {
              label: { en: 'Both', uk: 'Обидва' },
              why: {
                en: 'That would be UNION. INTERSECT needs a row in both results.',
                uk: 'Це був би UNION. INTERSECT потребує рядка в обох результатах.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: only product 4 is in both lists.',
            uk: 'Так: лише товар 4 є в обох списках.',
          },
          wrong: {
            en: 'Not quite. INTERSECT keeps what both results share: product 4.',
            uk: 'Не зовсім. INTERSECT залишає спільне для обох результатів: товар 4.',
          },
        },
      },
      {
        title: {
          en: 'EXCEPT: in the first, not the second',
          uk: 'EXCEPT: у першому, але не в другому',
        },
        text: {
          en: '**EXCEPT** keeps the rows of the first result that are **not** in the second. Read it as “all of these, but not those”. Here the order matters: `A EXCEPT B` and `B EXCEPT A` are different lists, so start with the list you want to keep.',
          uk: '**EXCEPT** залишає рядки першого результату, яких **немає** в другому. Читайте його як «усі ці, крім тих». Тут порядок важливий: `A EXCEPT B` і `B EXCEPT A` — різні списки, тож починайте зі списку, який хочете залишити.',
        },
        example: {
          lead: {
            en: 'All our plants, except the ones that were sold at the stall:',
            uk: 'Усі наші рослини, крім тих, які продавали на ятці:',
          },
          sql: "SELECT product_id FROM products\nWHERE category = 'Plants'\nEXCEPT\nSELECT product_id FROM market_sales;",
          show: 'live',
          diagram: { join: 'except', left: 'products', right: 'market_sales' },
        },
        check: {
          question: {
            en: 'Is `A EXCEPT B` the same as `B EXCEPT A`?',
            uk: 'Чи `A EXCEPT B` — те саме, що `B EXCEPT A`?',
          },
          options: [
            { label: { en: 'No', uk: 'Ні' } },
            {
              label: { en: 'Yes', uk: 'Так' },
              why: {
                en: 'EXCEPT keeps rows from the first query only, so swapping them changes the result.',
                uk: 'EXCEPT залишає рядки лише з першого запиту, тож якщо поміняти їх місцями, результат зміниться.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right: EXCEPT keeps rows from the first query only.',
            uk: 'Правильно: EXCEPT залишає рядки лише з першого запиту.',
          },
          wrong: {
            en: 'Not quite. The first query decides which rows can appear.',
            uk: 'Не зовсім. Перший запит визначає, які рядки можуть з’явитися.',
          },
        },
      },
    ],
  },

  {
    id: 'l7-lesson-combining',
    title: { en: 'Sorting and combining', uk: 'Сортуємо й поєднуємо' },
    beforeTask: 12,
    steps: [
      {
        title: {
          en: 'Bigger questions with UNION: each part is a full query',
          uk: 'Більші питання з UNION: кожна частина — повноцінний запит',
        },
        text: {
          en: 'Each query in a UNION is a complete query of its own, with its own JOIN, WHERE and GROUP BY. Write and test each part separately, and only then put UNION ALL between them.\n\nORDER BY is the exception: it sorts the whole combined result, so it comes just once, at the very end.',
          uk: 'Кожен запит в UNION — повноцінний, із власними JOIN, WHERE і GROUP BY. Напишіть і перевірте кожну частину окремо, а вже потім поставте між ними UNION ALL.\n\nВиняток — ORDER BY: він сортує весь поєднаний результат, тож стоїть лише один раз, у самому кінці.',
        },
        example: {
          lead: {
            en: 'Revenue per month for both channels. The online part leaves out cancelled orders:',
            uk: 'Виторг за місяцями для обох каналів. Онлайн-частина не враховує скасованих замовлень:',
          },
          sql: "SELECT 'Market' AS channel, SUBSTR(sale_date, 1, 7) AS month,\n       SUM(quantity * unit_price) AS revenue\nFROM market_sales\nGROUP BY month\nUNION ALL\nSELECT 'Online', SUBSTR(o.order_date, 1, 7),\n       ROUND(SUM(oi.quantity * oi.unit_price), 2)\nFROM order_items oi\nJOIN orders o ON o.order_id = oi.order_id\nWHERE o.status <> 'Cancelled'\nGROUP BY SUBSTR(o.order_date, 1, 7)\nORDER BY month, channel;",
          show: 'live',
        },
        check: {
          question: {
            en: 'Where does ORDER BY go in a query with UNION?',
            uk: 'Де стоїть ORDER BY у запиті з UNION?',
          },
          options: [
            {
              label: { en: 'Once, after the last query', uk: 'Один раз, після останнього запиту' },
            },
            {
              label: { en: 'In each query, before UNION', uk: 'У кожному запиті, перед UNION' },
              why: {
                en: 'The rows are sorted after stacking, so ORDER BY belongs to the whole result, at the end.',
                uk: 'Рядки сортуються після складання, тож ORDER BY належить усьому результату, у кінці.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: it sorts everything, once.',
            uk: 'Так: він сортує все, один раз.',
          },
          wrong: {
            en: 'Not quite. ORDER BY goes once, at the very end.',
            uk: 'Не зовсім. ORDER BY стоїть один раз, у самому кінці.',
          },
        },
      },
      {
        title: { en: 'JOIN or UNION?', uk: 'JOIN чи UNION?' },
        text: {
          en: 'Both combine data, but in different directions. A JOIN makes rows **wider**: it adds columns from another table, like a customer’s name next to an order. A UNION makes the result **longer**: it adds more rows of the same kind, like stall sales under online sales.',
          uk: 'Обидва поєднують дані, але в різних напрямках. JOIN робить рядки **ширшими**: додає колонки з іншої таблиці, наприклад ім’я клієнта поруч із замовленням. UNION робить результат **довшим**: додає ще рядки того самого виду, наприклад продажі на ятці під онлайн-продажами.',
        },
        example: {
          lead: {
            en: 'A UNION example, and how it differs from a JOIN:',
            uk: 'Приклад UNION і чим він відрізняється від JOIN:',
          },
          sql: "SELECT 'Online' AS channel, COUNT(*) AS lines FROM order_items\nUNION ALL\nSELECT 'Market', COUNT(*) FROM market_sales;",
          show: {
            columns: [{ label: '' }, { label: 'JOIN', code: true }, { label: 'UNION', code: true }],
            rows: [
              {
                cells: [
                  { en: 'Puts results', uk: 'Ставить результати' },
                  { en: 'side by side', uk: 'поруч' },
                  { en: 'one on top of the other', uk: 'один на одного' },
                ],
              },
              {
                cells: [
                  { en: 'The result gets', uk: 'Результат отримує' },
                  { en: 'more columns', uk: 'більше колонок' },
                  { en: 'more rows', uk: 'більше рядків' },
                ],
              },
              {
                cells: [
                  { en: 'Use it for', uk: 'Для чого' },
                  { en: 'details from another table', uk: 'подробиці з іншої таблиці' },
                  {
                    en: 'the same kind of rows from two places',
                    uk: 'однакові рядки з двох місць',
                  },
                ],
                highlight: true,
              },
            ],
          },
        },
        check: {
          question: {
            en: 'Maya wants online and stall revenue in one list, one row per channel. JOIN or UNION ALL?',
            uk: 'Мая хоче бачити виторг онлайн і на ятці в одному списку, по рядку на канал. JOIN чи UNION ALL?',
          },
          options: [
            { label: 'UNION ALL' },
            {
              label: 'JOIN',
              why: {
                en: 'A JOIN would put the two totals side by side in one row. One row per channel means stacking.',
                uk: 'JOIN поставив би дві суми поруч в одному рядку. Рядок на канал — це складання.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right: two results of the same shape, stacked.',
            uk: 'Правильно: два результати однакової форми, складені разом.',
          },
          wrong: {
            en: 'Not quite. One row per channel means stacking results: UNION ALL.',
            uk: 'Не зовсім. Рядок на канал означає складання результатів: UNION ALL.',
          },
        },
      },
    ],
  },
]
