import type { Task } from '../types'

const revenue = 'oi.quantity * oi.unit_price'

/**
 * Level 6 · Connecting the dots. Leo and Priya ask; order_items and gift_wraps arrive.
 * Lessons sit before tasks 1, 2, 6, 10, 16, 22 and 26. Tasks 4, 12–15, 24 and 30 bring
 * back WHERE, ORDER BY with LIMIT, SUBSTR months, COUNT(DISTINCT) and the cancelled rule.
 */
export const level6: Task[] = [
  // Keys
  {
    id: 'l6-order-1001',
    title: { en: 'Inside order 1001', uk: 'Що всередині замовлення 1001' },
    from: 'priya',
    message: {
      en: 'Order lines are in the database now! Let’s look at our very first order: show every column of order 1001’s lines in `order_items`.',
      uk: 'Рядки замовлень тепер у базі даних! Подивімося на наше найперше замовлення: покажіть усі колонки рядків замовлення 1001 в `order_items`.',
    },
    reply: {
      en: 'Product 1 and product 16, one of each. I’d love to see their names, though.',
      uk: 'Товар 1 і товар 16, по одному. Але хотілося б бачити їхні назви.',
    },
    solution: 'SELECT *\nFROM order_items\nWHERE order_id = 1001;',
    hints: [
      {
        en: 'The lines live in `order_items`, and each line knows its `order_id`.',
        uk: 'Рядки зберігаються в `order_items`, і кожен рядок знає свій `order_id`.',
      },
      {
        en: '`SELECT * FROM order_items WHERE order_id = …`',
        uk: '`SELECT * FROM order_items WHERE order_id = …`',
      },
    ],
  },

  // INNER JOIN
  {
    id: 'l6-orders-with-names',
    title: { en: 'Names next to orders', uk: 'Імена поруч із замовленнями' },
    from: 'leo',
    message: {
      en: 'Order numbers mean nothing to me. Show every order’s `order_id` and `order_date`, next to the first and last name of the customer who placed it.',
      uk: 'Номери замовлень мені нічого не кажуть. Покажіть `order_id` і `order_date` кожного замовлення поруч з ім’ям і прізвищем клієнта, який його зробив.',
    },
    reply: {
      en: 'Now that’s readable. People, not numbers!',
      uk: 'Ось тепер це можна читати. Люди, а не номери!',
    },
    solution:
      'SELECT orders.order_id, orders.order_date, customers.first_name, customers.last_name\nFROM orders\nJOIN customers ON customers.customer_id = orders.customer_id;',
    hints: [
      {
        en: 'Start FROM orders, then JOIN customers. The two tables share `customer_id`.',
        uk: 'Почніть FROM orders, потім JOIN customers. Спільна колонка двох таблиць — `customer_id`.',
      },
      {
        en: '`JOIN customers ON customers.customer_id = orders.customer_id`',
        uk: '`JOIN customers ON customers.customer_id = orders.customer_id`',
      },
    ],
    check: { requires: ['JOIN'] },
  },
  {
    id: 'l6-order-1002-products',
    title: { en: 'What was in order 1002', uk: 'Що було в замовленні 1002' },
    from: 'priya',
    message: {
      en: 'Show me what order 1002 contained: each product’s name and the quantity.',
      uk: 'Покажіть, що було в замовленні 1002: назву кожного товару й кількість.',
    },
    reply: {
      en: 'Four products, two Spider Plants. A real plant lover!',
      uk: 'Чотири товари, дві Spider Plant. Справжня любителька рослин!',
    },
    solution:
      'SELECT products.name, order_items.quantity\nFROM order_items\nJOIN products ON products.product_id = order_items.product_id\nWHERE order_items.order_id = 1002;',
    hints: [
      {
        en: 'Join `order_items` to `products` on `product_id`, to get the names.',
        uk: 'З’єднайте `order_items` із `products` за `product_id`, щоб отримати назви.',
      },
      {
        en: 'Then keep only order 1002 with WHERE, after the JOIN.',
        uk: 'Потім залиште лише замовлення 1002 через WHERE, після JOIN.',
      },
    ],
    check: { requires: ['JOIN'] },
  },
  {
    id: 'l6-canadian-orders',
    title: { en: 'Orders from Canada', uk: 'Замовлення з Канади' },
    from: 'leo',
    message: {
      en: 'Which orders came from Canadian customers? Show the `order_id`, the `order_date` and the customer’s city.',
      uk: 'Які замовлення надійшли від клієнтів із Канади? Покажіть `order_id`, `order_date` і місто клієнта.',
    },
    reply: {
      en: '59 orders from Canada. That’s a market worth our time.',
      uk: '59 замовлень із Канади. Цей ринок вартий нашого часу.',
    },
    solution:
      "SELECT orders.order_id, orders.order_date, customers.city\nFROM orders\nJOIN customers ON customers.customer_id = orders.customer_id\nWHERE customers.country = 'Canada';",
    hints: [
      {
        en: 'The country is in `customers`, the orders in `orders`: join them on `customer_id`.',
        uk: 'Країна — у `customers`, замовлення — в `orders`: з’єднайте їх за `customer_id`.',
      },
      {
        en: "After the join, filter with `WHERE customers.country = 'Canada'`.",
        uk: "Після з’єднання відфільтруйте через `WHERE customers.country = 'Canada'`.",
      },
    ],
    check: { requires: ['JOIN'] },
  },
  {
    id: 'l6-predict-lost-line',
    kind: 'predict',
    title: { en: 'A product that’s gone', uk: 'Товар, якого вже немає' },
    from: 'priya',
    message: {
      en: '`order_items` has 490 rows. One of them, item 178, is for product 31, which we stopped selling, so it’s no longer in `products`. Without running it: how many rows will this query return?',
      uk: '`order_items` має 490 рядків. Один із них, рядок 178, — для товару 31, який ми більше не продаємо, тож його вже немає в `products`. Не виконуючи запит, скажіть: скільки рядків він поверне?',
    },
    reply: {
      en: '489. The old product’s line quietly disappears. Good to know before we add up revenue!',
      uk: '489. Рядок старого товару тихо зникає. Добре знати це до того, як рахувати виторг!',
    },
    query:
      'SELECT order_items.item_id, products.name\nFROM order_items\nJOIN products ON products.product_id = order_items.product_id;',
    question: { en: 'How many rows will it return?', uk: 'Скільки рядків він поверне?' },
    options: [
      {
        label: '490',
        why: {
          en: 'Item 178 has no matching product, and JOIN keeps only rows that found a partner.',
          uk: 'Рядок 178 не має відповідного товару, а JOIN залишає лише рядки, що знайшли пару.',
        },
      },
      {
        label: '489',
        why: {
          en: 'Yes. JOIN drops item 178, because product 31 isn’t in products.',
          uk: 'Так. JOIN відкидає рядок 178, бо товару 31 немає в products.',
        },
      },
      {
        label: '30',
        why: {
          en: 'Each order line keeps its own row; products are repeated, not merged.',
          uk: 'Кожен рядок замовлення має свій рядок результату; товари повторюються, а не зливаються.',
        },
      },
    ],
    answer: 1,
    verify: (result) => String(result.rows.length),
  },

  // Aliases
  {
    id: 'l6-june-emails',
    title: { en: 'June customers to thank', uk: 'Червневі клієнти, яким подякуємо' },
    from: 'leo',
    message: {
      en: 'I’m emailing everyone who ordered in June. For each June order, show the `order_id`, the customer’s first name and email. Short table names will save you typing!',
      uk: 'Я надсилаю листи всім, хто замовляв у червні. Для кожного червневого замовлення покажіть `order_id`, ім’я та email клієнта. Короткі назви таблиць заощадять вам час!',
    },
    reply: {
      en: '53 orders. Time to write a nice thank-you email.',
      uk: '53 замовлення. Час написати гарного листа з подякою.',
    },
    solution:
      "SELECT o.order_id, c.first_name, c.email\nFROM orders o\nJOIN customers c ON c.customer_id = o.customer_id\nWHERE o.order_date >= '2026-06-01';",
    hints: [
      {
        en: 'Name the tables right after them: `FROM orders o JOIN customers c ON …`',
        uk: 'Назвіть таблиці одразу після них: `FROM orders o JOIN customers c ON …`',
      },
      {
        en: "Then use the short names everywhere: `c.email`, `o.order_date >= '2026-06-01'`.",
        uk: "Потім використовуйте короткі назви всюди: `c.email`, `o.order_date >= '2026-06-01'`.",
      },
    ],
    check: { requires: ['JOIN'] },
  },
  {
    id: 'l6-fix-ambiguous',
    kind: 'fix',
    title: { en: 'Which customer_id?', uk: 'Який customer_id?' },
    from: 'leo',
    message: {
      en: 'I wanted each order’s number next to the customer’s number and first name, but this stops with an error about an “ambiguous column”. Can you fix it?',
      uk: 'Я хотів номер кожного замовлення поруч із номером і ім’ям клієнта, але запит зупиняється з помилкою про «ambiguous column». Виправте, будь ласка.',
    },
    reply: {
      en: 'Works now. So “ambiguous” means SQL didn’t know which table to look in.',
      uk: 'Тепер працює. Отже, «ambiguous» означає, що SQL не знав, у якій таблиці шукати.',
    },
    broken:
      'SELECT customer_id, first_name, order_id\nFROM customers c\nJOIN orders o ON c.customer_id = o.customer_id;',
    solution:
      'SELECT c.customer_id, c.first_name, o.order_id\nFROM customers c\nJOIN orders o ON c.customer_id = o.customer_id;',
    hints: [
      {
        en: 'Both tables have a `customer_id` column. SQL needs to know which one you mean.',
        uk: 'Обидві таблиці мають колонку `customer_id`. SQL має знати, яку з них ви маєте на увазі.',
      },
      {
        en: 'Put a table’s short name in front of it in SELECT: `c.customer_id`.',
        uk: 'Поставте перед нею в SELECT коротку назву таблиці: `c.customer_id`.',
      },
    ],
  },
  {
    id: 'l6-two-emmas',
    title: { en: 'The two Emma Wilsons', uk: 'Дві Емми Вілсон' },
    from: 'leo',
    message: {
      en: 'Remember the two Emma Wilsons? For each of them, show the `customer_id`, the city and how many orders she placed.',
      uk: 'Пам’ятаєте двох Емм Вілсон? Для кожної покажіть `customer_id`, місто і скільки замовлень вона зробила.',
    },
    reply: {
      en: 'Six from Portland, three from Seattle. Grouping by the ID keeps them apart.',
      uk: 'Шість із Портленда, три із Сіетла. Групування за ID не дає їх змішати.',
    },
    solution:
      "SELECT c.customer_id, c.city, COUNT(*)\nFROM customers c\nJOIN orders o ON o.customer_id = c.customer_id\nWHERE c.first_name = 'Emma' AND c.last_name = 'Wilson'\nGROUP BY c.customer_id, c.city;",
    hints: [
      {
        en: "Join customers and orders, and keep `c.first_name = 'Emma' AND c.last_name = 'Wilson'`.",
        uk: "З’єднайте customers і orders і залиште `c.first_name = 'Emma' AND c.last_name = 'Wilson'`.",
      },
      {
        en: 'Group by the customer’s ID (and city), not the name, then COUNT.',
        uk: 'Групуйте за ID клієнтки (і містом), а не за іменем, потім COUNT.',
      },
    ],
    check: { requires: ['JOIN', 'GROUP BY'] },
  },
  {
    id: 'l6-orders-by-source',
    title: { en: 'Orders by source', uk: 'Замовлення за джерелом' },
    from: 'leo',
    message: {
      en: 'Which channel brings the most orders, not just customers? Show each customer `source` and the number of orders placed by customers from it.',
      uk: 'Який канал приносить найбільше замовлень, а не лише клієнтів? Покажіть кожне `source` клієнтів і кількість замовлень від клієнтів із нього.',
    },
    reply: {
      en: 'Friend wins with 85 orders, though Instagram brought more customers. Referred people keep coming back!',
      uk: 'Перемагає Friend із 85 замовленнями, хоча Instagram привів більше клієнтів. Ті, кого порадили друзі, повертаються знову!',
    },
    solution:
      'SELECT c.source, COUNT(*)\nFROM orders o\nJOIN customers c ON c.customer_id = o.customer_id\nGROUP BY c.source;',
    hints: [
      {
        en: 'The source is in customers, the orders in orders. Join them first.',
        uk: 'Джерело — у customers, замовлення — в orders. Спершу з’єднайте їх.',
      },
      {
        en: 'Then `GROUP BY c.source` and count. Customers with no source form a NULL group.',
        uk: 'Потім `GROUP BY c.source` і порахуйте. Клієнти без джерела утворять групу NULL.',
      },
    ],
    check: { requires: ['JOIN'] },
  },

  // Revenue and three tables
  {
    id: 'l6-total-revenue',
    title: { en: 'Total revenue', uk: 'Загальний виторг' },
    from: 'priya',
    message: {
      en: 'The big number: how much did all the order lines bring in? That’s quantity times the price paid, added up over every line.',
      uk: 'Велике число: скільки принесли всі рядки замовлень? Це кількість, помножена на сплачену ціну, і все це разом по кожному рядку.',
    },
    reply: {
      en: 'Over $12,000 in six months. Maya will be pleased.',
      uk: 'Понад $12,000 за пів року. Мая буде задоволена.',
    },
    solution: 'SELECT SUM(quantity * unit_price)\nFROM order_items;',
    hints: [
      {
        en: 'Each line earned `quantity * unit_price`. No join needed: it’s all in `order_items`.',
        uk: 'Кожен рядок приніс `quantity * unit_price`. З’єднання не потрібне: усе є в `order_items`.',
      },
      {
        en: 'Add it up with SUM: `SUM(quantity * unit_price)`.',
        uk: 'Додайте це через SUM: `SUM(quantity * unit_price)`.',
      },
    ],
  },
  {
    id: 'l6-revenue-per-product',
    title: { en: 'Revenue per product', uk: 'Виторг за товарами' },
    from: 'priya',
    message: {
      en: 'For each product that has sold: its name, how many units we sold and the revenue it brought, rounded to 2 decimal places.',
      uk: 'Для кожного проданого товару: назва, скільки одиниць ми продали і скільки виторгу він приніс, з округленням до 2 знаків після коми.',
    },
    reply: {
      en: 'That’s the table I’ll look at every week from now on.',
      uk: 'Тепер я щотижня дивитимуся саме на цю таблицю.',
    },
    solution: `SELECT p.name, SUM(oi.quantity), ROUND(SUM(${revenue}), 2)\nFROM order_items oi\nJOIN products p ON p.product_id = oi.product_id\nGROUP BY p.name;`,
    hints: [
      {
        en: 'Join `order_items` to `products` for the names, then group by `p.name`.',
        uk: 'З’єднайте `order_items` із `products`, щоб отримати назви, потім групуйте за `p.name`.',
      },
      {
        en: '`SUM(oi.quantity)` for units, `ROUND(SUM(oi.quantity * oi.unit_price), 2)` for revenue.',
        uk: '`SUM(oi.quantity)` — для одиниць, `ROUND(SUM(oi.quantity * oi.unit_price), 2)` — для виторгу.',
      },
    ],
    check: { requires: ['JOIN', 'GROUP BY'] },
  },
  {
    id: 'l6-top-units',
    title: { en: 'Best sellers by units', uk: 'Хіти продажів за кількістю' },
    from: 'leo',
    message: {
      en: 'Which 3 products sold the most units? Show the name and the units, most first.',
      uk: 'Які 3 товари продалися найбільшою кількістю? Покажіть назву й кількість одиниць, від найбільшої.',
    },
    reply: {
      en: 'Echeveria, by miles: 104 units. Small, cheap and cute.',
      uk: 'Echeveria, з величезним відривом: 104 одиниці. Маленька, дешева й мила.',
    },
    solution:
      'SELECT p.name, SUM(oi.quantity) AS units\nFROM order_items oi\nJOIN products p ON p.product_id = oi.product_id\nGROUP BY p.name\nORDER BY units DESC\nLIMIT 3;',
    hints: [
      {
        en: 'Same join and grouping as revenue per product, with `SUM(oi.quantity)`.',
        uk: 'Те саме з’єднання і групування, що й для виторгу за товарами, із `SUM(oi.quantity)`.',
      },
      {
        en: 'Name it with AS, then `ORDER BY units DESC LIMIT 3`.',
        uk: 'Назвіть через AS, а потім `ORDER BY units DESC LIMIT 3`.',
      },
    ],
    check: { orderMatters: true, requires: ['JOIN'] },
  },
  {
    id: 'l6-top-revenue',
    title: { en: 'Best sellers by revenue', uk: 'Хіти продажів за виторгом' },
    from: 'leo',
    message: {
      en: 'And which 3 products brought in the most revenue? Name and revenue, rounded to 2 decimal places, highest first.',
      uk: 'А які 3 товари принесли найбільше виторгу? Назва й виторг, з округленням до 2 знаків після коми, від найбільшого.',
    },
    reply: {
      en: 'The Monstera! It sold far fewer units than the Echeveria but earned more than twice as much.',
      uk: 'Monstera! Її продали набагато менше, ніж Echeveria, але вона заробила більш ніж удвічі більше.',
    },
    solution: `SELECT p.name, ROUND(SUM(${revenue}), 2) AS revenue\nFROM order_items oi\nJOIN products p ON p.product_id = oi.product_id\nGROUP BY p.name\nORDER BY revenue DESC\nLIMIT 3;`,
    hints: [
      {
        en: 'Revenue per product is `SUM(oi.quantity * oi.unit_price)` after joining products.',
        uk: 'Виторг за товаром — це `SUM(oi.quantity * oi.unit_price)` після з’єднання з products.',
      },
      {
        en: 'Round it, name it `revenue`, and sort by it, largest first, keeping 3 rows.',
        uk: 'Округліть, назвіть `revenue` і відсортуйте за ним від найбільшого, залишивши 3 рядки.',
      },
    ],
    check: { orderMatters: true, requires: ['JOIN'] },
  },
  {
    id: 'l6-revenue-by-city',
    title: { en: 'Revenue by city', uk: 'Виторг за містами' },
    from: 'leo',
    message: {
      en: 'Which 5 cities bring in the most revenue? Show the city and its revenue, rounded to 2 decimal places, highest first. You’ll need three tables.',
      uk: 'Які 5 міст приносять найбільше виторгу? Покажіть місто і його виторг, з округленням до 2 знаків після коми, від найбільшого. Знадобляться три таблиці.',
    },
    reply: {
      en: 'Seattle, Boston, Portland… and nearly $1,000 from customers with no city at all! Priya really needs those addresses.',
      uk: 'Сіетл, Бостон, Портленд… і майже $1,000 від клієнтів зовсім без міста! Прії справді потрібні ці адреси.',
    },
    solution: `SELECT c.city, ROUND(SUM(${revenue}), 2) AS revenue\nFROM customers c\nJOIN orders o ON o.customer_id = c.customer_id\nJOIN order_items oi ON oi.order_id = o.order_id\nGROUP BY c.city\nORDER BY revenue DESC\nLIMIT 5;`,
    hints: [
      {
        en: 'Chain the joins: customers → orders (on `customer_id`) → order_items (on `order_id`).',
        uk: 'Ланцюжок з’єднань: customers → orders (за `customer_id`) → order_items (за `order_id`).',
      },
      {
        en: 'Group by `c.city`, sum the line revenue, then sort and keep 5.',
        uk: 'Групуйте за `c.city`, підсумуйте виторг рядків, потім відсортуйте й залиште 5.',
      },
    ],
    check: { orderMatters: true, requires: ['JOIN'] },
  },
  {
    id: 'l6-monstera-prices',
    title: { en: 'What people paid for the Monstera', uk: 'Скільки платили за Monstera' },
    from: 'priya',
    message: {
      en: 'Our Monstera Deliciosa costs $34 today, but did people always pay that? For each month, show the lowest and the highest price paid for it.',
      uk: 'Monstera Deliciosa сьогодні коштує $34, але чи завжди за неї стільки платили? Для кожного місяця покажіть найнижчу й найвищу сплачену за неї ціну.',
    },
    reply: {
      en: '$32 until March, with discounts down to $28.80, then $34 from April. Prices in orders tell the real story.',
      uk: '$32 до березня, зі знижками аж до $28.80, а з квітня — $34. Ціни в замовленнях розповідають справжню історію.',
    },
    solution:
      "SELECT SUBSTR(o.order_date, 1, 7) AS month, MIN(oi.unit_price), MAX(oi.unit_price)\nFROM order_items oi\nJOIN orders o ON o.order_id = oi.order_id\nJOIN products p ON p.product_id = oi.product_id\nWHERE p.name = 'Monstera Deliciosa'\nGROUP BY month;",
    hints: [
      {
        en: 'You need three tables: order_items for prices, orders for dates, products for the name.',
        uk: 'Потрібні три таблиці: order_items — для цін, orders — для дат, products — для назви.',
      },
      {
        en: 'Group by `SUBSTR(o.order_date, 1, 7)`, with `MIN(oi.unit_price)` and `MAX(oi.unit_price)`.',
        uk: 'Групуйте за `SUBSTR(o.order_date, 1, 7)`, із `MIN(oi.unit_price)` і `MAX(oi.unit_price)`.',
      },
    ],
    check: { requires: ['JOIN'] },
  },

  // LEFT JOIN
  {
    id: 'l6-every-customer',
    title: { en: 'Every customer, every count', uk: 'Кожен клієнт, кожна кількість' },
    from: 'leo',
    message: {
      en: 'Show every customer with their number of orders: `customer_id`, first name, last name and the count. Customers who never ordered should be there too, with 0.',
      uk: 'Покажіть кожного клієнта з кількістю його замовлень: `customer_id`, ім’я, прізвище й кількість. Клієнти, які ніколи не замовляли, теж мають бути, з 0.',
    },
    reply: {
      en: 'All 80, zeros included. Now I can see exactly who needs a nudge.',
      uk: 'Усі 80, разом із нулями. Тепер я точно бачу, кого варто підштовхнути.',
    },
    solution:
      'SELECT c.customer_id, c.first_name, c.last_name, COUNT(o.order_id)\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.customer_id\nGROUP BY c.customer_id, c.first_name, c.last_name;',
    hints: [
      {
        en: 'LEFT JOIN from customers keeps those with no orders.',
        uk: 'LEFT JOIN від customers зберігає тих, хто не має замовлень.',
      },
      {
        en: 'Count `o.order_id`, not `*`, so customers without orders get 0.',
        uk: 'Рахуйте `o.order_id`, а не `*`, щоб клієнти без замовлень отримали 0.',
      },
    ],
    check: { requires: ['LEFT JOIN'] },
  },
  {
    id: 'l6-never-ordered',
    title: { en: 'Signed up, never bought', uk: 'Зареєструвалися, але не купили' },
    from: 'leo',
    message: {
      en: 'I want to send a welcome discount to customers who signed up but never ordered. Show their first name, last name and email.',
      uk: 'Хочу надіслати вітальну знижку клієнтам, які зареєструвалися, але так і не замовили. Покажіть їхні ім’я, прізвище й email.',
    },
    reply: {
      en: 'Twelve people. The welcome emails go out tomorrow!',
      uk: 'Дванадцять людей. Вітальні листи підуть завтра!',
    },
    solution:
      'SELECT c.first_name, c.last_name, c.email\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.customer_id\nWHERE o.order_id IS NULL;',
    hints: [
      {
        en: 'LEFT JOIN orders onto customers: those who never ordered get NULL order columns.',
        uk: 'Приєднайте orders до customers через LEFT JOIN: у тих, хто не замовляв, колонки замовлення будуть NULL.',
      },
      {
        en: 'Keep only them: `WHERE o.order_id IS NULL`.',
        uk: 'Залиште лише їх: `WHERE o.order_id IS NULL`.',
      },
    ],
    check: { requires: ['LEFT JOIN'] },
  },
  {
    id: 'l6-fix-never-sold',
    kind: 'fix',
    title: { en: 'The product nobody bought', uk: 'Товар, якого ніхто не купив' },
    from: 'priya',
    message: {
      en: 'I wanted the products that have never been sold, but this returns nothing. I’m sure there’s at least one. Can you fix it?',
      uk: 'Я хотіла знайти товари, які жодного разу не продали, але запит нічого не повертає. Я впевнена, що такий є щонайменше один. Виправте, будь ласка.',
    },
    reply: {
      en: 'The Bonsai Starter Kit. Our most expensive product, and nobody bought it. Something to think about.',
      uk: 'Bonsai Starter Kit. Наш найдорожчий товар, і ніхто його не купив. Є над чим подумати.',
    },
    broken:
      'SELECT p.name\nFROM products p\nJOIN order_items oi ON oi.product_id = p.product_id\nWHERE oi.item_id IS NULL;',
    solution:
      'SELECT p.name\nFROM products p\nLEFT JOIN order_items oi ON oi.product_id = p.product_id\nWHERE oi.item_id IS NULL;',
    hints: [
      {
        en: 'A plain JOIN drops products without order lines, so there’s nothing left to find.',
        uk: 'Звичайний JOIN відкидає товари без рядків замовлень, тож знаходити вже нічого.',
      },
      {
        en: 'Make it a LEFT JOIN, so unsold products stay, with NULL order lines.',
        uk: 'Зробіть його LEFT JOIN, щоб непродані товари залишилися з NULL у рядках замовлень.',
      },
    ],
  },
  {
    id: 'l6-predict-left-rows',
    kind: 'predict',
    title: { en: 'How many rows with LEFT JOIN?', uk: 'Скільки рядків із LEFT JOIN?' },
    from: 'leo',
    message: {
      en: 'Here are the facts: 80 customers, 240 orders, and 12 customers who never ordered. Without running it: how many rows will this LEFT JOIN return?',
      uk: 'Ось факти: 80 клієнтів, 240 замовлень і 12 клієнтів, які ніколи не замовляли. Не виконуючи запит, скажіть: скільки рядків поверне цей LEFT JOIN?',
    },
    reply: {
      en: '252: every order once, plus one row for each of the 12. It adds up!',
      uk: '252: кожне замовлення один раз плюс по рядку для кожного з 12. Усе сходиться!',
    },
    query:
      'SELECT c.customer_id, o.order_id\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.customer_id;',
    question: { en: 'How many rows will it return?', uk: 'Скільки рядків він поверне?' },
    options: [
      {
        label: '80',
        why: {
          en: 'Customers with several orders appear once per order, so there are more rows than customers.',
          uk: 'Клієнти з кількома замовленнями з’являються по разу на кожне замовлення, тож рядків більше, ніж клієнтів.',
        },
      },
      {
        label: '240',
        why: {
          en: 'That’s what plain JOIN gives. LEFT JOIN adds the 12 customers without orders.',
          uk: 'Стільки дав би звичайний JOIN. LEFT JOIN додає 12 клієнтів без замовлень.',
        },
      },
      {
        label: '252',
        why: {
          en: 'Yes: 240 rows for the orders, plus 12 rows with NULL for the customers who never ordered.',
          uk: 'Так: 240 рядків для замовлень плюс 12 рядків із NULL для клієнтів, які не замовляли.',
        },
      },
    ],
    answer: 2,
    verify: (result) => String(result.rows.length),
  },
  {
    id: 'l6-canada-with-zeros',
    title: { en: 'Canadian customers, zeros included', uk: 'Клієнти з Канади разом із нулями' },
    from: 'leo',
    message: {
      en: 'For the Canada campaign: show every Canadian customer’s first name, last name and number of orders, including those with none.',
      uk: 'Для кампанії в Канаді: покажіть ім’я, прізвище й кількість замовлень кожного клієнта з Канади, включно з тими, хто не замовляв.',
    },
    reply: {
      en: 'There are a few zeros in Canada too. They get the welcome discount first.',
      uk: 'У Канаді теж є кілька нулів. Вони першими отримають вітальну знижку.',
    },
    solution:
      "SELECT c.first_name, c.last_name, COUNT(o.order_id)\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.customer_id\nWHERE c.country = 'Canada'\nGROUP BY c.customer_id, c.first_name, c.last_name;",
    hints: [
      {
        en: "LEFT JOIN from customers, and filter on the customers side: `WHERE c.country = 'Canada'`.",
        uk: "LEFT JOIN від customers і фільтр на боці клієнтів: `WHERE c.country = 'Canada'`.",
      },
      {
        en: 'Group by the customer (use `c.customer_id` too) and count `o.order_id`.',
        uk: 'Групуйте за клієнтом (додайте й `c.customer_id`) і рахуйте `o.order_id`.',
      },
    ],
    check: { requires: ['LEFT JOIN'] },
  },
  {
    id: 'l6-orphan-line',
    title: { en: 'The line without a product', uk: 'Рядок без товару' },
    from: 'priya',
    message: {
      en: 'Revenue per product adds up to $18 less than total revenue. I bet it’s an order line whose product no longer exists. Find it: show the `item_id`, `order_id` and `product_id`.',
      uk: 'Виторг за товарами в сумі на $18 менший за загальний. Б’юся об заклад, що це рядок замовлення, товару якого вже немає. Знайдіть його: покажіть `item_id`, `order_id` і `product_id`.',
    },
    reply: {
      en: 'Item 178, for product 31. Mystery solved: that’s the missing $18.',
      uk: 'Рядок 178, для товару 31. Загадку розгадано: ось ці $18.',
    },
    solution:
      'SELECT oi.item_id, oi.order_id, oi.product_id\nFROM order_items oi\nLEFT JOIN products p ON p.product_id = oi.product_id\nWHERE p.product_id IS NULL;',
    hints: [
      {
        en: 'This time start FROM order_items and LEFT JOIN products, so every line stays.',
        uk: 'Цього разу почніть FROM order_items і приєднайте products через LEFT JOIN, щоб кожен рядок залишився.',
      },
      {
        en: 'Lines with no matching product have NULL product columns: `WHERE p.product_id IS NULL`.',
        uk: 'У рядків без відповідного товару колонки товару — NULL: `WHERE p.product_id IS NULL`.',
      },
    ],
    check: { requires: ['LEFT JOIN'] },
  },

  // Multiplied rows
  {
    id: 'l6-predict-shipping',
    kind: 'predict',
    title: { en: 'Shipping, three times over', uk: 'Доставка тричі' },
    from: 'priya',
    message: {
      en: 'Order 1037 has 3 order lines and cost $6.95 to ship. Without running it: what will this query give?',
      uk: 'Замовлення 1037 має 3 рядки, а доставка коштувала $6.95. Не виконуючи запит, скажіть: що він дасть?',
    },
    reply: {
      en: '$20.85 for a $6.95 delivery. So that’s how shipping totals go wrong.',
      uk: '$20.85 за доставку в $6.95. Ось як псуються підсумки доставки.',
    },
    query:
      'SELECT SUM(o.shipping_cost)\nFROM orders o\nJOIN order_items oi ON oi.order_id = o.order_id\nWHERE o.order_id = 1037;',
    question: { en: 'What does it return?', uk: 'Що він поверне?' },
    options: [
      {
        label: '6.95',
        why: {
          en: 'The order is repeated on each of its 3 lines, and its shipping with it.',
          uk: 'Замовлення повторюється в кожному з 3 рядків, а разом із ним і доставка.',
        },
      },
      {
        label: '20.85',
        why: {
          en: 'Yes: the join makes 3 rows, each with $6.95, and SUM adds all three.',
          uk: 'Так: з’єднання дає 3 рядки, у кожному $6.95, і SUM додає всі три.',
        },
      },
      {
        label: '3',
        why: {
          en: 'That would be COUNT(*). SUM adds up the shipping costs.',
          uk: 'Це був би COUNT(*). SUM додає вартості доставки.',
        },
      },
    ],
    answer: 1,
    verify: (result) => String(Math.round(Number(result.rows[0]?.[0]) * 100) / 100),
  },
  {
    id: 'l6-fix-shipping-total',
    kind: 'fix',
    title: { en: 'Too much shipping', uk: 'Забагато доставки' },
    from: 'priya',
    message: {
      en: 'This says customers paid $1,355.25 for shipping. Our courier invoices say about $940! Can you fix the query?',
      uk: 'Тут сказано, що клієнти заплатили за доставку $1,355.25. А в рахунках кур’єра — близько $940! Виправте запит, будь ласка.',
    },
    reply: {
      en: '$938.25. Matches the invoices. The join was counting orders once per line.',
      uk: '$938.25. Збігається з рахунками. З’єднання рахувало замовлення по разу на кожен рядок.',
    },
    broken:
      'SELECT SUM(o.shipping_cost)\nFROM orders o\nJOIN order_items oi ON oi.order_id = o.order_id;',
    solution: 'SELECT SUM(o.shipping_cost)\nFROM orders o;',
    hints: [
      {
        en: 'Shipping belongs to the order. Joining the lines repeats each order once per line.',
        uk: 'Доставка належить замовленню. З’єднання з рядками повторює кожне замовлення стільки разів, скільки в ньому рядків.',
      },
      {
        en: 'Do you need order_items here at all? Shipping is in orders.',
        uk: 'Чи потрібна тут order_items узагалі? Доставка є в orders.',
      },
    ],
  },
  {
    id: 'l6-orders-with-plants',
    title: { en: 'Orders with a plant', uk: 'Замовлення з рослиною' },
    from: 'leo',
    message: {
      en: 'How many orders included at least one plant? Careful: one order can hold several plants.',
      uk: 'Скільки замовлень містили хоча б одну рослину? Обережно: одне замовлення може містити кілька рослин.',
    },
    reply: {
      en: '185 of 240 orders. Plants are still why people come to us.',
      uk: '185 із 240 замовлень. Рослини — досі головна причина, чому до нас приходять.',
    },
    solution:
      "SELECT COUNT(DISTINCT oi.order_id)\nFROM order_items oi\nJOIN products p ON p.product_id = oi.product_id\nWHERE p.category = 'Plants';",
    hints: [
      {
        en: "Join order_items to products and keep `p.category = 'Plants'`.",
        uk: "З’єднайте order_items із products і залиште `p.category = 'Plants'`.",
      },
      {
        en: 'Count each order once: `COUNT(DISTINCT oi.order_id)`.',
        uk: 'Рахуйте кожне замовлення один раз: `COUNT(DISTINCT oi.order_id)`.',
      },
    ],
    check: { requires: ['DISTINCT'] },
  },
  {
    id: 'l6-average-order',
    title: { en: 'The average order', uk: 'Середнє замовлення' },
    from: 'priya',
    message: {
      en: 'What’s our average order worth? Total revenue divided by the number of orders, rounded to 2 decimal places.',
      uk: 'Скільки в середньому вартує наше замовлення? Загальний виторг, поділений на кількість замовлень, з округленням до 2 знаків після коми.',
    },
    reply: {
      en: '$50.55, just above the free-shipping line. Interesting!',
      uk: '$50.55, якраз трохи вище за поріг безкоштовної доставки. Цікаво!',
    },
    solution:
      'SELECT ROUND(SUM(quantity * unit_price) / COUNT(DISTINCT order_id), 2)\nFROM order_items;',
    hints: [
      {
        en: 'Revenue is `SUM(quantity * unit_price)`. The orders are spread over several lines each.',
        uk: 'Виторг — це `SUM(quantity * unit_price)`. Кожне замовлення розкладене на кілька рядків.',
      },
      {
        en: 'Divide by `COUNT(DISTINCT order_id)`, not `COUNT(*)`, which counts lines.',
        uk: 'Діліть на `COUNT(DISTINCT order_id)`, а не на `COUNT(*)`, який рахує рядки.',
      },
    ],
    check: { requires: ['DISTINCT', 'ROUND'] },
  },

  // RIGHT, FULL and CROSS JOIN
  {
    id: 'l6-right-join-units',
    title: { en: 'Units for every product', uk: 'Кількість для кожного товару' },
    from: 'priya',
    message: {
      en: 'For every product, sold or not, show its name and the units sold. Try writing it with RIGHT JOIN, starting FROM order_items.',
      uk: 'Для кожного товару, проданого чи ні, покажіть назву й кількість проданих одиниць. Спробуйте написати це через RIGHT JOIN, починаючи FROM order_items.',
    },
    reply: {
      en: 'All 30 products, and the Bonsai kit shows NULL. Same answer as LEFT JOIN, just written the other way.',
      uk: 'Усі 30 товарів, а в бонсай-набору NULL. Та сама відповідь, що й із LEFT JOIN, лише записана навпаки.',
    },
    solution:
      'SELECT p.name, SUM(oi.quantity)\nFROM order_items oi\nRIGHT JOIN products p ON p.product_id = oi.product_id\nGROUP BY p.name;',
    hints: [
      {
        en: '`FROM order_items oi RIGHT JOIN products p ON …` keeps every product.',
        uk: '`FROM order_items oi RIGHT JOIN products p ON …` залишає кожен товар.',
      },
      {
        en: 'Group by `p.name` and add up `oi.quantity`.',
        uk: 'Групуйте за `p.name` і підсумовуйте `oi.quantity`.',
      },
    ],
    check: { requires: ['RIGHT JOIN'] },
  },
  {
    id: 'l6-full-join-gaps',
    title: { en: 'Both gaps at once', uk: 'Обидві прогалини одразу' },
    from: 'priya',
    message: {
      en: 'Can one query show both problems: products with no order lines, and order lines with no product? Use FULL JOIN and show the product name and the `item_id`, only for rows where one side is missing.',
      uk: 'Чи може один запит показати обидві проблеми: товари без рядків замовлень і рядки замовлень без товару? Використайте FULL JOIN і покажіть назву товару та `item_id` лише для рядків, де одного боку бракує.',
    },
    reply: {
      en: 'The Bonsai kit with no lines, and line 178 with no product. Both in one list!',
      uk: 'Бонсай-набір без рядків і рядок 178 без товару. Обидва в одному списку!',
    },
    solution:
      'SELECT p.name, oi.item_id\nFROM products p\nFULL JOIN order_items oi ON oi.product_id = p.product_id\nWHERE p.product_id IS NULL OR oi.item_id IS NULL;',
    hints: [
      {
        en: '`FROM products p FULL JOIN order_items oi ON …` keeps everyone from both tables.',
        uk: '`FROM products p FULL JOIN order_items oi ON …` залишає всіх з обох таблиць.',
      },
      {
        en: 'A missing side is NULL: `WHERE p.product_id IS NULL OR oi.item_id IS NULL`.',
        uk: 'Відсутня сторона — NULL: `WHERE p.product_id IS NULL OR oi.item_id IS NULL`.',
      },
    ],
    check: { requires: ['FULL'] },
  },
  {
    id: 'l6-gift-wraps',
    title: { en: 'Every plant, every wrap', uk: 'Кожна рослина, кожне пакування' },
    from: 'leo',
    message: {
      en: 'For a gift page: every plant with every gift wrap. Show the plant’s name, the wrap’s name as `wrap`, and the plant price plus the wrap price as `total`.',
      uk: 'Для сторінки подарунків: кожна рослина з кожним пакуванням. Покажіть назву рослини, назву пакування як `wrap` і ціну рослини плюс ціну пакування як `total`.',
    },
    reply: {
      en: '45 combinations: 15 plants, 3 wraps each. The gift page is ready.',
      uk: '45 комбінацій: 15 рослин, по 3 пакування. Сторінка подарунків готова.',
    },
    solution:
      "SELECT p.name, g.name AS wrap, p.price + g.price AS total\nFROM products p\nCROSS JOIN gift_wraps g\nWHERE p.category = 'Plants';",
    hints: [
      {
        en: '`FROM products p CROSS JOIN gift_wraps g` pairs every product with every wrap.',
        uk: '`FROM products p CROSS JOIN gift_wraps g` поєднує кожен товар із кожним пакуванням.',
      },
      {
        en: 'Keep the plants with WHERE, and name the columns: `g.name AS wrap`, `p.price + g.price AS total`.',
        uk: 'Залиште рослини через WHERE і назвіть колонки: `g.name AS wrap`, `p.price + g.price AS total`.',
      },
    ],
    check: { checkColumnNames: true, requires: ['CROSS JOIN'] },
  },
  {
    id: 'l6-fix-missing-on',
    kind: 'fix',
    title: { en: '19,200 rows?!', uk: '19,200 рядків?!' },
    from: 'leo',
    message: {
      en: 'I wanted each order with its customer’s first name, but I got thousands of rows: 19,200, by my count. We only have 240 orders! Can you fix it?',
      uk: 'Я хотів кожне замовлення з ім’ям клієнта, але отримав тисячі рядків: за моїми підрахунками, 19,200. У нас лише 240 замовлень! Виправте, будь ласка.',
    },
    reply: {
      en: '240 rows, one per order. Without ON, every order was paired with every customer.',
      uk: '240 рядків, по одному на замовлення. Без ON кожне замовлення поєдналося з кожним клієнтом.',
    },
    broken: 'SELECT o.order_id, c.first_name\nFROM orders o\nJOIN customers c;',
    solution:
      'SELECT o.order_id, c.first_name\nFROM orders o\nJOIN customers c ON c.customer_id = o.customer_id;',
    hints: [
      {
        en: '240 orders × 80 customers = 19,200. Without ON, the JOIN pairs everything with everything, like CROSS JOIN.',
        uk: '240 замовлень × 80 клієнтів = 19,200. Без ON JOIN поєднує все з усім, як CROSS JOIN.',
      },
      {
        en: 'Add the matching rule: `ON c.customer_id = o.customer_id`.',
        uk: 'Додайте правило поєднання: `ON c.customer_id = o.customer_id`.',
      },
    ],
  },
  {
    id: 'l6-challenge-category-revenue',
    kind: 'challenge',
    title: { en: 'Revenue by category', uk: 'Виторг за категоріями' },
    from: 'priya',
    message: {
      en: 'For the season review: revenue for each product category, not counting cancelled orders, rounded to 2 decimal places, highest first. Call the columns `category` and `revenue`.',
      uk: 'Для підсумків сезону: виторг для кожної категорії товарів без скасованих замовлень, з округленням до 2 знаків після коми, від найбільшого. Назвіть колонки `category` і `revenue`.',
    },
    reply: {
      en: 'Plants bring in more than everything else together. Pots are a strong second. I’ll send this to Maya.',
      uk: 'Рослини приносять більше, ніж усе інше разом. Горщики — упевнене друге місце. Надішлю це Маї.',
    },
    solution: `SELECT p.category, ROUND(SUM(${revenue}), 2) AS revenue\nFROM order_items oi\nJOIN orders o ON o.order_id = oi.order_id\nJOIN products p ON p.product_id = oi.product_id\nWHERE o.status <> 'Cancelled'\nGROUP BY p.category\nORDER BY revenue DESC;`,
    check: { orderMatters: true, checkColumnNames: true },
  },
]
