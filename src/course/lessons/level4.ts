import type { Lesson } from '../types'

const yes = { mark: 'yes' } as const
const no = { mark: 'no' } as const

/** Olena's lessons for Level 4 · The Monday report. */
export const level4Lessons: Lesson[] = [
  {
    id: 'l4-lesson-having',
    title: { en: 'Filtering groups with HAVING', uk: 'Фільтруємо групи за допомогою HAVING' },
    beforeTask: 1,
    steps: [
      {
        title: { en: 'WHERE can’t count', uk: 'WHERE не вміє рахувати' },
        text: {
          en: 'Maya wants only the statuses with more than 10 orders. WHERE can’t do it: it looks at one row at a time, before anything is grouped or counted. So `WHERE COUNT(*) > 10` stops with an error, “misuse of aggregate”.',
          uk: 'Мая хоче бачити лише статуси, у яких понад 10 замовлень. WHERE з цим не впорається: він дивиться на один рядок за раз, ще до будь-якого групування й підрахунку. Тож `WHERE COUNT(*) > 10` зупиниться з помилкою «misuse of aggregate».',
        },
        check: {
          question: {
            en: 'Why can’t WHERE use `COUNT(*)`?',
            uk: 'Чому WHERE не може використати `COUNT(*)`?',
          },
          options: [
            {
              label: {
                en: 'WHERE works on rows, before they are grouped and counted',
                uk: 'WHERE працює з рядками ще до того, як їх згрупують і порахують',
              },
            },
            {
              label: { en: 'COUNT only works in SELECT', uk: 'COUNT працює лише в SELECT' },
              why: {
                en: 'COUNT also works in HAVING and ORDER BY. The problem is when WHERE runs.',
                uk: 'COUNT працює і в HAVING, і в ORDER BY. Проблема в тому, коли виконується WHERE.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right: when WHERE runs, there are no counts yet.',
            uk: 'Правильно: коли виконується WHERE, підрахунків ще немає.',
          },
          wrong: {
            en: 'Not quite. WHERE runs before anything is counted.',
            uk: 'Не зовсім. WHERE виконується ще до будь-якого підрахунку.',
          },
        },
      },
      {
        title: { en: 'HAVING filters groups', uk: 'HAVING фільтрує групи' },
        text: {
          en: '**HAVING** goes right after GROUP BY. It checks each group after counting and keeps the groups where the condition is true. Shipped, with only 6 orders, drops out.',
          uk: '**HAVING** стоїть одразу після GROUP BY. Він перевіряє кожну групу після підрахунку й залишає ті, для яких умова справджується. Shipped, де лише 6 замовлень, випадає.',
        },
        example: {
          sql: 'SELECT status, COUNT(*) AS orders\nFROM orders\nGROUP BY status\nHAVING COUNT(*) > 10;',
          show: 'live',
        },
        check: {
          question: {
            en: 'What does `HAVING COUNT(*) > 10` keep?',
            uk: 'Що залишає `HAVING COUNT(*) > 10`?',
          },
          options: [
            {
              label: { en: 'Groups with more than 10 rows', uk: 'Групи, у яких понад 10 рядків' },
            },
            {
              label: { en: 'The first 10 groups', uk: 'Перші 10 груп' },
              why: {
                en: 'That would be LIMIT. HAVING checks a condition on each group.',
                uk: 'Це був би LIMIT. HAVING перевіряє умову для кожної групи.',
              },
            },
            {
              label: { en: 'Rows with a value above 10', uk: 'Рядки зі значенням понад 10' },
              why: {
                en: 'HAVING works on whole groups, and COUNT(*) is the number of rows in each.',
                uk: 'HAVING працює з цілими групами, а COUNT(*) — це кількість рядків у кожній.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: groups that counted more than 10 rows.',
            uk: 'Так: групи, у яких нарахували понад 10 рядків.',
          },
          wrong: {
            en: 'Not quite. HAVING keeps the groups whose count is above 10.',
            uk: 'Не зовсім. HAVING залишає групи, у яких кількість понад 10.',
          },
        },
      },
      {
        title: { en: 'Any aggregate will do', uk: 'Підходить будь-яка агрегатна функція' },
        text: {
          en: 'HAVING can use any aggregate, even one that isn’t in SELECT. Here are the categories whose most expensive product costs more than $50. In SQLite you can also use a column’s AS name, like `HAVING orders > 10`.',
          uk: 'HAVING може використати будь-яку агрегатну функцію, навіть ту, якої немає в SELECT. Ось категорії, у яких найдорожчий товар коштує понад $50. У SQLite можна також використати назву колонки з AS, наприклад `HAVING orders > 10`.',
        },
        example: {
          sql: 'SELECT category, COUNT(*) AS products\nFROM products\nGROUP BY category\nHAVING MAX(price) > 50;',
          show: 'live',
        },
        check: {
          question: {
            en: 'Which keeps the categories whose average price is under $15?',
            uk: 'Що залишить категорії із середньою ціною до $15?',
          },
          options: [
            { label: 'HAVING AVG(price) < 15' },
            {
              label: 'WHERE AVG(price) < 15',
              why: {
                en: 'WHERE can’t use aggregates: it runs before the averages exist.',
                uk: 'WHERE не може використовувати агрегатні функції: він виконується до того, як з’являться середні.',
              },
            },
            {
              label: 'HAVING price < 15',
              why: {
                en: 'A group has many prices. HAVING needs one value per group, like AVG(price).',
                uk: 'У групі багато цін. HAVING потрібне одне значення на групу, наприклад AVG(price).',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: one average per category, checked after grouping.',
            uk: 'Так: одне середнє на категорію, перевірене після групування.',
          },
          wrong: {
            en: 'Not quite. Use HAVING with an aggregate: `HAVING AVG(price) < 15`.',
            uk: 'Не зовсім. Використайте HAVING з агрегатною функцією: `HAVING AVG(price) < 15`.',
          },
        },
      },
    ],
  },

  {
    id: 'l4-lesson-where-having',
    title: { en: 'WHERE or HAVING?', uk: 'WHERE чи HAVING?' },
    beforeTask: 5,
    steps: [
      {
        title: { en: 'Rows first, then groups', uk: 'Спершу рядки, потім групи' },
        text: {
          en: 'A query can have both. **WHERE** filters single rows before grouping; **HAVING** filters whole groups after it. A fact about one order, like its status, goes in WHERE. A fact about a group, like how many orders it has, goes in HAVING.',
          uk: 'У запиті можуть бути обидва. **WHERE** фільтрує окремі рядки до групування, **HAVING** — цілі групи після нього. Факт про одне замовлення, наприклад його статус, іде у WHERE. Факт про групу, наприклад скільки в ній замовлень, іде в HAVING.',
        },
        example: {
          sql: "SELECT customer_id, COUNT(*) AS orders\nFROM orders\nWHERE status = 'Delivered'\nGROUP BY customer_id\nHAVING COUNT(*) >= 8;",
          show: {
            columns: [
              { label: '' },
              { label: 'WHERE', code: true },
              { label: 'HAVING', code: true },
            ],
            rows: [
              {
                cells: [
                  { en: 'Filters', uk: 'Фільтрує' },
                  { en: 'rows', uk: 'рядки' },
                  { en: 'groups', uk: 'групи' },
                ],
              },
              {
                cells: [
                  { en: 'Runs', uk: 'Виконується' },
                  { en: 'before GROUP BY', uk: 'до GROUP BY' },
                  { en: 'after GROUP BY', uk: 'після GROUP BY' },
                ],
              },
              {
                cells: [
                  { en: 'Can use COUNT, SUM, AVG…', uk: 'Може використати COUNT, SUM, AVG…' },
                  no,
                  yes,
                ],
                highlight: true,
              },
            ],
          },
        },
        check: {
          question: {
            en: 'Maya wants the categories with more than 3 products under $20. Where does `price < 20` go?',
            uk: 'Мая хоче бачити категорії, у яких понад 3 товари дешевші за $20. Куди піде `price < 20`?',
          },
          options: [
            { label: 'WHERE' },
            {
              label: 'HAVING',
              why: {
                en: 'The price belongs to one product, a single row. Rows are filtered with WHERE, before grouping. `COUNT(*) > 3` goes in HAVING.',
                uk: 'Ціна належить одному товару, тобто рядку. Рядки фільтрує WHERE, до групування. А `COUNT(*) > 3` іде в HAVING.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right. And `COUNT(*) > 3` goes in HAVING.',
            uk: 'Правильно. А `COUNT(*) > 3` іде в HAVING.',
          },
          wrong: {
            en: 'Not quite. A product’s price is a fact about one row, so it goes in WHERE.',
            uk: 'Не зовсім. Ціна товару — це факт про один рядок, тож вона йде у WHERE.',
          },
        },
      },
      {
        title: { en: 'Both in one query', uk: 'Обидва в одному запиті' },
        text: {
          en: 'Here WHERE first keeps only the delivered orders. Then GROUP BY counts them per customer, and HAVING keeps the customers with 8 or more.',
          uk: 'Тут WHERE спершу залишає лише доставлені замовлення. Потім GROUP BY рахує їх для кожного клієнта, а HAVING залишає клієнтів, у яких їх 8 або більше.',
        },
        example: {
          sql: "SELECT customer_id, COUNT(*) AS orders\nFROM orders\nWHERE status = 'Delivered'\nGROUP BY customer_id\nHAVING COUNT(*) >= 8;",
          show: 'live',
        },
        check: {
          question: {
            en: 'Which part of this query runs first?',
            uk: 'Яка частина цього запиту виконується першою?',
          },
          options: [
            { label: "WHERE status = 'Delivered'" },
            {
              label: 'HAVING COUNT(*) >= 8',
              why: {
                en: 'HAVING needs the counts, so it waits until the rows are filtered and grouped.',
                uk: 'HAVING потрібні підрахунки, тож він чекає, поки рядки відфільтрують і згрупують.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: rows are filtered before they are grouped and counted.',
            uk: 'Так: рядки фільтруються до того, як їх згрупують і порахують.',
          },
          wrong: {
            en: 'Not quite. WHERE runs first, HAVING after grouping.',
            uk: 'Не зовсім. WHERE виконується першим, HAVING — після групування.',
          },
        },
      },
    ],
  },

  {
    id: 'l4-lesson-order',
    title: { en: 'The order the database works in', uk: 'Порядок, у якому працює база даних' },
    beforeTask: 9,
    steps: [
      {
        title: {
          en: 'Written order isn’t working order',
          uk: 'Порядок запису — не порядок виконання',
        },
        text: {
          en: 'You write SELECT first, but the database gets to it almost last. It starts with the table, filters rows, makes groups, filters groups, and only then works out the columns, sorts them and cuts the list.',
          uk: 'SELECT ви пишете першим, але база даних доходить до нього майже наприкінці. Вона починає з таблиці, фільтрує рядки, утворює групи, фільтрує групи, і лише тоді обчислює колонки, сортує їх і обрізає список.',
        },
        example: {
          sql: "SELECT customer_id, COUNT(*) AS orders\nFROM orders\nWHERE status <> 'Cancelled'\nGROUP BY customer_id\nHAVING COUNT(*) >= 7\nORDER BY orders DESC\nLIMIT 3;",
          show: {
            columns: [
              { label: { en: 'Step', uk: 'Крок' } },
              { label: { en: 'Part', uk: 'Частина' }, codeCells: true },
              { label: { en: 'What happens', uk: 'Що відбувається' } },
            ],
            rows: [
              { cells: ['1', 'FROM', { en: 'take the table', uk: 'беремо таблицю' }] },
              {
                cells: ['2', 'WHERE', { en: 'keep matching rows', uk: 'залишаємо потрібні рядки' }],
              },
              { cells: ['3', 'GROUP BY', { en: 'make groups', uk: 'утворюємо групи' }] },
              {
                cells: [
                  '4',
                  'HAVING',
                  { en: 'keep matching groups', uk: 'залишаємо потрібні групи' },
                ],
              },
              {
                cells: ['5', 'SELECT', { en: 'work out the columns', uk: 'обчислюємо колонки' }],
                highlight: true,
              },
              { cells: ['6', 'ORDER BY', { en: 'sort', uk: 'сортуємо' }] },
              { cells: ['7', 'LIMIT', { en: 'keep the first rows', uk: 'залишаємо перші рядки' }] },
            ],
          },
        },
        check: {
          question: {
            en: 'What does the database do right after GROUP BY?',
            uk: 'Що база даних робить одразу після GROUP BY?',
          },
          options: [
            { label: 'HAVING' },
            {
              label: 'SELECT',
              why: {
                en: 'SELECT comes one step later, once HAVING has filtered the groups.',
                uk: 'SELECT іде на крок пізніше, коли HAVING уже відфільтрував групи.',
              },
            },
            {
              label: 'WHERE',
              why: {
                en: 'WHERE has already run: it filters rows before they are grouped.',
                uk: 'WHERE уже виконався: він фільтрує рядки до групування.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: groups are made, then HAVING filters them.',
            uk: 'Так: утворюються групи, а потім HAVING їх фільтрує.',
          },
          wrong: {
            en: 'Not quite. After GROUP BY comes HAVING.',
            uk: 'Не зовсім. Після GROUP BY іде HAVING.',
          },
        },
      },
      {
        title: { en: 'Why it matters: names made with AS', uk: 'Чому це важливо: назви з AS' },
        text: {
          en: 'SELECT runs before ORDER BY, so ORDER BY can always use a name you made with AS. WHERE runs before SELECT, so in most databases it can’t: the name doesn’t exist yet. SQLite is forgiving there, but repeating the calculation, as here, works everywhere.',
          uk: 'SELECT виконується перед ORDER BY, тож ORDER BY завжди може використати назву, створену через AS. WHERE виконується перед SELECT, тож у більшості баз даних він цього не може: назви ще не існує. SQLite тут поблажливий, але повторити обчислення, як тут, можна будь-де.',
        },
        example: {
          sql: 'SELECT name, price - cost AS margin\nFROM products\nWHERE price - cost > 25\nORDER BY margin DESC;',
          show: 'live',
        },
        check: {
          question: {
            en: 'Why can ORDER BY use `margin` here?',
            uk: 'Чому ORDER BY тут може використати `margin`?',
          },
          options: [
            {
              label: {
                en: 'ORDER BY runs after SELECT, where margin is made',
                uk: 'ORDER BY виконується після SELECT, де створюється margin',
              },
            },
            {
              label: {
                en: 'margin is a column of the products table',
                uk: 'margin — колонка таблиці products',
              },
              why: {
                en: 'There’s no such column: AS creates it in SELECT, just for this result.',
                uk: 'Такої колонки немає: AS створює її в SELECT лише для цього результату.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right: by the time ORDER BY runs, the name exists.',
            uk: 'Правильно: коли виконується ORDER BY, назва вже існує.',
          },
          wrong: {
            en: 'Not quite. AS makes margin in SELECT, which runs before ORDER BY.',
            uk: 'Не зовсім. AS створює margin у SELECT, який виконується перед ORDER BY.',
          },
        },
      },
    ],
  },

  {
    id: 'l4-lesson-cancelled',
    title: { en: 'The cancelled-orders rule', uk: 'Правило скасованих замовлень' },
    beforeTask: 11,
    steps: [
      {
        title: { en: 'Cancelled orders don’t count', uk: 'Скасовані замовлення не рахуються' },
        text: {
          en: "Maya has one rule for every report: cancelled orders don’t count. They were never delivered and never paid for. So whenever you count orders for a report, start with `WHERE status <> 'Cancelled'`.",
          uk: "У Маї одне правило для кожного звіту: скасовані замовлення не рахуються. Їх так і не доставили й не оплатили. Тож щоразу, коли рахуєте замовлення для звіту, починайте з `WHERE status <> 'Cancelled'`.",
        },
        example: {
          sql: "SELECT COUNT(*) AS orders\nFROM orders\nWHERE status <> 'Cancelled';",
          show: 'live',
        },
        check: {
          question: {
            en: "Which orders does `status <> 'Cancelled'` keep?",
            uk: "Які замовлення залишає `status <> 'Cancelled'`?",
          },
          options: [
            {
              label: {
                en: 'Delivered, shipped and returned ones',
                uk: 'Доставлені, відправлені й повернені',
              },
            },
            {
              label: { en: 'Only the delivered ones', uk: 'Лише доставлені' },
              why: {
                en: 'Shipped and returned orders stay too. Only the cancelled ones go.',
                uk: 'Відправлені й повернені теж залишаються. Відкидаються лише скасовані.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: everything except the cancelled ones.',
            uk: 'Так: усе, крім скасованих.',
          },
          wrong: {
            en: 'Not quite. `<>` means “not equal”, so only cancelled orders are left out.',
            uk: 'Не зовсім. `<>` означає «не дорівнює», тож відкидаються лише скасовані.',
          },
        },
      },
      {
        title: { en: 'It changes the numbers', uk: 'Це змінює цифри' },
        text: {
          en: 'Look at May. 65 orders were placed, but 3 were cancelled, so the report should say 62. Small differences like this add up over a season.',
          uk: 'Подивіться на травень. Зробили 65 замовлень, але 3 скасували, тож у звіті має бути 62. Такі невеликі різниці накопичуються за сезон.',
        },
        example: {
          sql: "SELECT status, COUNT(*) AS orders\nFROM orders\nWHERE order_date BETWEEN '2026-05-01' AND '2026-05-31'\nGROUP BY status;",
          show: 'live',
        },
        check: {
          question: {
            en: 'How many May orders count for Maya’s report?',
            uk: 'Скільки травневих замовлень іде у звіт Маї?',
          },
          options: [{ label: '65' }, { label: '62' }, { label: '58' }],
          answer: 1,
          right: {
            en: 'Yes: 58 delivered plus 4 returned. Only the 3 cancelled ones are left out.',
            uk: 'Так: 58 доставлених плюс 4 повернені. Відкидаються лише 3 скасовані.',
          },
          wrong: {
            en: 'Not quite. Leave out only the cancelled ones: 58 + 4 = 62.',
            uk: 'Не зовсім. Відкиньте лише скасовані: 58 + 4 = 62.',
          },
        },
      },
    ],
  },
]
