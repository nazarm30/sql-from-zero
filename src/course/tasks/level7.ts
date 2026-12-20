import type { Task } from '../types'

const onlineRevenue =
  "FROM order_items oi\nJOIN orders o ON o.order_id = oi.order_id\nWHERE o.status <> 'Cancelled'"

/**
 * Level 7 · Two channels, one business. Maya, Leo and Priya ask; market_sales and
 * newsletter_subscribers arrive. Lessons sit before tasks 1, 3, 7 and 12. Tasks 5 and 13
 * bring back joins, grouping and the cancelled-orders rule.
 */
export const level7: Task[] = [
  {
    id: 'l7-first-saturday',
    title: { en: 'The first Saturday', uk: 'Перша субота' },
    from: 'priya',
    message: {
      en: 'The stall’s sales are in the database now! What did we sell on the first Saturday of the year, 3 January? Show every column.',
      uk: 'Продажі з ятки тепер у базі даних! Що ми продали в першу суботу року, 3 січня? Покажіть усі колонки.',
    },
    reply: {
      en: 'Two sales on a cold January morning. It gets busier in spring!',
      uk: 'Два продажі холодного січневого ранку. Навесні буде жвавіше!',
    },
    solution: "SELECT *\nFROM market_sales\nWHERE sale_date = '2026-01-03';",
    hints: [
      {
        en: 'Stall sales are in `market_sales`, and each has a `sale_date`.',
        uk: 'Продажі з ятки — у `market_sales`, і кожен має `sale_date`.',
      },
      {
        en: "Dates are text in quotes: `WHERE sale_date = '2026-01-03'`.",
        uk: "Дати — це текст у лапках: `WHERE sale_date = '2026-01-03'`.",
      },
    ],
  },
  {
    id: 'l7-stall-revenue',
    title: { en: 'What the stall brings in', uk: 'Скільки приносить ятка' },
    from: 'maya',
    message: {
      en: 'The stall is where it all started. How much revenue did it bring in this season? Quantity times price, added up.',
      uk: 'З ятки все почалося. Скільки виторгу вона принесла цього сезону? Кількість, помножена на ціну, і все разом.',
    },
    reply: {
      en: '$2,223 from Saturday mornings. Not bad for a folding table and a lot of plants!',
      uk: '$2,223 за суботні ранки. Непогано як для розкладного столика й купи рослин!',
    },
    solution: 'SELECT SUM(quantity * unit_price)\nFROM market_sales;',
    hints: [
      {
        en: 'Each sale earned `quantity * unit_price`, just like an order line.',
        uk: 'Кожен продаж приніс `quantity * unit_price`, так само як рядок замовлення.',
      },
      {
        en: 'Add them up with SUM, from `market_sales`.',
        uk: 'Додайте їх через SUM з `market_sales`.',
      },
    ],
  },
  {
    id: 'l7-products-anywhere',
    title: { en: 'Sold anywhere', uk: 'Продано будь-де' },
    from: 'priya',
    message: {
      en: 'Which products have we sold anywhere, online or at the stall? One list of `product_id`s, each id once.',
      uk: 'Які товари ми продали будь-де — онлайн чи на ятці? Один список `product_id`, кожен номер один раз.',
    },
    reply: {
      en: '30 ids. That includes product 31, the one we stopped selling.',
      uk: '30 номерів. Серед них і товар 31, той, який ми більше не продаємо.',
    },
    solution: 'SELECT product_id FROM order_items\nUNION\nSELECT product_id FROM market_sales;',
    hints: [
      {
        en: 'Two queries, one on `order_items` and one on `market_sales`, each selecting `product_id`.',
        uk: 'Два запити: один до `order_items`, другий до `market_sales`, обидва вибирають `product_id`.',
      },
      {
        en: 'Join them with UNION, which keeps each id once.',
        uk: 'Поєднайте їх через UNION, який залишає кожен номер один раз.',
      },
    ],
    check: { requires: ['UNION'] },
  },
  {
    id: 'l7-predict-union-all',
    kind: 'predict',
    title: { en: 'Two email lists', uk: 'Два списки адрес' },
    from: 'leo',
    message: {
      en: 'We have 80 customers and 60 subscribers, and 25 people are on both lists. Without running it: how many rows will this query return?',
      uk: 'У нас 80 клієнтів і 60 підписників, і 25 людей є в обох списках. Не виконуючи запит, скажіть: скільки рядків він поверне?',
    },
    reply: {
      en: '140, with 25 emails twice. If I mailed that list, 25 people would get two copies!',
      uk: '140, і 25 адрес двічі. Якби я надіслав лист за цим списком, 25 людей отримали б дві копії!',
    },
    query: 'SELECT email FROM customers\nUNION ALL\nSELECT email FROM newsletter_subscribers;',
    question: { en: 'How many rows will it return?', uk: 'Скільки рядків він поверне?' },
    options: [
      {
        label: '140',
        why: {
          en: 'Yes: UNION ALL keeps every row of both lists, 80 + 60, repeats included.',
          uk: 'Так: UNION ALL залишає кожен рядок обох списків, 80 + 60, разом із повторами.',
        },
      },
      {
        label: '115',
        why: {
          en: 'That’s what UNION would give, removing the 25 repeats. UNION ALL keeps them.',
          uk: 'Стільки дав би UNION, прибравши 25 повторів. UNION ALL їх залишає.',
        },
      },
      {
        label: '25',
        why: {
          en: 'That’s the number of people on both lists, what INTERSECT would give.',
          uk: 'Це кількість людей в обох списках — те, що дав би INTERSECT.',
        },
      },
    ],
    answer: 0,
    verify: (result) => String(result.rows.length),
  },
  {
    id: 'l7-channel-revenue',
    title: { en: 'Revenue per channel', uk: 'Виторг за каналами' },
    from: 'maya',
    message: {
      en: 'Online against the stall: show two rows, one per channel, with columns `channel` (Online or Market) and `revenue`, rounded to 2 decimal places. Online revenue shouldn’t count cancelled orders.',
      uk: 'Онлайн проти ятки: покажіть два рядки, по одному на канал, з колонками `channel` (Online або Market) і `revenue`, з округленням до 2 знаків після коми. Онлайн-виторг не має враховувати скасовані замовлення.',
    },
    reply: {
      en: 'The stall is about a sixth of our revenue. Small, but it’s where people meet us in person.',
      uk: 'Ятка — це приблизно шоста частина нашого виторгу. Небагато, але саме там люди знайомляться з нами наживо.',
    },
    solution: `SELECT 'Online' AS channel, ROUND(SUM(oi.quantity * oi.unit_price), 2) AS revenue\n${onlineRevenue}\nUNION ALL\nSELECT 'Market', ROUND(SUM(quantity * unit_price), 2)\nFROM market_sales;`,
    hints: [
      {
        en: "The online part joins order_items and orders to skip cancelled orders, and starts `SELECT 'Online' AS channel, …`.",
        uk: "Онлайн-частина з’єднує order_items і orders, щоб пропустити скасовані замовлення, і починається з `SELECT 'Online' AS channel, …`.",
      },
      {
        en: "Then `UNION ALL` and a second query: `SELECT 'Market', ROUND(SUM(quantity * unit_price), 2) FROM market_sales`.",
        uk: "Потім `UNION ALL` і другий запит: `SELECT 'Market', ROUND(SUM(quantity * unit_price), 2) FROM market_sales`.",
      },
    ],
    check: { checkColumnNames: true, requires: ['UNION'] },
  },
  {
    id: 'l7-every-email',
    title: { en: 'Everyone we can email', uk: 'Усі, кому можна написати' },
    from: 'leo',
    message: {
      en: 'For a big announcement I want every email we have, from customers and from the newsletter, each address only once.',
      uk: 'Для важливого оголошення мені потрібні всі адреси, які в нас є, з customers і з розсилки, кожна адреса лише один раз.',
    },
    reply: {
      en: '115 people, nobody twice. The announcement goes out on Friday.',
      uk: '115 людей, і ніхто двічі. Оголошення піде в п’ятницю.',
    },
    solution: 'SELECT email FROM customers\nUNION\nSELECT email FROM newsletter_subscribers;',
    hints: [
      {
        en: 'Select `email` from each table.',
        uk: 'Виберіть `email` з кожної таблиці.',
      },
      {
        en: 'UNION, without ALL, removes the addresses that appear in both.',
        uk: 'UNION без ALL прибирає адреси, що є в обох таблицях.',
      },
    ],
    check: { requires: ['UNION'] },
  },
  {
    id: 'l7-subscribers-who-buy',
    title: { en: 'Subscribers who buy', uk: 'Підписники, які купують' },
    from: 'leo',
    message: {
      en: 'Does the newsletter reach our buyers? Show the emails that are both customer emails and on the newsletter list.',
      uk: 'Чи доходить розсилка до наших покупців? Покажіть адреси, які є і серед адрес клієнтів, і в списку розсилки.',
    },
    reply: {
      en: '25 subscribers are customers too. So most subscribers haven’t bought anything yet.',
      uk: '25 підписників — також клієнти. Отже, більшість підписників іще нічого не купили.',
    },
    solution: 'SELECT email FROM customers\nINTERSECT\nSELECT email FROM newsletter_subscribers;',
    hints: [
      {
        en: 'You want the emails found in both results: that’s INTERSECT.',
        uk: 'Вам потрібні адреси, що є в обох результатах: це INTERSECT.',
      },
      {
        en: '`SELECT email FROM customers INTERSECT SELECT email FROM …`',
        uk: '`SELECT email FROM customers INTERSECT SELECT email FROM …`',
      },
    ],
    check: { requires: ['INTERSECT'] },
  },
  {
    id: 'l7-subscribers-never-bought',
    title: { en: 'Subscribers who never bought', uk: 'Підписники, які не купували' },
    from: 'leo',
    message: {
      en: 'Now the opposite: which newsletter subscribers have never registered as customers? I want to send them a first-order discount.',
      uk: 'Тепер навпаки: хто з підписників розсилки ніколи не реєструвався як клієнт? Хочу надіслати їм знижку на перше замовлення.',
    },
    reply: {
      en: '35 people who like us enough to subscribe but haven’t bought. That’s my next campaign!',
      uk: '35 людей, яким ми подобаємося настільки, що вони підписалися, але ще не купили. Це моя наступна кампанія!',
    },
    solution: 'SELECT email FROM newsletter_subscribers\nEXCEPT\nSELECT email FROM customers;',
    hints: [
      {
        en: 'Start with the subscribers, then take away the customer emails: EXCEPT.',
        uk: 'Почніть із підписників, а потім заберіть адреси клієнтів: EXCEPT.',
      },
      {
        en: 'Order matters: the subscribers’ query comes first.',
        uk: 'Порядок важливий: запит до підписників іде першим.',
      },
    ],
    check: { requires: ['EXCEPT'] },
  },
  {
    id: 'l7-customers-not-subscribed',
    title: { en: 'Customers who don’t get the newsletter', uk: 'Клієнти без розсилки' },
    from: 'leo',
    message: {
      en: 'And which customers are not on the newsletter list? Show their emails, so I can invite them.',
      uk: 'А хто з клієнтів не в списку розсилки? Покажіть їхні адреси, щоб я їх запросив.',
    },
    reply: {
      en: '55 customers to invite. More than half of them!',
      uk: '55 клієнтів, яких варто запросити. Це більше половини!',
    },
    solution: 'SELECT email FROM customers\nEXCEPT\nSELECT email FROM newsletter_subscribers;',
    hints: [
      {
        en: 'Same idea as the last task, the other way round.',
        uk: 'Та сама ідея, що й у попередньому завданні, але навпаки.',
      },
      {
        en: 'Customers first, then EXCEPT the subscribers.',
        uk: 'Спершу клієнти, а потім EXCEPT підписники.',
      },
    ],
    check: { requires: ['EXCEPT'] },
  },
  {
    id: 'l7-predict-except',
    kind: 'predict',
    title: { en: 'Only at the stall?', uk: 'Лише на ятці?' },
    from: 'priya',
    message: {
      en: 'Online we sold 30 different product ids and at the stall 20, and every product sold at the stall was also sold online. Without running it: how many rows will this return?',
      uk: 'Онлайн ми продали 30 різних товарів, на ятці — 20, і кожен товар, проданий на ятці, продавали й онлайн. Не виконуючи запит, скажіть: скільки рядків він поверне?',
    },
    reply: {
      en: 'None! Nothing is sold only at the stall. The order of the queries really matters.',
      uk: 'Жодного! Немає товару, який продають лише на ятці. Порядок запитів справді важливий.',
    },
    query: 'SELECT product_id FROM market_sales\nEXCEPT\nSELECT product_id FROM order_items;',
    question: { en: 'How many rows will it return?', uk: 'Скільки рядків він поверне?' },
    options: [
      {
        label: '0',
        why: {
          en: 'Yes. Every stall product is also in the online list, so nothing is left after EXCEPT.',
          uk: 'Так. Кожен товар з ятки є й в онлайн-списку, тож після EXCEPT нічого не лишається.',
        },
      },
      {
        label: '10',
        why: {
          en: 'That’s online EXCEPT stall. Here the stall comes first.',
          uk: 'Це було б онлайн EXCEPT ятка. Тут першою йде ятка.',
        },
      },
      {
        label: '20',
        why: {
          en: 'EXCEPT removes the stall products that were also sold online, and that’s all of them.',
          uk: 'EXCEPT прибирає товари з ятки, які продавали й онлайн, а це всі вони.',
        },
      },
    ],
    answer: 0,
    verify: (result) => String(result.rows.length),
  },
  {
    id: 'l7-online-only',
    title: { en: 'Only online', uk: 'Лише онлайн' },
    from: 'priya',
    message: {
      en: 'Which products have we sold online but never at the stall? Show their `product_id`. Maybe I should bring some of them on Saturday.',
      uk: 'Які товари ми продавали онлайн, але жодного разу на ятці? Покажіть їхні `product_id`. Може, варто взяти деякі з них у суботу.',
    },
    reply: {
      en: 'Ten, including the Monstera, product 1! Big plants are hard to carry home from a market, I suppose.',
      uk: 'Десять, серед них Monstera — товар 1! Мабуть, великі рослини незручно нести з ринку додому.',
    },
    solution: 'SELECT product_id FROM order_items\nEXCEPT\nSELECT product_id FROM market_sales;',
    hints: [
      {
        en: 'Start with the online product ids, then take away the stall ones.',
        uk: 'Почніть з номерів товарів онлайн, а потім заберіть номери з ятки.',
      },
      {
        en: '`SELECT product_id FROM order_items EXCEPT SELECT product_id FROM market_sales`',
        uk: '`SELECT product_id FROM order_items EXCEPT SELECT product_id FROM market_sales`',
      },
    ],
    check: { requires: ['EXCEPT'] },
  },
  {
    id: 'l7-fix-order-by',
    kind: 'fix',
    title: { en: 'The alphabetical list', uk: 'Список за абеткою' },
    from: 'leo',
    message: {
      en: 'I wanted every email we have, each once, in alphabetical order, but this stops with an error about ORDER BY. Can you fix it?',
      uk: 'Я хотів усі наші адреси, кожну один раз, за абеткою, але запит зупиняється з помилкою про ORDER BY. Виправте, будь ласка.',
    },
    reply: {
      en: 'Sorted from A to Z. ORDER BY belongs to the whole list, at the end.',
      uk: 'Відсортовано від A до Z. ORDER BY належить усьому списку, у кінці.',
    },
    broken:
      'SELECT email FROM customers\nORDER BY email\nUNION\nSELECT email FROM newsletter_subscribers;',
    solution:
      'SELECT email FROM customers\nUNION\nSELECT email FROM newsletter_subscribers\nORDER BY email;',
    hints: [
      {
        en: 'ORDER BY sorts the combined result, so it can’t sit in the middle.',
        uk: 'ORDER BY сортує поєднаний результат, тож не може стояти посередині.',
      },
      {
        en: 'Move `ORDER BY email` to the very end, after the second query.',
        uk: 'Перенесіть `ORDER BY email` у самий кінець, після другого запиту.',
      },
    ],
    check: { orderMatters: true },
  },
  {
    id: 'l7-challenge-channel-category',
    kind: 'challenge',
    title: { en: 'Two channels, four categories', uk: 'Два канали, чотири категорії' },
    from: 'maya',
    message: {
      en: 'One table for the season review: revenue for each channel and category. Online without cancelled orders, plus the stall. Columns `channel` (Online or Market), `category` and `revenue` rounded to 2 decimal places, highest revenue first.',
      uk: 'Одна таблиця для підсумків сезону: виторг для кожного каналу й категорії. Онлайн без скасованих замовлень, плюс ятка. Колонки `channel` (Online або Market), `category` і `revenue` з округленням до 2 знаків після коми, від найбільшого виторгу.',
    },
    reply: {
      en: 'Online plants lead by far, but at the stall Accessories beat Pots. Interesting: people pick up tools in person.',
      uk: 'Онлайн-рослини далеко попереду, але на ятці аксесуари обходять горщики. Цікаво: інструменти люди купують наживо.',
    },
    solution: `SELECT 'Online' AS channel, p.category, ROUND(SUM(oi.quantity * oi.unit_price), 2) AS revenue\nFROM order_items oi\nJOIN orders o ON o.order_id = oi.order_id\nJOIN products p ON p.product_id = oi.product_id\nWHERE o.status <> 'Cancelled'\nGROUP BY p.category\nUNION ALL\nSELECT 'Market', p.category, ROUND(SUM(m.quantity * m.unit_price), 2)\nFROM market_sales m\nJOIN products p ON p.product_id = m.product_id\nGROUP BY p.category\nORDER BY revenue DESC;`,
    check: { orderMatters: true, checkColumnNames: true },
  },
]
