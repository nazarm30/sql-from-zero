import type { Lesson } from '../types'

/** Olena's lessons for Level 6 · Connecting the dots. */
export const level6Lessons: Lesson[] = [
  {
    id: 'l6-lesson-keys',
    title: { en: 'Keys connect tables', uk: 'Ключі з’єднують таблиці' },
    beforeTask: 1,
    steps: [
      {
        title: {
          en: 'What’s inside each order: two new tables',
          uk: 'Що всередині кожного замовлення: дві нові таблиці',
        },
        text: {
          en: 'Until now we knew who ordered and when, but not **what** they bought. That’s in the new `order_items` table. An order can hold several products, so each product in an order gets its own row, called an **order line**: which order, which product, how many, and the price actually paid, `unit_price`. There’s also a tiny `gift_wraps` table, for later.',
          uk: 'Досі ми знали, хто й коли замовляв, але не знали, **що** саме купили. Це в новій таблиці `order_items`. Замовлення може містити кілька товарів, тож кожен товар у ньому має власний рядок — **рядок замовлення**: яке замовлення, який товар, скільки штук і ціна, яку справді заплатили, `unit_price`. Є ще крихітна таблиця `gift_wraps`, на потім.',
        },
        example: {
          lead: {
            en: 'Our very first order, number 1001:',
            uk: 'Наше найперше замовлення, номер 1001:',
          },
          sql: 'SELECT *\nFROM order_items\nWHERE order_id = 1001;',
          show: 'live',
        },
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
          en: 'Why doesn’t the orders table simply hold the customer’s name? Because the name would be repeated in every order, and changing it would mean changing them all. Instead, each fact is stored once, and tables point to each other with **keys**. A key is a column that names each row uniquely: `customer_id` in customers, `order_id` in orders. `orders.customer_id` says who placed an order; to learn their name, look that number up in customers.',
          uk: 'Чому б не зберігати ім’я клієнта просто в таблиці orders? Бо тоді воно повторювалося б у кожному замовленні, і щоб його змінити, довелося б міняти їх усі. Тому кожен факт зберігають один раз, а таблиці вказують одна на одну через **ключі**. Ключ — це колонка, що однозначно називає кожен рядок: `customer_id` у customers, `order_id` в orders. `orders.customer_id` каже, хто зробив замовлення; щоб дізнатися ім’я, знайдіть цей номер у customers.',
        },
        example: {
          lead: {
            en: 'How our four main tables point to each other:',
            uk: 'Як наші чотири головні таблиці вказують одна на одну:',
          },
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
        title: {
          en: 'Data from two tables in one result: JOIN … ON',
          uk: 'Дані з двох таблиць в одному результаті: JOIN … ON',
        },
        text: {
          en: 'The order is in one table and the customer’s name in another. **JOIN** puts the two tables side by side, and **ON** says which rows belong together: here, an order goes with the customer who has the same `customer_id`.\n\nBoth tables may have a column with the same name, so write the table’s name before it, with a dot: `orders.customer_id` and `customers.customer_id`.',
          uk: 'Замовлення — в одній таблиці, а ім’я клієнта — в іншій. **JOIN** ставить дві таблиці поруч, а **ON** каже, які рядки належать одне одному: тут замовлення поєднується з клієнтом, у якого той самий `customer_id`.\n\nВ обох таблицях може бути колонка з однаковою назвою, тож пишіть перед нею назву таблиці через крапку: `orders.customer_id` і `customers.customer_id`.',
        },
        syntax: {
          form: {
            en: 'SELECT columns\nFROM table_a\nJOIN table_b ON table_b.key = table_a.key;',
            uk: 'SELECT колонки\nFROM таблиця_а\nJOIN таблиця_б ON таблиця_б.ключ = таблиця_а.ключ;',
          },
          parts: [
            {
              name: { en: 'FROM table_a', uk: 'FROM таблиця_а' },
              about: { en: 'The first table.', uk: 'Перша таблиця.' },
            },
            {
              name: { en: 'JOIN table_b', uk: 'JOIN таблиця_б' },
              about: { en: 'The table to put beside it.', uk: 'Таблиця, яку ставимо поруч.' },
            },
            {
              name: 'ON … = …',
              about: {
                en: 'The column in each table that must hold the same value. Without ON, SQLite pairs every row with every row.',
                uk: 'Колонки двох таблиць, у яких має бути однакове значення. Без ON SQLite поєднає кожен рядок із кожним.',
              },
            },
          ],
        },
        example: {
          lead: {
            en: 'Press **Play** to watch four orders find their customers. The result for all orders is below.',
            uk: 'Натисніть **Відтворити**, щоб побачити, як чотири замовлення знаходять своїх клієнтів. Нижче — результат для всіх замовлень.',
          },
          sql: 'SELECT orders.order_id, orders.order_date, customers.first_name\nFROM orders\nJOIN customers ON customers.customer_id = orders.customer_id;',
          show: 'live',
          rows: 5,
          demo: {
            kind: 'join',
            join: 'inner',
            on: 'customer_id',
            left: {
              table: 'orders',
              columns: ['order_id', 'customer_id'],
              rows: [
                [1001, 1],
                [1002, 2],
                [1047, 1],
                [1048, 3],
              ],
            },
            right: {
              table: 'customers',
              columns: ['customer_id', 'first_name'],
              rows: [
                [1, 'Emma'],
                [2, 'Lucas'],
                [3, 'Oscar'],
                [8, 'Hannah'],
              ],
            },
            captions: [
              {
                en: 'Four orders on the left, four customers on the right. An order knows only the customer’s number, not the name.',
                uk: 'Ліворуч чотири замовлення, праворуч чотири клієнти. Замовлення знає лише номер клієнта, а не ім’я.',
              },
              {
                en: 'ON compares `customer_id` in both tables. Each order finds the customer with the same number: orders 1001 and 1047 both find customer 1, Emma. Nobody finds Hannah.',
                uk: 'ON порівнює `customer_id` в обох таблицях. Кожне замовлення знаходить клієнта з тим самим номером: замовлення 1001 і 1047 — обидва клієнтку 1, Emma. Hannah не знаходить ніхто.',
              },
              {
                en: 'Matching rows are joined into one, side by side. Emma appears twice, once for each of these orders. Hannah has no order, so JOIN leaves her out.',
                uk: 'Рядки, що збіглися, з’єднуються в один. Emma з’являється двічі, по разу на кожне з цих замовлень. У Hannah замовлень немає, тож JOIN її не залишає.',
              },
            ],
          },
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
          en: 'Plain JOIN is short for **INNER JOIN**. It keeps only the rows that found a partner. Customers who never ordered have no matching order, so they don’t appear at all.\n\nIt also works the other way: a row with several partners is repeated for each of them. A customer with 6 orders appears 6 times, once next to each order.',
          uk: 'Звичайний JOIN — це скорочення від **INNER JOIN**. Він залишає лише рядки, що знайшли пару. Клієнти, які ніколи не замовляли, не мають відповідного замовлення, тож їх у результаті немає.\n\nБуває й навпаки: рядок із кількома парами повторюється для кожної з них. Клієнт із 6 замовленнями з’являється 6 разів, по разу біля кожного.',
        },
        example: {
          lead: {
            en: 'Emma Wilson, customer 1, next to each of her orders:',
            uk: 'Emma Wilson, клієнтка 1, біля кожного свого замовлення:',
          },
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
          en: 'After the join, forget that there were two tables: the result works like one wide table with the columns of both. WHERE, GROUP BY, ORDER BY and everything else work as before, and you write them after the ON line.',
          uk: 'Після з’єднання можна забути, що таблиць було дві: результат працює як одна широка таблиця з колонками обох. WHERE, GROUP BY, ORDER BY та все інше працюють, як і раніше, а пишуть їх після рядка з ON.',
        },
        example: {
          lead: {
            en: 'The number of orders from each country. The orders come from one table, the country from the other:',
            uk: 'Кількість замовлень із кожної країни. Замовлення — з однієї таблиці, країна — з іншої:',
          },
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
        title: {
          en: 'Less typing in JOINs: short names for tables',
          uk: 'Менше писанини в JOIN: короткі назви таблиць',
        },
        text: {
          en: 'Writing `customers.` and `orders.` before every column gets long. Give each table a short name, called an **alias**, right after its real name in FROM and JOIN. From then on, use the short name everywhere in the query, even in SELECT, although it stands above.',
          uk: 'Писати `customers.` і `orders.` перед кожною колонкою довго. Дайте кожній таблиці коротку назву, **псевдонім**, одразу після її справжньої назви у FROM і JOIN. Далі використовуйте коротку назву всюди в запиті, навіть у SELECT, хоч він і стоїть вище.',
        },
        syntax: {
          form: {
            en: 'FROM table_a a\nJOIN table_b b ON b.key = a.key',
            uk: 'FROM таблиця_а а\nJOIN таблиця_б б ON б.ключ = а.ключ',
          },
          parts: [
            {
              name: { en: 'a, b', uk: 'а, б' },
              about: {
                en: 'Short names of your choice. The table’s first letter is the usual one: `o` for orders, `c` for customers.',
                uk: 'Короткі назви на ваш вибір. Зазвичай беруть першу літеру таблиці: `o` для orders, `c` для customers.',
              },
              optional: true,
            },
          ],
        },
        example: {
          lead: {
            en: 'The same kind of join, but shorter to write and to read:',
            uk: 'Таке саме з’єднання, але його швидше писати й читати:',
          },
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
          en: 'Orders and customers both have a `customer_id` column. Write just `customer_id`, and SQLite can’t tell which one you mean, so it stops with the error “ambiguous column name”. Put the table’s short name in front, and it’s clear. A column found in only one table works without it, but the prefix always helps the reader.',
          uk: 'І в orders, і в customers є колонка `customer_id`. Напишіть просто `customer_id`, і SQLite не зрозуміє, яку з них ви маєте на увазі, тож зупиниться з помилкою «ambiguous column name». Поставте попереду коротку назву таблиці — і все стане ясно. Колонка, що є лише в одній таблиці, працює і без неї, але префікс завжди допомагає читачеві.',
        },
        example: {
          lead: {
            en: 'Our three most frequent buyers. Notice `c.` before `customer_id` in both SELECT and GROUP BY:',
            uk: 'Троє наших найчастіших покупців. Зверніть увагу на `c.` перед `customer_id` і в SELECT, і в GROUP BY:',
          },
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
        title: {
          en: 'Where the money is: revenue comes from order lines',
          uk: 'Де шукати гроші: виторг складається з рядків замовлень',
        },
        text: {
          en: '**Revenue** is all the money that sales bring in. Each order line earned `quantity * unit_price`: how many, times the price of one. Always use `unit_price`, the price actually paid, and not today’s `products.price`. Discounts and price changes make them differ.',
          uk: '**Виторг** — це всі гроші, які приносять продажі. Кожен рядок замовлення приніс `quantity * unit_price`: кількість, помножена на ціну однієї штуки. Завжди беріть `unit_price`, тобто ціну, яку справді заплатили, а не сьогоднішню `products.price`. Через знижки й зміни цін вони відрізняються.',
        },
        example: {
          lead: {
            en: 'The Monstera costs $34 today, but in order 1002 the customer paid $28.80 with a promo code:',
            uk: 'Сьогодні Monstera коштує $34, але в замовленні 1002 клієнт заплатив $28.80 із промокодом:',
          },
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
          en: 'To get revenue per country, you need the country from customers and the money from order_items. These two tables share no key, but orders connects them: customers → orders → order_items. Add one JOIN for each new table, and let each ON link one pair.',
          uk: 'Щоб отримати виторг за країнами, потрібні країна з customers і гроші з order_items. У цих двох таблиць немає спільного ключа, але їх пов’язує orders: customers → orders → order_items. Додавайте по одному JOIN на кожну нову таблицю, і нехай кожен ON з’єднує одну пару.',
        },
        example: {
          lead: {
            en: 'Read it line by line: customers, then their orders, then the lines of those orders:',
            uk: 'Читайте рядок за рядком: клієнти, потім їхні замовлення, потім рядки цих замовлень:',
          },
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
        title: {
          en: 'When some rows have no match: LEFT JOIN keeps them anyway',
          uk: 'Коли для рядка немає пари: LEFT JOIN усе одно його залишає',
        },
        text: {
          en: 'Plain JOIN silently drops customers who never ordered. Sometimes they are exactly the people we’re looking for. **LEFT JOIN** keeps every row of the first table, the one “on the left” of the word JOIN. If a row has no partner, it still appears once, with NULL in the other table’s columns.',
          uk: 'Звичайний JOIN мовчки відкидає клієнтів, які ніколи не замовляли. А іноді саме їх ми й шукаємо. **LEFT JOIN** залишає кожен рядок першої таблиці, тієї, що «ліворуч» від слова JOIN. Якщо рядок не має пари, він усе одно з’являється один раз, а в колонках іншої таблиці стоїть NULL.',
        },
        syntax: {
          form: {
            en: 'FROM table_a\nLEFT JOIN table_b ON table_b.key = table_a.key',
            uk: 'FROM таблиця_а\nLEFT JOIN таблиця_б ON таблиця_б.ключ = таблиця_а.ключ',
          },
          parts: [
            {
              name: { en: 'FROM table_a', uk: 'FROM таблиця_а' },
              about: {
                en: 'The left table. All of its rows stay.',
                uk: 'Ліва таблиця. Усі її рядки залишаються.',
              },
            },
            {
              name: { en: 'LEFT JOIN table_b', uk: 'LEFT JOIN таблиця_б' },
              about: {
                en: 'The right table. Its columns are filled in where there’s a match.',
                uk: 'Права таблиця. Її колонки заповнені там, де є пара.',
              },
            },
            {
              name: 'ON … = …',
              about: {
                en: 'How the rows match, just as in JOIN.',
                uk: 'Як збігаються рядки, так само як у JOIN.',
              },
            },
          ],
        },
        example: {
          lead: {
            en: 'Press **Play**, and keep an eye on Hannah, customer 8, who has never ordered. Below is the result of this query.',
            uk: 'Натисніть **Відтворити** і стежте за Hannah, клієнткою 8, яка ніколи не замовляла. Нижче — результат цього запиту.',
          },
          sql: 'SELECT c.customer_id, c.first_name, o.order_id\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.customer_id\nWHERE c.customer_id IN (5, 8, 35);',
          show: 'live',
          demo: {
            kind: 'join',
            join: 'left',
            on: 'customer_id',
            left: {
              table: 'customers',
              columns: ['first_name', 'customer_id'],
              rows: [
                ['Max', 5],
                ['Hannah', 8],
                ['Theo', 35],
              ],
            },
            right: {
              table: 'orders',
              columns: ['customer_id', 'order_id'],
              rows: [
                [35, 1113],
                [5, 1128],
                [5, 1170],
              ],
            },
            captions: [
              {
                en: 'Three customers on the left, their orders on the right. FROM names customers, so that’s the left table.',
                uk: 'Ліворуч три клієнти, праворуч їхні замовлення. У FROM стоїть customers, тож це ліва таблиця.',
              },
              {
                en: 'ON compares `customer_id`. Max finds two orders and Theo one. Hannah finds none.',
                uk: 'ON порівнює `customer_id`. Max знаходить два замовлення, Theo — одне. Hannah — жодного.',
              },
              {
                en: 'Plain JOIN would drop Hannah here. LEFT JOIN keeps every row of the left table, so she stays, with NULL where an order would be.',
                uk: 'Звичайний JOIN тут відкинув би Hannah. LEFT JOIN залишає кожен рядок лівої таблиці, тож вона лишається, а на місці замовлення — NULL.',
              },
            ],
          },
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
          en: 'Those NULLs are more than empty cells: they mark the rows that found no partner. Keep only them with `WHERE o.order_id IS NULL`, and you get what’s **missing**: customers who never ordered, products nobody bought. Check a column that always has a value in real rows, and the key is the safest choice.',
          uk: 'Ці NULL — не просто порожні клітинки: вони позначають рядки, які не знайшли пари. Залиште лише їх через `WHERE o.order_id IS NULL` — і отримаєте те, чого **бракує**: клієнтів, які ніколи не замовляли, або товари, яких ніхто не купив. Перевіряйте колонку, яка в справжніх рядках завжди заповнена; найнадійніше — ключ.',
        },
        example: {
          lead: {
            en: 'How many customers have never ordered?',
            uk: 'Скільки клієнтів ніколи не замовляли?',
          },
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
          en: 'Be careful when you count after a LEFT JOIN. Hannah has no orders, but she still has one row in the result. `COUNT(*)` counts that row and says 1, which is wrong. Count a column from the right table instead: `COUNT(o.order_id)` skips the NULL and gives 0.',
          uk: 'Рахуючи після LEFT JOIN, будьте уважні. У Hannah немає замовлень, але один рядок у результаті вона все одно має. `COUNT(*)` порахує цей рядок і скаже 1, а це неправильно. Натомість рахуйте колонку з правої таблиці: `COUNT(o.order_id)` пропустить NULL і дасть 0.',
        },
        example: {
          lead: {
            en: 'Orders per customer, zeros included:',
            uk: 'Замовлення кожного клієнта разом із нулями:',
          },
          sql: 'SELECT c.customer_id, c.first_name, COUNT(o.order_id) AS orders\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.customer_id\nWHERE c.customer_id IN (5, 8, 35)\nGROUP BY c.customer_id, c.first_name;',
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
        title: {
          en: 'A trap in totals: JOIN repeats an order for each of its lines',
          uk: 'Пастка в підсумках: JOIN повторює замовлення для кожного його рядка',
        },
        text: {
          en: 'You’ve seen that a row with several partners is repeated. That’s fine for lists, but dangerous for totals. Join orders to order_items, and each order appears once **per line**, together with everything it carries, including its shipping cost.',
          uk: 'Ви вже бачили, що рядок із кількома парами повторюється. Для списків це не страшно, а для підсумків небезпечно. З’єднайте orders з order_items — і кожне замовлення з’явиться стільки разів, **скільки в ньому рядків**, разом з усім, що в ньому є, зокрема з вартістю доставки.',
        },
        example: {
          lead: {
            en: 'Order 1075 has 3 lines, so its $6.95 shipping shows up 3 times:',
            uk: 'Замовлення 1075 має 3 рядки, тож його доставка за $6.95 з’являється 3 рази:',
          },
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
          en: 'So think about what each column belongs to. Shipping belongs to the **order**: add it up from orders alone, without the join. Quantity belongs to the **line**, so it’s safe to add after the join. And to count orders after a join, count each number once with `COUNT(DISTINCT o.order_id)`.',
          uk: 'Тож думайте, чому належить кожна колонка. Доставка належить **замовленню**: підсумовуйте її лише з orders, без з’єднання. Кількість належить **рядку**, тож після з’єднання її додавати безпечно. А щоб порахувати замовлення після з’єднання, рахуйте кожен номер один раз: `COUNT(DISTINCT o.order_id)`.',
        },
        example: {
          lead: {
            en: 'Two counts of the same joined rows:',
            uk: 'Два підрахунки тих самих з’єднаних рядків:',
          },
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
        title: {
          en: 'The other kinds of JOIN: RIGHT JOIN is LEFT the other way round',
          uk: 'Інші види JOIN: RIGHT JOIN — це LEFT навпаки',
        },
        text: {
          en: '**RIGHT JOIN** keeps every row of the **second** table, matched or not. It’s written just like LEFT JOIN. Most people simply swap the tables and write LEFT JOIN, because it’s easier to think “start with everything I want to keep”. But you’ll meet RIGHT JOIN in other people’s queries, so it’s good to recognise it.',
          uk: '**RIGHT JOIN** залишає кожен рядок **другої** таблиці, є в нього пара чи ні. Пишеться він так само, як LEFT JOIN. Більшість просто міняє таблиці місцями й пише LEFT JOIN, бо легше думати «почну з того, що хочу залишити повністю». Але RIGHT JOIN ви зустрінете в чужих запитах, тож варто його впізнавати.',
        },
        example: {
          lead: {
            en: 'Every accessory, sold or not, with the number of its order lines:',
            uk: 'Кожен товар з Accessories, проданий чи ні, з кількістю рядків замовлень:',
          },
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
          en: '**FULL JOIN** is LEFT and RIGHT together: it keeps every row of both tables. Rows without a partner on either side get NULLs. So one query can show both kinds of gaps: a product nobody bought, and an order line whose product is gone.',
          uk: '**FULL JOIN** — це LEFT і RIGHT разом: він залишає кожен рядок обох таблиць. Рядки без пари з будь-якого боку отримують NULL. Тож один запит може показати обидва види прогалин: товар, якого ніхто не купив, і рядок замовлення, чийого товару вже немає.',
        },
        example: {
          lead: {
            en: 'How many rows there are, and how many have each side filled in:',
            uk: 'Скільки всього рядків і в скількох заповнена кожна сторона:',
          },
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
          en: '**CROSS JOIN** has no ON, because nothing has to match. It pairs every row of one table with every row of the other. With 30 products and 3 gift wraps, that makes 90 rows. Use it when you really want all the combinations, and be careful with big tables: the number of rows multiplies fast.',
          uk: '**CROSS JOIN** не має ON, бо нічого не має збігатися. Він поєднує кожен рядок однієї таблиці з кожним рядком іншої. 30 товарів і 3 види пакування — це 90 рядків. Використовуйте його, коли справді потрібні всі комбінації, і будьте обережні з великими таблицями: кількість рядків зростає дуже швидко.',
        },
        example: {
          lead: {
            en: 'The Peace Lily with each of our 3 gift wraps:',
            uk: 'Peace Lily з кожним із 3 видів подарункового пакування:',
          },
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
