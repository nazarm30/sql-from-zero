import type { Task } from '../types'

/**
 * Level 4 · The Monday report. Maya asks for a weekly report; no new tables.
 * Lessons sit before tasks 1, 5, 9 and 11. Tasks 4, 10 and 12 bring back ROUND, SUBSTR
 * months and ORDER BY from earlier levels.
 */
export const level4: Task[] = [
  {
    id: 'l4-busy-cities',
    title: { en: 'Our biggest cities', uk: 'Наші найбільші міста' },
    from: 'maya',
    message: {
      en: 'I’m starting a Monday report, and you’re in charge of the numbers! First: which cities have at least 5 customers? Show the city and how many customers it has.',
      uk: 'Я запускаю звіт на понеділок, і цифри — на вас! Спершу: у яких містах щонайменше 5 клієнтів? Покажіть місто і скільки в ньому клієнтів.',
    },
    reply: {
      en: 'Seattle, Portland, Boston, Vancouver and Ottawa. And six people with no city at all. Priya is already on it.',
      uk: 'Сіетл, Портленд, Бостон, Ванкувер і Оттава. І ще шестеро людей зовсім без міста. Прія вже цим займається.',
    },
    solution: 'SELECT city, COUNT(*)\nFROM customers\nGROUP BY city\nHAVING COUNT(*) >= 5;',
    hints: [
      {
        en: 'Count customers per city with GROUP BY, as in Level 3.',
        uk: 'Порахуйте клієнтів у кожному місті через GROUP BY, як на рівні 3.',
      },
      {
        en: 'Then keep the big groups: `HAVING COUNT(*) >= 5`, after GROUP BY.',
        uk: 'Потім залиште великі групи: `HAVING COUNT(*) >= 5` після GROUP BY.',
      },
    ],
    check: { requires: ['HAVING'] },
  },
  {
    id: 'l4-frequent-buyers',
    title: { en: 'Frequent buyers', uk: 'Постійні покупці' },
    from: 'maya',
    message: {
      en: 'Which customers have placed at least 7 orders? Their `customer_id` and the number of orders.',
      uk: 'Які клієнти зробили щонайменше 7 замовлень? Їхній `customer_id` і кількість замовлень.',
    },
    reply: {
      en: 'Nine regulars. I want a loyalty programme for exactly these people.',
      uk: 'Дев’ятеро постійних клієнтів. Хочу програму лояльності саме для них.',
    },
    solution:
      'SELECT customer_id, COUNT(*)\nFROM orders\nGROUP BY customer_id\nHAVING COUNT(*) >= 7;',
    hints: [
      {
        en: 'Group the orders by `customer_id` and count them.',
        uk: 'Згрупуйте замовлення за `customer_id` і порахуйте їх.',
      },
      {
        en: 'Keep the groups with 7 or more: `HAVING COUNT(*) >= 7`.',
        uk: 'Залиште групи, де 7 або більше: `HAVING COUNT(*) >= 7`.',
      },
    ],
    check: { requires: ['HAVING'] },
  },
  {
    id: 'l4-big-categories',
    title: { en: 'Big categories', uk: 'Великі категорії' },
    from: 'maya',
    message: {
      en: 'Which product categories have more than 5 products? Category and the number of products.',
      uk: 'У яких категоріях понад 5 товарів? Категорія і кількість товарів.',
    },
    reply: {
      en: 'Plants and Accessories. Pots and Care could use a few more products.',
      uk: 'Plants і Accessories. Pots і Care не завадило б кілька нових товарів.',
    },
    solution: 'SELECT category, COUNT(*)\nFROM products\nGROUP BY category\nHAVING COUNT(*) > 5;',
    hints: [
      {
        en: 'Group the products by `category` and count them.',
        uk: 'Згрупуйте товари за `category` і порахуйте їх.',
      },
      {
        en: 'More than 5 means `> 5`, checked with HAVING.',
        uk: '«Понад 5» — це `> 5`, і перевіряє це HAVING.',
      },
    ],
    check: { requires: ['HAVING'] },
  },
  {
    id: 'l4-pricey-categories',
    title: { en: 'The pricier categories', uk: 'Дорожчі категорії' },
    from: 'maya',
    message: {
      en: 'Which categories have an average price above $20? Show the category and its average price, rounded to 2 decimal places.',
      uk: 'У яких категоріях середня ціна понад $20? Покажіть категорію і її середню ціну, округлену до 2 знаків після коми.',
    },
    reply: {
      en: 'Accessories and Plants. That’s where our bigger baskets come from.',
      uk: 'Accessories і Plants. Ось звідки беруться наші більші кошики.',
    },
    solution:
      'SELECT category, ROUND(AVG(price), 2)\nFROM products\nGROUP BY category\nHAVING AVG(price) > 20;',
    hints: [
      {
        en: 'HAVING can use AVG too: `HAVING AVG(price) > 20`.',
        uk: 'HAVING може використовувати й AVG: `HAVING AVG(price) > 20`.',
      },
      {
        en: 'In SELECT, round the average: `ROUND(AVG(price), 2)`.',
        uk: 'У SELECT округліть середнє: `ROUND(AVG(price), 2)`.',
      },
    ],
    check: { requires: ['HAVING', 'ROUND'] },
  },
  {
    id: 'l4-fix-where-count',
    kind: 'fix',
    title: { en: 'Where our customers come from', uk: 'Звідки наші клієнти' },
    from: 'maya',
    message: {
      en: 'I tried it myself: which sources brought us more than 15 customers? But this query only gives an error. Can you fix it?',
      uk: 'Я спробувала сама: які джерела привели нам понад 15 клієнтів? Але цей запит видає лише помилку. Виправте, будь ласка.',
    },
    reply: {
      en: 'Instagram, Google and Friend. Word of mouth is nearly as strong as our ads!',
      uk: 'Instagram, Google і Friend. Сарафанне радіо майже не поступається нашій рекламі!',
    },
    broken: 'SELECT source, COUNT(*)\nFROM customers\nWHERE COUNT(*) > 15\nGROUP BY source;',
    solution: 'SELECT source, COUNT(*)\nFROM customers\nGROUP BY source\nHAVING COUNT(*) > 15;',
    hints: [
      {
        en: 'WHERE can’t use COUNT: it runs before the rows are grouped and counted.',
        uk: 'WHERE не може використовувати COUNT: він виконується до групування й підрахунку.',
      },
      {
        en: 'Move the condition into HAVING, after GROUP BY.',
        uk: 'Перенесіть умову в HAVING, після GROUP BY.',
      },
    ],
  },
  {
    id: 'l4-loyal-customers',
    title: { en: 'Orders that really happened', uk: 'Замовлення, що справді відбулися' },
    from: 'maya',
    message: {
      en: 'For the loyalty list, cancelled orders shouldn’t count. Which customers have 3 or more orders that weren’t cancelled? Their `customer_id` and the number of those orders.',
      uk: 'Для списку лояльності скасовані замовлення не рахуються. Які клієнти мають 3 або більше нескасованих замовлень? Їхній `customer_id` і кількість таких замовлень.',
    },
    reply: {
      en: '42 customers. Without the WHERE it would be 45. Three people only made the list thanks to cancelled orders!',
      uk: '42 клієнти. Без WHERE було б 45. Троє потрапили б у список лише завдяки скасованим замовленням!',
    },
    solution:
      "SELECT customer_id, COUNT(*)\nFROM orders\nWHERE status <> 'Cancelled'\nGROUP BY customer_id\nHAVING COUNT(*) >= 3;",
    hints: [
      {
        en: "Leave out cancelled orders first, with `WHERE status <> 'Cancelled'`. That’s about single rows.",
        uk: "Спершу відкиньте скасовані замовлення через `WHERE status <> 'Cancelled'`. Це умова про окремі рядки.",
      },
      {
        en: 'Then group by customer and keep the groups with `HAVING COUNT(*) >= 3`.',
        uk: 'Потім згрупуйте за клієнтом і залиште групи через `HAVING COUNT(*) >= 3`.',
      },
    ],
    check: { requires: ['WHERE', 'HAVING'] },
  },
  {
    id: 'l4-canadian-cities',
    title: { en: 'Canadian cities', uk: 'Канадські міста' },
    from: 'maya',
    message: {
      en: 'Leo asked me which Canadian cities have at least 4 of our customers. City and number of customers, please.',
      uk: 'Лео запитав мене, у яких канадських містах щонайменше 4 наші клієнти. Місто і кількість клієнтів, будь ласка.',
    },
    reply: {
      en: 'Vancouver, Ottawa, Toronto and Montreal. I’ll pass it on to Leo for his campaign.',
      uk: 'Ванкувер, Оттава, Торонто і Монреаль. Передам Лео для його кампанії.',
    },
    solution:
      "SELECT city, COUNT(*)\nFROM customers\nWHERE country = 'Canada'\nGROUP BY city\nHAVING COUNT(*) >= 4;",
    hints: [
      {
        en: 'Being in Canada is a fact about each customer, a row. Which clause filters rows?',
        uk: 'Те, що клієнт із Канади, — факт про кожен рядок. Яка частина фільтрує рядки?',
      },
      {
        en: "`WHERE country = 'Canada'` before GROUP BY, then `HAVING COUNT(*) >= 4` after it.",
        uk: "`WHERE country = 'Canada'` перед GROUP BY, а потім `HAVING COUNT(*) >= 4` після нього.",
      },
    ],
    check: { requires: ['WHERE', 'HAVING'] },
  },
  {
    id: 'l4-predict-groups',
    kind: 'predict',
    title: { en: 'How many groups survive?', uk: 'Скільки груп залишиться?' },
    from: 'maya',
    message: {
      en: 'A quick one. Remember: we have 208 delivered orders, 14 returned, 12 cancelled and 6 shipped. Without running it: how many rows will this query return?',
      uk: 'Коротке питання. Нагадаю: у нас 208 доставлених замовлень, 14 повернених, 12 скасованих і 6 відправлених. Не виконуючи запит, скажіть: скільки рядків він поверне?',
    },
    reply: {
      en: 'Two: Delivered and Returned. WHERE removed one group, HAVING another.',
      uk: 'Два: Delivered і Returned. WHERE прибрав одну групу, HAVING — ще одну.',
    },
    query:
      "SELECT status, COUNT(*)\nFROM orders\nWHERE status <> 'Cancelled'\nGROUP BY status\nHAVING COUNT(*) > 10;",
    question: { en: 'How many rows will it return?', uk: 'Скільки рядків він поверне?' },
    options: [
      {
        label: '1',
        why: {
          en: 'Returned has 14 orders, which is more than 10, so it stays alongside Delivered.',
          uk: 'У Returned 14 замовлень, це більше за 10, тож воно залишається поруч із Delivered.',
        },
      },
      {
        label: '2',
        why: {
          en: 'Yes. WHERE removes the cancelled orders before grouping, and HAVING drops Shipped, which has only 6.',
          uk: 'Так. WHERE прибирає скасовані замовлення до групування, а HAVING відкидає Shipped, де лише 6.',
        },
      },
      {
        label: '3',
        why: {
          en: 'Cancelled has 12, but WHERE removed those orders before any group was made.',
          uk: 'У Cancelled 12, але WHERE прибрав ці замовлення ще до утворення груп.',
        },
      },
      {
        label: '4',
        why: {
          en: 'Both WHERE and HAVING remove something here: cancelled rows and the small Shipped group.',
          uk: 'Тут щось прибирають і WHERE, і HAVING: скасовані рядки й малу групу Shipped.',
        },
      },
    ],
    answer: 1,
    verify: (result) => String(result.rows.length),
  },
  {
    id: 'l4-predict-order',
    kind: 'predict',
    title: { en: 'Which comes first?', uk: 'Що йде першим?' },
    from: 'maya',
    message: {
      en: 'Olena told me the database doesn’t read a query top to bottom. Without running it: in what order does it work through this one?',
      uk: 'Олена сказала мені, що база даних не читає запит згори донизу. Не виконуючи його, скажіть: у якому порядку вона опрацьовує цей запит?',
    },
    reply: {
      en: 'Table first, SELECT almost last. I’ll never read a query the same way again.',
      uk: 'Спершу таблиця, а SELECT майже наприкінці. Тепер я ніколи не читатиму запит так, як раніше.',
    },
    query:
      "SELECT customer_id, COUNT(*) AS orders\nFROM orders\nWHERE status <> 'Cancelled'\nGROUP BY customer_id\nHAVING COUNT(*) >= 7\nORDER BY orders DESC;",
    question: {
      en: 'In what order does the database work through it?',
      uk: 'У якому порядку база даних його опрацьовує?',
    },
    options: [
      {
        label: 'SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY',
        why: {
          en: 'That’s the order we write it in. The database needs the rows and groups before it can work out the columns.',
          uk: 'Це порядок, у якому ми його пишемо. Базі даних потрібні рядки й групи, перш ніж обчислювати колонки.',
        },
      },
      {
        label: 'FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY',
        why: {
          en: 'Yes: take the table, filter rows, make groups, filter groups, work out the columns, then sort.',
          uk: 'Так: беремо таблицю, фільтруємо рядки, утворюємо групи, фільтруємо групи, обчислюємо колонки, а потім сортуємо.',
        },
      },
      {
        label: 'FROM → GROUP BY → WHERE → HAVING → SELECT → ORDER BY',
        why: {
          en: 'WHERE filters single rows, so it runs before they are grouped.',
          uk: 'WHERE фільтрує окремі рядки, тож він виконується до групування.',
        },
      },
    ],
    answer: 1,
  },
  {
    id: 'l4-busy-months',
    title: { en: 'Busy months', uk: 'Гарячі місяці' },
    from: 'maya',
    message: {
      en: 'Which months had more than 30 orders? Show the month (like `2026-04`) and its number of orders, busiest first.',
      uk: 'У яких місяцях було понад 30 замовлень? Покажіть місяць (наприклад, `2026-04`) і кількість замовлень, від найзавантаженішого.',
    },
    reply: {
      en: 'March to June. The busy season starts earlier than I thought.',
      uk: 'З березня по червень. Гарячий сезон починається раніше, ніж я думала.',
    },
    solution:
      'SELECT SUBSTR(order_date, 1, 7) AS month, COUNT(*) AS orders\nFROM orders\nGROUP BY month\nHAVING COUNT(*) > 30\nORDER BY orders DESC;',
    hints: [
      {
        en: 'Group by the month, `SUBSTR(order_date, 1, 7)`, as in Level 3, then keep the groups with HAVING.',
        uk: 'Згрупуйте за місяцем, `SUBSTR(order_date, 1, 7)`, як на рівні 3, а потім залиште потрібні групи через HAVING.',
      },
      {
        en: 'Name the count with AS, so you can sort by it at the end: `ORDER BY orders DESC`.',
        uk: 'Назвіть кількість через AS, щоб наприкінці відсортувати за нею: `ORDER BY orders DESC`.',
      },
    ],
    check: { orderMatters: true, requires: ['HAVING'] },
  },
  {
    id: 'l4-real-orders-per-month',
    title: { en: 'Real orders per month', uk: 'Справжні замовлення щомісяця' },
    from: 'maya',
    message: {
      en: 'Now by the rule: how many orders did we get each month, not counting cancelled ones? Month and number of orders.',
      uk: 'Тепер за правилом: скільки замовлень ми отримували щомісяця, не враховуючи скасованих? Місяць і кількість замовлень.',
    },
    reply: {
      en: 'Slightly lower than before, especially in spring. These are the numbers I’ll show the bank.',
      uk: 'Трохи менше, ніж раніше, особливо навесні. Саме ці цифри я покажу банку.',
    },
    solution:
      "SELECT SUBSTR(order_date, 1, 7) AS month, COUNT(*)\nFROM orders\nWHERE status <> 'Cancelled'\nGROUP BY month;",
    hints: [
      {
        en: "Start with the rule: `WHERE status <> 'Cancelled'`.",
        uk: "Почніть із правила: `WHERE status <> 'Cancelled'`.",
      },
      {
        en: 'Then group by the month and count, as in the previous task.',
        uk: 'Потім згрупуйте за місяцем і порахуйте, як у попередньому завданні.',
      },
    ],
  },
  {
    id: 'l4-fifty-plus',
    title: { en: 'Fifty orders or more', uk: 'П’ятдесят замовлень і більше' },
    from: 'maya',
    message: {
      en: 'Which months had at least 50 orders that weren’t cancelled? Month and number of orders, busiest first.',
      uk: 'У яких місяцях було щонайменше 50 нескасованих замовлень? Місяць і кількість замовлень, від найзавантаженішого.',
    },
    reply: {
      en: 'May and April. June missed by just one order!',
      uk: 'Травень і квітень. Червню забракло лише одного замовлення!',
    },
    solution:
      "SELECT SUBSTR(order_date, 1, 7) AS month, COUNT(*) AS orders\nFROM orders\nWHERE status <> 'Cancelled'\nGROUP BY month\nHAVING COUNT(*) >= 50\nORDER BY orders DESC;",
    hints: [
      {
        en: 'WHERE for the cancelled rule, GROUP BY for the months, HAVING for the 50, ORDER BY to sort.',
        uk: 'WHERE — для правила скасованих, GROUP BY — для місяців, HAVING — для 50, ORDER BY — для сортування.',
      },
      {
        en: 'Write them in that order: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.',
        uk: 'Пишіть їх саме в такому порядку: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.',
      },
    ],
    check: { orderMatters: true, requires: ['WHERE', 'HAVING'] },
  },
  {
    id: 'l4-fix-having-status',
    kind: 'fix',
    title: { en: 'Promo codes, by the rule', uk: 'Промокоди за правилом' },
    from: 'maya',
    message: {
      en: 'I wanted the number of orders per promo code, without cancelled ones. This runs, but the numbers are the same as with cancelled orders. Can you fix it?',
      uk: 'Я хотіла кількість замовлень для кожного промокоду, без скасованих. Запит виконується, але цифри такі самі, як зі скасованими. Виправте, будь ласка.',
    },
    reply: {
      en: '44 for SPRING20, not 46. Now I can trust it.',
      uk: '44 для SPRING20, а не 46. Тепер я можу цьому довіряти.',
    },
    broken:
      "SELECT promo_code, COUNT(*)\nFROM orders\nGROUP BY promo_code\nHAVING status <> 'Cancelled';",
    solution:
      "SELECT promo_code, COUNT(*)\nFROM orders\nWHERE status <> 'Cancelled'\nGROUP BY promo_code;",
    hints: [
      {
        en: 'Status is a fact about each order, a single row. HAVING checks whole groups, after they have been counted.',
        uk: 'Статус — це факт про кожне замовлення, тобто рядок. HAVING перевіряє цілі групи, вже після підрахунку.',
      },
      {
        en: 'Move the condition into WHERE, before GROUP BY, so the cancelled rows are gone before counting.',
        uk: 'Перенесіть умову у WHERE, перед GROUP BY, щоб скасовані рядки зникли ще до підрахунку.',
      },
    ],
  },
  {
    id: 'l4-challenge-bad-month',
    kind: 'challenge',
    title: { en: 'The month that went wrong', uk: 'Місяць, коли щось пішло не так' },
    from: 'maya',
    message: {
      en: 'Last one for the Monday report: which months had an average rating below 4? For each, show the month, the number of orders that weren’t cancelled and the average rating rounded to 2 decimal places. Call the columns `month`, `orders` and `avg_rating`.',
      uk: 'Останнє для звіту на понеділок: у яких місяцях середня оцінка була нижчою за 4? Для кожного покажіть місяць, кількість нескасованих замовлень і середню оцінку, округлену до 2 знаків після коми. Назвіть колонки `month`, `orders` і `avg_rating`.',
    },
    reply: {
      en: 'May, at 3.43, our busiest month. We were too busy to deliver well. I need to talk to Priya about the couriers.',
      uk: 'Травень, 3.43, — наш найзавантаженіший місяць. Ми були надто зайняті, щоб добре доставляти. Треба поговорити з Прією про кур’єрів.',
    },
    solution:
      "SELECT SUBSTR(order_date, 1, 7) AS month, COUNT(*) AS orders, ROUND(AVG(rating), 2) AS avg_rating\nFROM orders\nWHERE status <> 'Cancelled'\nGROUP BY month\nHAVING AVG(rating) < 4;",
    check: { checkColumnNames: true },
  },
]
