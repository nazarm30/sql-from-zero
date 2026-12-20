import type { Lesson } from '../types'

/** Olena's lessons for Level 6 · Connecting the dots. */
export const level6Lessons: Lesson[] = [
  {
    id: 'l6-lesson-keys',
    title: { en: 'Keys connect tables', uk: 'Ключі з’єднують таблиці' },
    beforeTask: 1,
    steps: [
      {
        title: { en: 'Two new tables', uk: 'Дві нові таблиці' },
        text: {
          en: 'Order lines have arrived. An order can hold several products, so each product in an order gets its own row in `order_items`: which order, which product, how many, and the price actually paid, `unit_price`. There’s also a tiny `gift_wraps` table, for later.',
          uk: 'Надійшли рядки замовлень. Замовлення може містити кілька товарів, тож кожен товар у замовленні має окремий рядок у `order_items`: яке замовлення, який товар, скільки штук і ціна, яку справді заплатили, — `unit_price`. Є ще крихітна таблиця `gift_wraps`, на потім.',
        },
        example: { sql: 'SELECT *\nFROM order_items\nWHERE order_id = 1001;', show: 'live' },
        check: {
          question: {
            en: 'Order 1001 has two rows in `order_items`. What does that mean?',
            uk: 'Замовлення 1001 має два рядки в `order_items`. Що це означає?',
          },
          options: [
            {
              label: {
                en: 'Order 1001 contained two different products',
                uk: 'У замовленні 1001 було два різні товари',
              },
            },
            {
              label: { en: 'Order 1001 was placed twice', uk: 'Замовлення 1001 зробили двічі' },
              why: {
                en: 'An order is one row in `orders`. Its rows in `order_items` list what was inside it.',
                uk: 'Замовлення — це один рядок в `orders`. Його рядки в `order_items` перелічують, що в ньому було.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: one row per product in the order.',
            uk: 'Так: по рядку на кожен товар у замовленні.',
          },
          wrong: {
            en: 'Not quite. Each row in `order_items` is one product in the order.',
            uk: 'Не зовсім. Кожен рядок в `order_items` — це один товар у замовленні.',
          },
        },
      },
      {
        title: { en: 'Keys point to rows', uk: 'Ключі вказують на рядки' },
        text: {
          en: 'Every table has a **key**, a column that names each row uniquely: `customer_id` in customers, `order_id` in orders, `product_id` in products. Other tables point to those rows by storing the key: `orders.customer_id` says who placed an order, and `order_items.product_id` says which product a line is for.',
          uk: 'У кожній таблиці є **ключ** — колонка, що однозначно називає кожен рядок: `customer_id` у customers, `order_id` в orders, `product_id` у products. Інші таблиці вказують на ці рядки, зберігаючи ключ: `orders.customer_id` каже, хто зробив замовлення, а `order_items.product_id` — для якого товару рядок.',
        },
        example: {
          sql: 'SELECT order_id, customer_id\nFROM orders;',
          show: {
            columns: [
              { label: { en: 'Table', uk: 'Таблиця' }, codeCells: true },
              { label: { en: 'Its own key', uk: 'Власний ключ' }, codeCells: true },
              { label: { en: 'Points to', uk: 'Вказує на' } },
            ],
            rows: [
              { cells: ['customers', 'customer_id', '—'] },
              {
                cells: [
                  'orders',
                  'order_id',
                  { en: 'customers, by customer_id', uk: 'customers, через customer_id' },
                ],
                highlight: true,
              },
              {
                cells: [
                  'order_items',
                  'item_id',
                  {
                    en: 'orders by order_id, products by product_id',
                    uk: 'orders через order_id, products через product_id',
                  },
                ],
              },
              { cells: ['products', 'product_id', '—'] },
            ],
          },
        },
        check: {
          question: {
            en: 'Order 1001 has `customer_id` 1. Where do you find that customer’s name?',
            uk: 'У замовлення 1001 `customer_id` дорівнює 1. Де знайти ім’я цього клієнта?',
          },
          options: [
            {
              label: {
                en: 'In customers, in the row whose customer_id is 1',
                uk: 'У customers, у рядку, де customer_id дорівнює 1',
              },
            },
            {
              label: { en: 'In orders, next to the order', uk: 'В orders, поруч із замовленням' },
              why: {
                en: 'Orders only store the customer’s number. The name lives in customers.',
                uk: 'Замовлення зберігають лише номер клієнта. Ім’я — у customers.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right: the key leads you to the right row of customers.',
            uk: 'Правильно: ключ веде до потрібного рядка в customers.',
          },
          wrong: {
            en: 'Not quite. Follow the key to the customers table.',
            uk: 'Не зовсім. Ідіть за ключем до таблиці customers.',
          },
        },
      },
    ],
  },

  {
    id: 'l6-lesson-inner-join',
    title: { en: 'Joining two tables', uk: 'З’єднуємо дві таблиці' },
    beforeTask: 2,
    steps: [
      {
        title: { en: 'JOIN … ON', uk: 'JOIN … ON' },
        text: {
          en: '**JOIN** puts two tables side by side. ON says how their rows match: here an order matches the customer with the same `customer_id`. Write the table name before a column, like `orders.customer_id`, so SQL knows which table you mean.',
          uk: '**JOIN** ставить дві таблиці поруч. ON каже, як збігаються їхні рядки: тут замовлення відповідає клієнту з тим самим `customer_id`. Пишіть назву таблиці перед колонкою, як `orders.customer_id`, щоб SQL знав, яку таблицю ви маєте на увазі.',
        },
        example: {
          sql: 'SELECT orders.order_id, orders.order_date, customers.first_name\nFROM orders\nJOIN customers ON customers.customer_id = orders.customer_id;',
          show: 'live',
          rows: 5,
        },
        check: {
          question: { en: 'What does ON do in a JOIN?', uk: 'Що робить ON у JOIN?' },
          options: [
            {
              label: {
                en: 'Says which rows of the two tables belong together',
                uk: 'Каже, які рядки двох таблиць належать одне одному',
              },
            },
            {
              label: { en: 'Picks which columns to show', uk: 'Вибирає, які колонки показати' },
              why: {
                en: 'That’s SELECT’s job. ON matches rows.',
                uk: 'Це робота SELECT. ON поєднує рядки.',
              },
            },
            {
              label: { en: 'Sorts the result', uk: 'Сортує результат' },
              why: {
                en: 'Sorting is ORDER BY. ON tells SQL how to pair the rows up.',
                uk: 'Сортує ORDER BY. ON каже SQL, як поєднати рядки в пари.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: ON is the matching rule.',
            uk: 'Так: ON — це правило поєднання.',
          },
          wrong: {
            en: 'Not quite. ON says which rows match.',
            uk: 'Не зовсім. ON каже, які рядки збігаються.',
          },
        },
      },
      {
        title: { en: 'Only matches stay', uk: 'Залишаються лише пари' },
        text: {
          en: 'Plain JOIN is short for **INNER JOIN**: it keeps only rows that found a partner. Customers who never ordered have no matching order, so they don’t appear at all. And a customer with 6 orders appears 6 times, once next to each order.',
          uk: 'Звичайний JOIN — це скорочення від **INNER JOIN**: він залишає лише рядки, що знайшли пару. Клієнти, які ніколи не замовляли, не мають відповідного замовлення, тож їх у результаті немає. А клієнт із 6 замовленнями з’являється 6 разів, по разу біля кожного замовлення.',
        },
        example: {
          sql: 'SELECT customers.first_name, orders.order_id\nFROM customers\nJOIN orders ON orders.customer_id = customers.customer_id\nWHERE customers.customer_id = 1;',
          show: 'live',
          diagram: { join: 'inner', left: 'customers', right: 'orders' },
        },
        check: {
          question: {
            en: 'Emma Wilson (customer 1) has 6 orders. How many times does she appear here?',
            uk: 'Emma Wilson (клієнтка 1) має 6 замовлень. Скільки разів вона тут з’являється?',
          },
          options: [{ label: '1' }, { label: '6' }],
          answer: 1,
          right: {
            en: 'Yes: once for every order she placed.',
            uk: 'Так: по разу на кожне її замовлення.',
          },
          wrong: {
            en: 'Not quite. JOIN makes one row per matching pair: 6 orders, 6 rows.',
            uk: 'Не зовсім. JOIN дає по рядку на кожну пару: 6 замовлень — 6 рядків.',
          },
        },
      },
      {
        title: { en: 'Then everything you know', uk: 'А далі все, що ви вже знаєте' },
        text: {
          en: 'After the join, the result works like one wide table: WHERE, GROUP BY, ORDER BY and the rest all work as before. Here are the orders counted by the customer’s country.',
          uk: 'Після з’єднання результат працює як одна широка таблиця: WHERE, GROUP BY, ORDER BY та інше працюють, як і раніше. Ось замовлення, пораховані за країною клієнта.',
        },
        example: {
          sql: 'SELECT customers.country, COUNT(*) AS orders\nFROM orders\nJOIN customers ON customers.customer_id = orders.customer_id\nGROUP BY customers.country;',
          show: 'live',
        },
        check: {
          question: {
            en: 'Where does WHERE go in a query with a JOIN?',
            uk: 'Де стоїть WHERE у запиті з JOIN?',
          },
          options: [
            {
              label: { en: 'After the JOIN … ON part', uk: 'Після частини JOIN … ON' },
            },
            {
              label: { en: 'Between FROM and JOIN', uk: 'Між FROM і JOIN' },
              why: {
                en: 'FROM and JOIN together say where the rows come from. WHERE comes after them.',
                uk: 'FROM і JOIN разом кажуть, звідки беруться рядки. WHERE іде після них.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right: first build the joined rows, then filter them.',
            uk: 'Правильно: спершу будуємо з’єднані рядки, потім фільтруємо.',
          },
          wrong: {
            en: 'Not quite. WHERE comes after JOIN … ON.',
            uk: 'Не зовсім. WHERE іде після JOIN … ON.',
          },
        },
      },
    ],
  },

  {
    id: 'l6-lesson-aliases',
    title: { en: 'Short names for tables', uk: 'Короткі назви таблиць' },
    beforeTask: 6,
    steps: [
      {
        title: { en: 'Aliases', uk: 'Псевдоніми' },
        text: {
          en: 'Writing `customers.` and `orders.` gets long. Give each table a short name right after it in FROM and JOIN, like `c` and `o`, and use that name everywhere in the query.',
          uk: 'Писати `customers.` і `orders.` довго. Дайте кожній таблиці коротку назву одразу після неї у FROM і JOIN, як-от `c` і `o`, і використовуйте її в усьому запиті.',
        },
        example: {
          sql: 'SELECT o.order_id, c.first_name, c.city\nFROM orders o\nJOIN customers c ON c.customer_id = o.customer_id;',
          show: 'live',
          rows: 4,
        },
        check: {
          question: {
            en: 'In this query, what does `c.city` mean?',
            uk: 'Що означає `c.city` у цьому запиті?',
          },
          options: [
            {
              label: { en: 'The city column of customers', uk: 'Колонку city таблиці customers' },
            },
            {
              label: { en: 'A column called “c.city”', uk: 'Колонку з назвою «c.city»' },
              why: {
                en: 'c is the short name given to customers in FROM … JOIN. The column is city.',
                uk: 'c — коротка назва, яку дали customers у FROM … JOIN. Колонка — city.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: c stands for customers in this query.',
            uk: 'Так: c означає customers у цьому запиті.',
          },
          wrong: {
            en: 'Not quite. c is the short name for customers.',
            uk: 'Не зовсім. c — коротка назва customers.',
          },
        },
      },
      {
        title: { en: 'When the prefix is a must', uk: 'Коли префікс обов’язковий' },
        text: {
          en: 'Both tables have a `customer_id` column. Write just `customer_id`, and SQLite can’t tell which one you mean, so it stops with “ambiguous column name”. Columns found in only one table work without a prefix, but a prefix always helps the reader.',
          uk: 'Обидві таблиці мають колонку `customer_id`. Напишіть просто `customer_id`, і SQLite не зрозуміє, яку з них ви маєте на увазі, тож зупиниться з помилкою «ambiguous column name». Колонки, що є лише в одній таблиці, працюють і без префікса, але префікс завжди допомагає читачеві.',
        },
        example: {
          sql: 'SELECT c.customer_id, c.first_name, COUNT(*) AS orders\nFROM customers c\nJOIN orders o ON o.customer_id = c.customer_id\nGROUP BY c.customer_id, c.first_name\nORDER BY orders DESC\nLIMIT 3;',
          show: 'live',
        },
        check: {
          question: {
            en: 'In a join of customers and orders, which column needs a prefix?',
            uk: 'Якій колонці потрібен префікс при з’єднанні customers і orders?',
          },
          options: [
            { label: 'customer_id' },
            {
              label: 'first_name',
              why: {
                en: 'Only customers has first_name, so SQL knows where it comes from.',
                uk: 'first_name є лише в customers, тож SQL знає, звідки вона.',
              },
            },
            {
              label: 'order_date',
              why: {
                en: 'Only orders has order_date, so there’s nothing to mix up.',
                uk: 'order_date є лише в orders, тож нема що плутати.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: it’s in both tables.',
            uk: 'Так: вона є в обох таблицях.',
          },
          wrong: {
            en: 'Not quite. The column that’s in both tables needs one.',
            uk: 'Не зовсім. Префікс потрібен колонці, що є в обох таблицях.',
          },
        },
      },
    ],
  },

  {
    id: 'l6-lesson-three-tables',
    title: { en: 'Revenue and three tables', uk: 'Виторг і три таблиці' },
    beforeTask: 10,
    steps: [
      {
        title: { en: 'Revenue lives in order lines', uk: 'Виторг — у рядках замовлень' },
        text: {
          en: 'The money is in `order_items`: each line earned `quantity * unit_price`. Use `unit_price`, the price actually paid, not today’s `products.price`. Discounts and price changes make them differ: in order 1002, the Monstera cost $28.80 with a promo code.',
          uk: 'Гроші — в `order_items`: кожен рядок приніс `quantity * unit_price`. Використовуйте `unit_price` — ціну, яку справді заплатили, а не сьогоднішню `products.price`. Через знижки й зміни цін вони відрізняються: у замовленні 1002 Monstera коштувала $28.80 із промокодом.',
        },
        example: {
          sql: 'SELECT item_id, quantity, unit_price, quantity * unit_price AS line_total\nFROM order_items\nWHERE order_id = 1002;',
          show: 'live',
        },
        check: {
          question: {
            en: 'Which column should revenue use?',
            uk: 'Яку колонку використовувати для виторгу?',
          },
          options: [
            { label: 'order_items.unit_price' },
            {
              label: 'products.price',
              why: {
                en: 'That’s today’s price. Customers may have paid less with a code, or a different price months ago.',
                uk: 'Це сьогоднішня ціна. Клієнти могли заплатити менше з кодом або іншу ціну кілька місяців тому.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: what was actually paid.',
            uk: 'Так: те, що справді заплатили.',
          },
          wrong: {
            en: 'Not quite. Revenue uses the price actually paid, `unit_price`.',
            uk: 'Не зовсім. Для виторгу беремо ціну, яку справді заплатили, — `unit_price`.',
          },
        },
      },
      {
        title: { en: 'Chain three tables', uk: 'Ланцюжок із трьох таблиць' },
        text: {
          en: 'Add one JOIN per table. To get from customers to their order lines, go through orders: customers → orders → order_items. Each ON links one pair. Here’s revenue for each country.',
          uk: 'Додавайте по одному JOIN на таблицю. Щоб дістатися від клієнтів до рядків їхніх замовлень, ідіть через orders: customers → orders → order_items. Кожен ON з’єднує одну пару. Ось виторг для кожної країни.',
        },
        example: {
          sql: 'SELECT c.country, ROUND(SUM(oi.quantity * oi.unit_price), 2) AS revenue\nFROM customers c\nJOIN orders o ON o.customer_id = c.customer_id\nJOIN order_items oi ON oi.order_id = o.order_id\nGROUP BY c.country;',
          show: 'live',
        },
        check: {
          question: {
            en: 'To connect products with customers, which tables do you go through?',
            uk: 'Через які таблиці треба пройти, щоб з’єднати products із customers?',
          },
          options: [
            { label: 'order_items, orders' },
            {
              label: 'gift_wraps',
              why: {
                en: 'gift_wraps has no keys pointing to customers or products.',
                uk: 'У gift_wraps немає ключів, що вказують на customers чи products.',
              },
            },
            {
              label: { en: 'None: join them directly', uk: 'Жодні: з’єднайте напряму' },
              why: {
                en: 'products and customers share no column. order_items links products to orders, and orders link to customers.',
                uk: 'products і customers не мають спільної колонки. order_items з’єднує товари із замовленнями, а замовлення — з клієнтами.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right: products → order_items → orders → customers.',
            uk: 'Правильно: products → order_items → orders → customers.',
          },
          wrong: {
            en: 'Not quite. Follow the keys: products → order_items → orders → customers.',
            uk: 'Не зовсім. Ідіть за ключами: products → order_items → orders → customers.',
          },
        },
      },
    ],
  },

  {
    id: 'l6-lesson-left-join',
    title: { en: 'Keeping everyone with LEFT JOIN', uk: 'Залишаємо всіх за допомогою LEFT JOIN' },
    beforeTask: 16,
    steps: [
      {
        title: { en: 'LEFT JOIN keeps every left row', uk: 'LEFT JOIN залишає кожен лівий рядок' },
        text: {
          en: '**LEFT JOIN** keeps every row of the first table, the one on the left. When a row has no partner, the columns from the other table are NULL. Here Hannah, customer 8, never ordered, so she appears once with a NULL order.',
          uk: '**LEFT JOIN** залишає кожен рядок першої, лівої таблиці. Коли рядок не має пари, колонки з іншої таблиці дорівнюють NULL. Тут Hannah, клієнтка 8, ніколи не замовляла, тож вона з’являється один раз із замовленням NULL.',
        },
        example: {
          sql: 'SELECT c.customer_id, c.first_name, o.order_id\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.customer_id\nWHERE c.customer_id IN (7, 8);',
          show: 'live',
          diagram: { join: 'left', left: 'customers', right: 'orders' },
        },
        check: {
          question: {
            en: 'With plain JOIN instead of LEFT JOIN, how many rows would Hannah get?',
            uk: 'Скільки рядків мала б Hannah, якби замість LEFT JOIN був звичайний JOIN?',
          },
          options: [{ label: '0' }, { label: '1' }],
          answer: 0,
          right: {
            en: 'Yes: plain JOIN drops rows without a partner.',
            uk: 'Так: звичайний JOIN відкидає рядки без пари.',
          },
          wrong: {
            en: 'Not quite. With no matching order, plain JOIN leaves her out.',
            uk: 'Не зовсім. Без відповідного замовлення звичайний JOIN її не покаже.',
          },
        },
      },
      {
        title: { en: 'Finding what’s missing', uk: 'Шукаємо те, чого бракує' },
        text: {
          en: 'Those NULLs are useful. Keep only them with `WHERE o.order_id IS NULL`, and you get the rows that have no partner. That’s how you find customers who never ordered, or products nobody bought.',
          uk: 'Ці NULL корисні. Залиште лише їх через `WHERE o.order_id IS NULL`, і отримаєте рядки без пари. Так знаходять клієнтів, які ніколи не замовляли, або товари, яких ніхто не купив.',
        },
        example: {
          sql: 'SELECT COUNT(*) AS never_ordered\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.customer_id\nWHERE o.order_id IS NULL;',
          show: 'live',
        },
        check: {
          question: {
            en: 'After `customers LEFT JOIN orders`, what does `WHERE o.order_id IS NULL` keep?',
            uk: 'Що залишає `WHERE o.order_id IS NULL` після `customers LEFT JOIN orders`?',
          },
          options: [
            {
              label: { en: 'Customers with no orders', uk: 'Клієнтів без замовлень' },
            },
            {
              label: { en: 'Orders with no customer', uk: 'Замовлення без клієнта' },
              why: {
                en: 'LEFT JOIN keeps every customer; the order columns are NULL for those who never ordered.',
                uk: 'LEFT JOIN залишає кожного клієнта; колонки замовлення дорівнюють NULL для тих, хто не замовляв.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right: the customers whose order side is empty.',
            uk: 'Правильно: клієнтів, у яких частина із замовленням порожня.',
          },
          wrong: {
            en: 'Not quite. The NULLs are on the orders side, so these are customers without orders.',
            uk: 'Не зовсім. NULL — на боці замовлень, тож це клієнти без замовлень.',
          },
        },
      },
      {
        title: { en: 'Counting with LEFT JOIN', uk: 'Підрахунок із LEFT JOIN' },
        text: {
          en: 'To count orders per customer, zeros included, count a column from the right table: `COUNT(o.order_id)` skips the NULL and gives 0. `COUNT(*)` counts the row itself, so it would give Hannah 1.',
          uk: 'Щоб порахувати замовлення кожного клієнта разом із нулями, рахуйте колонку з правої таблиці: `COUNT(o.order_id)` пропускає NULL і дає 0. `COUNT(*)` рахує сам рядок, тож дав би Hannah 1.',
        },
        example: {
          sql: 'SELECT c.customer_id, c.first_name, COUNT(o.order_id) AS orders\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.customer_id\nWHERE c.customer_id IN (7, 8)\nGROUP BY c.customer_id, c.first_name;',
          show: 'live',
        },
        check: {
          question: {
            en: 'For Hannah, what would `COUNT(*)` give in this query?',
            uk: 'Що дав би `COUNT(*)` для Hannah у цьому запиті?',
          },
          options: [{ label: '0' }, { label: '1' }],
          answer: 1,
          right: {
            en: 'Yes: her one row, with a NULL order, still counts as a row.',
            uk: 'Так: її єдиний рядок із замовленням NULL усе одно рахується як рядок.',
          },
          wrong: {
            en: 'Not quite. COUNT(*) counts rows, and she has one, even with a NULL order.',
            uk: 'Не зовсім. COUNT(*) рахує рядки, а в неї один рядок, хоч і з NULL.',
          },
        },
      },
    ],
  },

  {
    id: 'l6-lesson-multiplied-rows',
    title: { en: 'Watch out for multiplied rows', uk: 'Обережно: розмножені рядки' },
    beforeTask: 22,
    steps: [
      {
        title: { en: 'One order, many lines', uk: 'Одне замовлення, багато рядків' },
        text: {
          en: 'Joining orders to order_items repeats each order once per line. Order 1075 has 3 lines, so its $6.95 shipping shows up 3 times.',
          uk: 'З’єднання orders з order_items повторює кожне замовлення стільки разів, скільки в ньому рядків. Замовлення 1075 має 3 рядки, тож його доставка за $6.95 з’являється 3 рази.',
        },
        example: {
          sql: 'SELECT o.order_id, o.shipping_cost, oi.item_id\nFROM orders o\nJOIN order_items oi ON oi.order_id = o.order_id\nWHERE o.order_id = 1075;',
          show: 'live',
        },
        check: {
          question: {
            en: 'How many rows does order 1075 get after the join?',
            uk: 'Скільки рядків отримує замовлення 1075 після з’єднання?',
          },
          options: [{ label: '1' }, { label: '3' }],
          answer: 1,
          right: {
            en: 'Yes: one per line, and its shipping cost is copied onto each of them.',
            uk: 'Так: по одному на рядок, і вартість доставки копіюється в кожен із них.',
          },
          wrong: {
            en: 'Not quite. The order is repeated once per line: 3 rows.',
            uk: 'Не зовсім. Замовлення повторюється для кожного рядка: 3 рядки.',
          },
        },
      },
      {
        title: { en: 'Add up at the right level', uk: 'Підсумовуйте на правильному рівні' },
        text: {
          en: 'So don’t add up an order’s own columns, like shipping, after joining its lines: add them up from orders alone. Line columns, like quantity, are safe to add after the join. And to count orders after a join, use `COUNT(DISTINCT o.order_id)`.',
          uk: 'Тож не підсумовуйте власні колонки замовлення, як-от доставку, після з’єднання з рядками: рахуйте їх лише з orders. Колонки рядків, як quantity, після з’єднання підсумовувати безпечно. А щоб порахувати замовлення після з’єднання, використайте `COUNT(DISTINCT o.order_id)`.',
        },
        example: {
          sql: 'SELECT COUNT(*) AS lines, COUNT(DISTINCT o.order_id) AS orders\nFROM orders o\nJOIN order_items oi ON oi.order_id = o.order_id;',
          show: 'live',
        },
        check: {
          question: {
            en: 'After joining orders and order_items, which counts the orders correctly?',
            uk: 'Що правильно порахує замовлення після з’єднання orders і order_items?',
          },
          options: [
            { label: 'COUNT(DISTINCT o.order_id)' },
            {
              label: 'COUNT(*)',
              why: {
                en: 'That counts the joined rows, one per order line: 490, not 240.',
                uk: 'Так порахуються з’єднані рядки, по одному на рядок замовлення: 490, а не 240.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right: each order counted once.',
            uk: 'Правильно: кожне замовлення рахується один раз.',
          },
          wrong: {
            en: 'Not quite. COUNT(*) counts lines here. Use DISTINCT on the order id.',
            uk: 'Не зовсім. Тут COUNT(*) рахує рядки. Використайте DISTINCT для номера замовлення.',
          },
        },
      },
    ],
  },

  {
    id: 'l6-lesson-other-joins',
    title: { en: 'RIGHT, FULL and CROSS JOIN', uk: 'RIGHT, FULL і CROSS JOIN' },
    beforeTask: 26,
    steps: [
      {
        title: { en: 'RIGHT JOIN: LEFT the other way round', uk: 'RIGHT JOIN: LEFT навпаки' },
        text: {
          en: '**RIGHT JOIN** keeps every row of the second table. `order_items RIGHT JOIN products` keeps every product, sold or not. Most people just swap the tables and write LEFT JOIN, but you’ll meet RIGHT JOIN in other people’s queries.',
          uk: '**RIGHT JOIN** залишає кожен рядок другої таблиці. `order_items RIGHT JOIN products` залишає кожен товар, проданий чи ні. Більшість просто міняє таблиці місцями й пише LEFT JOIN, але RIGHT JOIN ви зустрінете в чужих запитах.',
        },
        example: {
          sql: "SELECT p.name, COUNT(oi.item_id) AS lines\nFROM order_items oi\nRIGHT JOIN products p ON p.product_id = oi.product_id\nWHERE p.category = 'Accessories'\nGROUP BY p.name;",
          show: 'live',
          diagram: { join: 'right', left: 'order_items', right: 'products' },
        },
        check: {
          question: {
            en: '`a RIGHT JOIN b` keeps every row of which table?',
            uk: 'Кожен рядок якої таблиці залишає `a RIGHT JOIN b`?',
          },
          options: [{ label: 'b' }, { label: 'a' }],
          answer: 0,
          right: {
            en: 'Yes: the one on the right, after RIGHT JOIN.',
            uk: 'Так: правої, тієї, що після RIGHT JOIN.',
          },
          wrong: {
            en: 'Not quite. RIGHT JOIN keeps the table on the right: b.',
            uk: 'Не зовсім. RIGHT JOIN залишає праву таблицю: b.',
          },
        },
      },
      {
        title: { en: 'FULL JOIN: everyone from both sides', uk: 'FULL JOIN: усі з обох боків' },
        text: {
          en: '**FULL JOIN** keeps every row of both tables. Rows without a partner on either side get NULLs, so one query can show the product nobody bought and an order line whose product is gone. These counts show how many rows have each side filled in.',
          uk: '**FULL JOIN** залишає кожен рядок обох таблиць. Рядки без пари з будь-якого боку отримують NULL, тож один запит може показати і товар, якого ніхто не купив, і рядок замовлення, чийого товару вже немає. Ці підрахунки показують, у скількох рядках заповнена кожна сторона.',
        },
        example: {
          sql: 'SELECT COUNT(*) AS all_rows,\n       COUNT(p.product_id) AS with_product,\n       COUNT(oi.item_id) AS with_order_line\nFROM products p\nFULL JOIN order_items oi ON oi.product_id = p.product_id;',
          show: 'live',
          diagram: { join: 'full', left: 'products', right: 'order_items' },
        },
        check: {
          question: {
            en: 'In a FULL JOIN, what fills the columns of a row that has no partner?',
            uk: 'Що в FULL JOIN заповнює колонки рядка без пари?',
          },
          options: [
            { label: 'NULL' },
            { label: '0' },
            {
              label: { en: 'Nothing: the row is dropped', uk: 'Нічого: рядок відкидається' },
              why: {
                en: 'That’s what INNER JOIN does. FULL JOIN keeps everyone.',
                uk: 'Так робить INNER JOIN. FULL JOIN залишає всіх.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right: the missing side is NULL.',
            uk: 'Правильно: відсутня сторона — NULL.',
          },
          wrong: {
            en: 'Not quite. The row stays, and the missing side is NULL.',
            uk: 'Не зовсім. Рядок залишається, а відсутня сторона — NULL.',
          },
        },
      },
      {
        title: { en: 'CROSS JOIN: every combination', uk: 'CROSS JOIN: кожна комбінація' },
        text: {
          en: '**CROSS JOIN** has no ON. It pairs every row of one table with every row of the other. We have 3 gift wraps, so each product appears 3 times, once with each wrap.',
          uk: '**CROSS JOIN** не має ON. Він поєднує кожен рядок однієї таблиці з кожним рядком іншої. У нас 3 види подарункового пакування, тож кожен товар з’являється 3 рази, по разу з кожним пакуванням.',
        },
        example: {
          sql: "SELECT p.name, g.name AS wrap, p.price + g.price AS total\nFROM products p\nCROSS JOIN gift_wraps g\nWHERE p.name = 'Peace Lily';",
          show: 'live',
          diagram: { join: 'cross', left: 'products', right: 'gift_wraps' },
        },
        check: {
          question: {
            en: '10 products CROSS JOIN 3 gift wraps gives how many rows?',
            uk: 'Скільки рядків дасть CROSS JOIN 10 товарів із 3 видами пакування?',
          },
          options: [{ label: '13' }, { label: '30' }, { label: '10' }],
          answer: 1,
          right: {
            en: 'Yes: 10 × 3.',
            uk: 'Так: 10 × 3.',
          },
          wrong: {
            en: 'Not quite. Every product meets every wrap: 10 × 3 = 30.',
            uk: 'Не зовсім. Кожен товар зустрічається з кожним пакуванням: 10 × 3 = 30.',
          },
        },
      },
    ],
  },
]
