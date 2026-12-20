import type { Lesson } from '../types'

/** Olena's lessons for Level 3 · Counting the orders. */
export const level3Lessons: Lesson[] = [
  {
    id: 'l3-lesson-count',
    title: { en: 'Counting rows with COUNT', uk: 'Рахуємо рядки за допомогою COUNT' },
    beforeTask: 1,
    steps: [
      {
        title: { en: 'A new table: orders', uk: 'Нова таблиця: orders' },
        text: {
          en: 'The orders have arrived: 240 online orders from January to June 2026. Each row is one order: who placed it (`customer_id`), when, its status, a promo code if one was used, the shipping cost and the delivery rating. Order numbers start at 1001, so you won’t mix them up with customer numbers.',
          uk: 'Надійшли замовлення: 240 онлайн-замовлень із січня по червень 2026 року. Кожен рядок — одне замовлення: хто його зробив (`customer_id`), коли, його статус, промокод, якщо його використали, вартість доставки й оцінка доставки. Номери замовлень починаються з 1001, тож ви не сплутаєте їх із номерами клієнтів.',
        },
        example: { sql: 'SELECT *\nFROM orders;', show: 'live', rows: 4 },
        check: {
          question: {
            en: 'Which column tells you who placed an order?',
            uk: 'Яка колонка показує, хто зробив замовлення?',
          },
          options: [
            { label: 'customer_id' },
            {
              label: 'order_id',
              why: {
                en: 'That’s the order’s own number. The customer’s number is in `customer_id`.',
                uk: 'Це власний номер замовлення. Номер клієнта — у `customer_id`.',
              },
            },
            {
              label: 'status',
              why: {
                en: 'Status says what happened to the order: delivered, shipped, returned or cancelled.',
                uk: 'Статус показує, що сталося із замовленням: доставлене, відправлене, повернене чи скасоване.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: `customer_id` points to a row in the customers table.',
            uk: 'Так: `customer_id` вказує на рядок у таблиці customers.',
          },
          wrong: {
            en: 'Not quite. Look for the column with “customer” in its name.',
            uk: 'Не зовсім. Шукайте колонку зі словом «customer» у назві.',
          },
        },
      },
      {
        title: { en: 'COUNT(*) counts rows', uk: 'COUNT(*) рахує рядки' },
        text: {
          en: 'Until now each result had a row for every row it kept. `COUNT(*)` is different: it squeezes the rows into a single number, how many there are.',
          uk: 'Досі в кожному результаті було по рядку на кожен залишений рядок. `COUNT(*)` працює інакше: він стискає рядки в одне число — скільки їх.',
        },
        example: { sql: 'SELECT COUNT(*)\nFROM orders;', show: 'live' },
        check: {
          question: {
            en: 'How many rows does a query with just `COUNT(*)` return?',
            uk: 'Скільки рядків повертає запит, у якому є лише `COUNT(*)`?',
          },
          options: [{ label: '1' }, { label: '240' }],
          answer: 0,
          right: {
            en: 'Yes: one row, holding the number 240.',
            uk: 'Так: один рядок, у якому число 240.',
          },
          wrong: {
            en: 'Not quite. 240 is the number inside; the result itself is one row.',
            uk: 'Не зовсім. 240 — це число всередині, а сам результат — один рядок.',
          },
        },
      },
      {
        title: { en: 'Count only some rows', uk: 'Рахуємо лише частину рядків' },
        text: {
          en: 'Add WHERE, and `COUNT(*)` counts only the rows that are left. AS gives the number a clear name.',
          uk: 'Додайте WHERE, і `COUNT(*)` порахує лише ті рядки, що залишилися. AS дає числу зрозумілу назву.',
        },
        example: {
          sql: "SELECT COUNT(*) AS delivered\nFROM orders\nWHERE status = 'Delivered';",
          show: 'live',
        },
        check: {
          question: {
            en: 'In what order does the database work here?',
            uk: 'У якому порядку тут працює база даних?',
          },
          options: [
            {
              label: {
                en: 'It picks the delivered orders, then counts them',
                uk: 'Вибирає доставлені замовлення, а потім рахує їх',
              },
            },
            {
              label: {
                en: 'It counts all the orders, then picks the delivered ones',
                uk: 'Рахує всі замовлення, а потім вибирає доставлені',
              },
              why: {
                en: 'After counting there’s just one number left, nothing to pick from. WHERE comes first.',
                uk: 'Після підрахунку лишається одне число, вибирати вже нема з чого. WHERE іде першим.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right: WHERE filters the rows, then COUNT counts what’s left.',
            uk: 'Правильно: WHERE фільтрує рядки, а COUNT рахує те, що лишилося.',
          },
          wrong: {
            en: 'Not quite. WHERE filters first, then COUNT counts.',
            uk: 'Не зовсім. Спершу WHERE фільтрує, а потім COUNT рахує.',
          },
        },
      },
    ],
  },

  {
    id: 'l3-lesson-count-values',
    title: {
      en: 'Counting values: COUNT(column) and DISTINCT',
      uk: 'Рахуємо значення: COUNT(колонка) і DISTINCT',
    },
    beforeTask: 4,
    steps: [
      {
        title: { en: 'COUNT(column) skips NULL', uk: 'COUNT(колонка) пропускає NULL' },
        text: {
          en: 'Put a column inside COUNT, and it counts only the rows where that column has a value. 88 orders were never rated, so `COUNT(rating)` gives 152, while `COUNT(*)` gives 240.',
          uk: 'Поставте колонку всередину COUNT, і він порахує лише рядки, де в цій колонці є значення. 88 замовлень так і не оцінили, тож `COUNT(rating)` дає 152, а `COUNT(*)` — 240.',
        },
        example: {
          sql: 'SELECT COUNT(*) AS all_orders, COUNT(rating) AS rated\nFROM orders;',
          show: 'live',
        },
        check: {
          question: {
            en: 'What does `COUNT(promo_code)` count?',
            uk: 'Що рахує `COUNT(promo_code)`?',
          },
          options: [
            {
              label: {
                en: 'The orders that used a promo code',
                uk: 'Замовлення, у яких використали промокод',
              },
            },
            {
              label: { en: 'All the orders', uk: 'Усі замовлення' },
              why: {
                en: 'That’s COUNT(*). With a column inside, empty values are skipped.',
                uk: 'Це COUNT(*). Якщо всередині колонка, порожні значення пропускаються.',
              },
            },
            {
              label: { en: 'The different promo codes', uk: 'Різні промокоди' },
              why: {
                en: 'That would be COUNT(DISTINCT promo_code). It’s coming up next.',
                uk: 'Це був би COUNT(DISTINCT promo_code). Про нього — далі.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: every order that has something in `promo_code`.',
            uk: 'Так: кожне замовлення, у якого щось є в `promo_code`.',
          },
          wrong: {
            en: 'Not quite. It counts the rows where `promo_code` isn’t NULL.',
            uk: 'Не зовсім. Він рахує рядки, де `promo_code` не NULL.',
          },
        },
      },
      {
        title: {
          en: 'COUNT(DISTINCT …) counts different values',
          uk: 'COUNT(DISTINCT …) рахує різні значення',
        },
        text: {
          en: 'Many customers order more than once. `COUNT(DISTINCT customer_id)` counts each customer once, however many orders they placed.',
          uk: 'Багато клієнтів замовляють не раз. `COUNT(DISTINCT customer_id)` рахує кожного клієнта один раз, хоч би скільки замовлень він зробив.',
        },
        example: {
          sql: 'SELECT COUNT(DISTINCT customer_id) AS customers\nFROM orders;',
          show: 'live',
        },
        check: {
          question: {
            en: 'A customer places 3 orders. How much do they add to `COUNT(DISTINCT customer_id)`?',
            uk: 'Клієнт зробив 3 замовлення. Скільки він додає до `COUNT(DISTINCT customer_id)`?',
          },
          options: [{ label: '1' }, { label: '3' }],
          answer: 0,
          right: {
            en: 'Yes: one customer, counted once.',
            uk: 'Так: один клієнт, порахований один раз.',
          },
          wrong: {
            en: 'Not quite. DISTINCT counts each customer once. COUNT(customer_id) would give 3.',
            uk: 'Не зовсім. DISTINCT рахує кожного клієнта один раз. COUNT(customer_id) дав би 3.',
          },
        },
      },
    ],
  },

  {
    id: 'l3-lesson-sum-avg',
    title: { en: 'Adding up: SUM, AVG, MIN, MAX', uk: 'Підсумовуємо: SUM, AVG, MIN, MAX' },
    beforeTask: 8,
    steps: [
      {
        title: { en: 'Four more aggregates', uk: 'Ще чотири агрегатні функції' },
        text: {
          en: 'COUNT has four relatives. Like COUNT, each one turns many rows into one value. Here they work on the products table.',
          uk: 'У COUNT є чотири родичі. Як і COUNT, кожна з них перетворює багато рядків на одне значення. Тут вони працюють із таблицею products.',
        },
        example: {
          sql: 'SELECT SUM(stock), AVG(price), MIN(price), MAX(price)\nFROM products;',
          show: {
            columns: [
              { label: { en: 'Function', uk: 'Функція' }, codeCells: true },
              { label: { en: 'Gives', uk: 'Дає' } },
              { label: { en: 'Here', uk: 'Тут' } },
            ],
            rows: [
              { cells: ['SUM(stock)', { en: 'the total', uk: 'суму' }, '964'] },
              { cells: ['AVG(price)', { en: 'the average', uk: 'середнє' }, '24.08'] },
              {
                cells: ['MIN(price)', { en: 'the smallest value', uk: 'найменше значення' }, '6.0'],
              },
              {
                cells: [
                  'MAX(price)',
                  { en: 'the largest value', uk: 'найбільше значення' },
                  '89.0',
                ],
              },
            ],
          },
        },
        check: {
          question: {
            en: 'Which gives the total shipping we have charged?',
            uk: 'Що дасть загальну суму, яку ми взяли за доставку?',
          },
          options: [
            { label: 'SUM(shipping_cost)' },
            {
              label: 'MAX(shipping_cost)',
              why: {
                en: 'That’s the highest shipping cost on a single order, not the total.',
                uk: 'Це найбільша вартість доставки в одному замовленні, а не сума.',
              },
            },
            {
              label: 'COUNT(shipping_cost)',
              why: {
                en: 'That counts how many orders have a shipping cost. It doesn’t add the money up.',
                uk: 'Це кількість замовлень, у яких є вартість доставки. Гроші він не додає.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: SUM adds the values up.',
            uk: 'Так: SUM додає значення.',
          },
          wrong: {
            en: 'Not quite. A total is SUM.',
            uk: 'Не зовсім. Сума — це SUM.',
          },
        },
      },
      {
        title: { en: 'AVG skips NULL too', uk: 'AVG теж пропускає NULL' },
        text: {
          en: 'AVG adds up the values that exist and divides by how many there are. Orders without a rating are simply left out, so they don’t drag the average down.',
          uk: 'AVG додає наявні значення й ділить на їхню кількість. Замовлення без оцінки просто не враховуються, тож вони не тягнуть середнє вниз.',
        },
        example: { sql: 'SELECT AVG(rating) AS avg_rating\nFROM orders;', show: 'live' },
        check: {
          question: {
            en: 'Three orders are rated 5, 3 and NULL. What is `AVG(rating)`?',
            uk: 'Три замовлення мають оцінки 5, 3 і NULL. Чому дорівнює `AVG(rating)`?',
          },
          options: [
            { label: '4' },
            {
              label: '2.67',
              why: {
                en: 'That treats NULL as 0. AVG leaves it out: (5 + 3) / 2.',
                uk: 'Так NULL рахується як 0. AVG його пропускає: (5 + 3) / 2.',
              },
            },
            {
              label: '8',
              why: {
                en: 'That’s the sum. AVG divides it by the number of values.',
                uk: 'Це сума. AVG ділить її на кількість значень.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: (5 + 3) / 2 = 4. The NULL isn’t counted.',
            uk: 'Так: (5 + 3) / 2 = 4. NULL не враховується.',
          },
          wrong: {
            en: 'Not quite. AVG leaves NULL out: (5 + 3) / 2 = 4.',
            uk: 'Не зовсім. AVG пропускає NULL: (5 + 3) / 2 = 4.',
          },
        },
      },
      {
        title: { en: 'Rounding with ROUND', uk: 'Округлюємо за допомогою ROUND' },
        text: {
          en: 'Long decimals are hard to read. `ROUND(value, 1)` keeps one decimal place, `ROUND(value, 2)` keeps two, and `ROUND(value)` keeps none.',
          uk: 'Довгі дробові числа важко читати. `ROUND(значення, 1)` залишає один знак після коми, `ROUND(значення, 2)` — два, а `ROUND(значення)` — жодного.',
        },
        example: {
          sql: 'SELECT ROUND(AVG(rating), 1) AS avg_rating\nFROM orders;',
          show: 'live',
        },
        check: {
          question: {
            en: 'What does `ROUND(4.144, 2)` give?',
            uk: 'Що дасть `ROUND(4.144, 2)`?',
          },
          options: [{ label: '4.14' }, { label: '4.1' }, { label: '4' }],
          answer: 0,
          right: {
            en: 'Yes: two decimal places.',
            uk: 'Так: два знаки після коми.',
          },
          wrong: {
            en: 'Not quite. The 2 means two decimal places: 4.14.',
            uk: 'Не зовсім. 2 означає два знаки після коми: 4.14.',
          },
        },
      },
    ],
  },

  {
    id: 'l3-lesson-group-by',
    title: { en: 'Groups with GROUP BY', uk: 'Групи за допомогою GROUP BY' },
    beforeTask: 12,
    steps: [
      {
        title: { en: 'One row per group', uk: 'Один рядок на групу' },
        text: {
          en: '`COUNT(*)` on its own gives one number for the whole table. **GROUP BY** first sorts the rows into groups that share a value, then shrinks each group into one row. Watch it happen with nine of our orders, then see the result for all 240.',
          uk: '`COUNT(*)` сам по собі дає одне число на всю таблицю. **GROUP BY** спершу розкладає рядки на групи з однаковим значенням, а потім стискає кожну групу в один рядок. Подивіться, як це відбувається з дев’ятьма нашими замовленнями, а потім — результат для всіх 240.',
        },
        example: {
          sql: 'SELECT status, COUNT(*) AS orders\nFROM orders\nGROUP BY status;',
          show: 'live',
          demo: {
            table: 'orders',
            key: 'order_id',
            by: 'status',
            rows: [
              [1001, 'Delivered'],
              [1050, 'Cancelled'],
              [1060, 'Returned'],
              [1002, 'Delivered'],
              [1234, 'Shipped'],
              [1003, 'Delivered'],
              [1086, 'Returned'],
              [1235, 'Shipped'],
              [1004, 'Delivered'],
            ],
            captions: [
              {
                en: 'Nine orders, one row each, in no particular order.',
                uk: 'Дев’ять замовлень, по рядку на кожне, у довільному порядку.',
              },
              {
                en: 'GROUP BY puts the orders with the same `status` together: one pile per status.',
                uk: 'GROUP BY збирає замовлення з однаковим `status` разом: одна купка на кожен статус.',
              },
              {
                en: 'Each pile shrinks into one row, and `COUNT(*)` says how many rows were in it.',
                uk: 'Кожна купка стискається в один рядок, а `COUNT(*)` показує, скільки рядків у ній було.',
              },
            ],
          },
        },
        check: {
          question: {
            en: 'Why does this query return 4 rows?',
            uk: 'Чому цей запит повертає 4 рядки?',
          },
          options: [
            {
              label: {
                en: 'There are 4 different statuses',
                uk: 'Існує 4 різні статуси',
              },
            },
            {
              label: { en: 'Only 4 orders have a status', uk: 'Лише 4 замовлення мають статус' },
              why: {
                en: 'Every order has a status: the counts add up to 240. Each row is a group.',
                uk: 'Статус є в кожного замовлення: разом кількості дають 240. Кожен рядок — це група.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right: one row for each different status.',
            uk: 'Правильно: по рядку на кожен різний статус.',
          },
          wrong: {
            en: 'Not quite. GROUP BY gives one row per different value.',
            uk: 'Не зовсім. GROUP BY дає по рядку на кожне різне значення.',
          },
        },
      },
      {
        title: { en: 'Forget GROUP BY, get one row', uk: 'Без GROUP BY — один рядок' },
        text: {
          en: 'Without GROUP BY, SQLite still runs this query, but it squeezes everything into one row and shows a status taken from just one of the orders. It looks as if all 240 were delivered! The rule: every column in SELECT is either in GROUP BY or inside COUNT, SUM, AVG, MIN or MAX.',
          uk: 'Без GROUP BY SQLite усе одно виконає цей запит, але стисне все в один рядок і покаже статус лише одного із замовлень. Виглядає так, ніби всі 240 доставлені! Правило: кожна колонка в SELECT або стоїть у GROUP BY, або всередині COUNT, SUM, AVG, MIN чи MAX.',
        },
        example: {
          sql: 'SELECT status, COUNT(*) AS orders\nFROM orders;',
          show: 'live',
        },
        check: {
          question: {
            en: 'In `SELECT category, AVG(price) FROM products`, which column must go in GROUP BY?',
            uk: 'Яку колонку з `SELECT category, AVG(price) FROM products` треба поставити в GROUP BY?',
          },
          options: [
            { label: 'category' },
            {
              label: 'price',
              why: {
                en: '`price` is already inside AVG, so it’s fine as it is.',
                uk: '`price` уже всередині AVG, тож із нею все гаразд.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: `GROUP BY category` gives the average price per category.',
            uk: 'Так: `GROUP BY category` дає середню ціну для кожної категорії.',
          },
          wrong: {
            en: 'Not quite. The column that isn’t inside an aggregate goes in GROUP BY.',
            uk: 'Не зовсім. У GROUP BY іде колонка, що не стоїть усередині агрегатної функції.',
          },
        },
      },
      {
        title: { en: 'Exact values make groups', uk: 'Групи утворюють точні значення' },
        text: {
          en: "Groups are made from exact values. `'New York'` and `'new york'` become two groups, and the customers with no city share a NULL group of their own.",
          uk: "Групи утворюються з точних значень. `'New York'` і `'new york'` стають двома групами, а клієнти без міста потрапляють в окрему групу NULL.",
        },
        example: {
          sql: 'SELECT city, COUNT(*) AS customers\nFROM customers\nGROUP BY city;',
          show: 'live',
          rows: 16,
        },
        check: {
          question: {
            en: 'Why does New York appear twice?',
            uk: 'Чому New York трапляється двічі?',
          },
          options: [
            {
              label: {
                en: 'It was typed in two ways, with and without capitals',
                uk: 'Його записали двома способами: з великих літер і з малих',
              },
            },
            {
              label: {
                en: 'There are two cities called New York',
                uk: 'Є два міста з назвою New York',
              },
              why: {
                en: 'Look closely at the letters: one is written in small letters only.',
                uk: 'Придивіться до літер: одне записане лише малими.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right. Real data is messy, and GROUP BY shows it.',
            uk: 'Правильно. Реальні дані бувають неохайними, і GROUP BY це показує.',
          },
          wrong: {
            en: 'Not quite. The two values differ only in capital letters.',
            uk: 'Не зовсім. Ці два значення відрізняються лише великими літерами.',
          },
        },
      },
      {
        title: { en: 'Where GROUP BY goes', uk: 'Де стоїть GROUP BY' },
        text: {
          en: 'WHERE comes before GROUP BY: rows are filtered first, then grouped. ORDER BY comes after, and it can sort by a count. This query counts the orders of each status since April, biggest group first.',
          uk: 'WHERE стоїть перед GROUP BY: спершу рядки фільтруються, а потім групуються. ORDER BY іде після і може сортувати за кількістю. Цей запит рахує замовлення кожного статусу з квітня, від найбільшої групи.',
        },
        example: {
          sql: "SELECT status, COUNT(*) AS orders\nFROM orders\nWHERE order_date >= '2026-04-01'\nGROUP BY status\nORDER BY orders DESC;",
          show: {
            columns: [
              { label: { en: 'Part', uk: 'Частина' }, codeCells: true },
              { label: { en: 'What it says', uk: 'Що вона означає' } },
            ],
            rows: [
              { cells: ['SELECT', { en: 'which columns', uk: 'які колонки' }] },
              { cells: ['FROM', { en: 'from which table', uk: 'з якої таблиці' }] },
              { cells: ['WHERE', { en: 'which rows', uk: 'які рядки' }] },
              {
                cells: ['GROUP BY', { en: 'which groups', uk: 'які групи' }],
                highlight: true,
              },
              { cells: ['ORDER BY', { en: 'in what order', uk: 'у якому порядку' }] },
              {
                cells: [
                  'LIMIT',
                  { en: 'how many rows, at most', uk: 'скільки рядків, щонайбільше' },
                ],
              },
            ],
          },
        },
        check: {
          question: {
            en: 'Which query has its parts in the right order?',
            uk: 'У якому запиті частини стоять у правильному порядку?',
          },
          options: [
            {
              label: "SELECT city, COUNT(*) FROM customers GROUP BY city WHERE country = 'USA'",
              why: {
                en: 'WHERE must come before GROUP BY: rows are filtered before they’re grouped.',
                uk: 'WHERE має стояти перед GROUP BY: рядки фільтруються до групування.',
              },
            },
            { label: "SELECT city, COUNT(*) FROM customers WHERE country = 'USA' GROUP BY city" },
          ],
          answer: 1,
          right: {
            en: 'Right: SELECT, FROM, WHERE, GROUP BY.',
            uk: 'Правильно: SELECT, FROM, WHERE, GROUP BY.',
          },
          wrong: {
            en: 'Not quite. WHERE comes before GROUP BY.',
            uk: 'Не зовсім. WHERE іде перед GROUP BY.',
          },
        },
      },
    ],
  },

  {
    id: 'l3-lesson-months',
    title: { en: 'Grouping by month', uk: 'Групуємо за місяцями' },
    beforeTask: 18,
    steps: [
      {
        title: { en: 'SUBSTR takes part of a text', uk: 'SUBSTR бере частину тексту' },
        text: {
          en: 'Dates are text, so you can cut them. `SUBSTR(order_date, 1, 7)` takes 7 characters starting from the 1st: `2026-01-03` becomes `2026-01`, the month.',
          uk: 'Дати — це текст, тож їх можна обрізати. `SUBSTR(order_date, 1, 7)` бере 7 символів, починаючи з 1-го: `2026-01-03` перетворюється на `2026-01`, тобто місяць.',
        },
        example: {
          sql: 'SELECT order_date, SUBSTR(order_date, 1, 7) AS month\nFROM orders;',
          show: 'live',
          rows: 4,
        },
        check: {
          question: {
            en: "What does `SUBSTR('2026-04-15', 1, 4)` give?",
            uk: "Що дасть `SUBSTR('2026-04-15', 1, 4)`?",
          },
          options: [
            { label: '2026' },
            {
              label: '2026-04',
              why: {
                en: 'That’s 7 characters. With 4 you get only the year.',
                uk: 'Це 7 символів. Із 4 ви отримаєте лише рік.',
              },
            },
            {
              label: '04',
              why: {
                en: 'The second number says where to start: 1 is the very first character.',
                uk: 'Друге число каже, звідки починати: 1 — це найперший символ.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: 4 characters from the start, the year.',
            uk: 'Так: 4 символи від початку — рік.',
          },
          wrong: {
            en: 'Not quite. Start at character 1 and take 4: 2026.',
            uk: 'Не зовсім. Почніть із 1-го символу й візьміть 4: 2026.',
          },
        },
      },
      {
        title: { en: 'Group by the month', uk: 'Групуємо за місяцем' },
        text: {
          en: 'Group by that calculated month, and you get one row per month. In SQLite, GROUP BY can use the name you gave the column with AS. Here is the shipping we charged each month, rounded to cents.',
          uk: 'Згрупуйте за цим обчисленим місяцем, і отримаєте по рядку на місяць. У SQLite у GROUP BY можна використати назву, яку ви дали колонці через AS. Ось скільки ми взяли за доставку щомісяця, з округленням до центів.',
        },
        example: {
          sql: 'SELECT SUBSTR(order_date, 1, 7) AS month,\n       ROUND(SUM(shipping_cost), 2) AS shipping\nFROM orders\nGROUP BY month;',
          show: 'live',
        },
        check: {
          question: {
            en: 'Which GROUP BY gives one row per month?',
            uk: 'Який GROUP BY дасть по рядку на місяць?',
          },
          options: [
            {
              label: 'GROUP BY order_date',
              why: {
                en: 'That makes a group for every day with orders, not every month.',
                uk: 'Так буде група на кожен день із замовленнями, а не на кожен місяць.',
              },
            },
            { label: 'GROUP BY SUBSTR(order_date, 1, 7)' },
          ],
          answer: 1,
          right: {
            en: 'Yes: all the days of a month share the same first 7 characters.',
            uk: 'Так: у всіх днів одного місяця перші 7 символів однакові.',
          },
          wrong: {
            en: 'Not quite. Group by the month part of the date.',
            uk: 'Не зовсім. Групуйте за частиною дати з місяцем.',
          },
        },
      },
    ],
  },
]
