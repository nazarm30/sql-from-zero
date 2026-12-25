import type { Localized, Task } from '../types'

const lineRevenue = 'oi.quantity * oi.unit_price'
const notCancelled = "WHERE o.status <> 'Cancelled'"

/**
 * Shown in every task that divides. Dividing whole numbers drops the decimals; multiplying by
 * 1.0 first is a habit that is always safe, also when one of the numbers already has decimals.
 */
const dividing: Localized = {
  en: 'When you divide, multiply by 1.0 first. If both numbers are whole, SQL gives a whole number and drops the decimals.',
  uk: 'Коли ділите, спершу помножте на 1.0. Якщо обидва числа цілі, SQL дасть ціле число й відкине дробову частину.',
}

/**
 * The facts behind Maya's decision, so the final question can't drift from the data. Students
 * don't see this query: they worked the same numbers out themselves in the tasks before it.
 */
const evidence = `SELECT 'Revenue per Market customer' AS fact,
       ROUND(SUM(${lineRevenue}) / COUNT(DISTINCT c.customer_id), 2) AS value
FROM customers c
JOIN orders o ON o.customer_id = c.customer_id
JOIN order_items oi ON oi.order_id = o.order_id
${notCancelled} AND c.source = 'Market'
UNION ALL
SELECT 'Revenue per Instagram customer',
       ROUND(SUM(${lineRevenue}) / COUNT(DISTINCT c.customer_id), 2)
FROM customers c
JOIN orders o ON o.customer_id = c.customer_id
JOIN order_items oi ON oi.order_id = o.order_id
${notCancelled} AND c.source = 'Instagram'
UNION ALL
SELECT 'Average SPRING20 basket',
       ROUND(SUM(${lineRevenue}) / COUNT(DISTINCT o.order_id), 2)
FROM orders o
JOIN order_items oi ON oi.order_id = o.order_id
${notCancelled} AND o.promo_code = 'SPRING20'
UNION ALL
SELECT 'Average basket without a promo',
       ROUND(SUM(${lineRevenue}) / COUNT(DISTINCT o.order_id), 2)
FROM orders o
JOIN order_items oi ON oi.order_id = o.order_id
${notCancelled} AND o.promo_code IS NULL;`

/**
 * Level 8 · Season review. Maya's questions, all Challenges, using every skill from the
 * course; what is easy to forget is in the message itself. It ends with her budget decision,
 * a Predict task answered by the numbers. Cancelled orders never count, as Maya ruled in
 * Level 4.
 */
export const level8: Task[] = [
  {
    id: 'l8-headline-numbers',
    kind: 'challenge',
    title: { en: 'The headline numbers', uk: 'Головні цифри' },
    from: 'maya',
    message: {
      en: 'Let’s review the season. First, the headline numbers in one row: online orders that weren’t cancelled, how many different customers placed them, and the revenue they brought, rounded to 2 decimal places. Call the columns `orders`, `customers` and `revenue`.',
      uk: 'Підбиваємо підсумки сезону. Спершу головні цифри в одному рядку: нескасовані онлайн-замовлення, скільки різних клієнтів їх зробили і скільки виторгу вони принесли, з округленням до 2 знаків після коми. Назвіть колонки `orders`, `customers` і `revenue`.',
    },
    reply: {
      en: '228 orders from 68 customers, $11,565.55. That’s a real business now.',
      uk: '228 замовлень від 68 клієнтів, $11,565.55. Це вже справжній бізнес.',
    },
    solution: `SELECT COUNT(DISTINCT o.order_id) AS orders,\n       COUNT(DISTINCT o.customer_id) AS customers,\n       ROUND(SUM(${lineRevenue}), 2) AS revenue\nFROM orders o\nJOIN order_items oi ON oi.order_id = o.order_id\n${notCancelled};`,
    check: { checkColumnNames: true },
  },
  {
    id: 'l8-margin-by-category',
    kind: 'challenge',
    title: { en: 'Where the profit is', uk: 'Де прибуток' },
    from: 'maya',
    message: {
      en: 'Revenue isn’t profit. For each category, how much margin did online sales earn? That’s the price paid minus the product’s cost, times the quantity, added up. As always, cancelled orders don’t count. Columns `category` and `margin`, rounded to 2 decimal places, biggest first.',
      uk: 'Виторг — це ще не прибуток. Скільки маржі принесли онлайн-продажі в кожній категорії? Це сплачена ціна мінус собівартість товару, помножена на кількість, і все разом. Як завжди, скасовані замовлення не рахуються. Колонки `category` і `margin`, з округленням до 2 знаків після коми, від найбільшої.',
    },
    reply: {
      en: 'Plants earn us over $4,600 in margin, four times as much as Pots. They stay at the heart of the shop.',
      uk: 'Рослини приносять понад $4,600 маржі — учетверо більше, ніж горщики. Вони й далі в серці магазину.',
    },
    solution: `SELECT p.category,\n       ROUND(SUM(oi.quantity * (oi.unit_price - p.cost)), 2) AS margin\nFROM order_items oi\nJOIN orders o ON o.order_id = oi.order_id\nJOIN products p ON p.product_id = oi.product_id\n${notCancelled}\nGROUP BY p.category\nORDER BY margin DESC;`,
    check: { orderMatters: true, checkColumnNames: true },
  },
  {
    id: 'l8-top-customers',
    kind: 'challenge',
    title: { en: 'Our top 5 customers', uk: 'П’ятірка найкращих клієнтів' },
    from: 'maya',
    message: {
      en: 'Who are our 5 best customers by revenue, not counting cancelled orders? Show their first name, last name and revenue, rounded to 2 decimal places, highest first. Remember there are two Emma Wilsons: keep every customer apart.',
      uk: 'Хто наші 5 найкращих клієнтів за виторгом, без скасованих замовлень? Покажіть їхні ім’я, прізвище й виторг, з округленням до 2 знаків після коми, від найбільшого. Пам’ятайте про двох Емм Вілсон: не змішуйте клієнтів.',
    },
    tip: {
      en: 'You can group by a column without showing it. Put `customer_id` in GROUP BY, but leave it out of SELECT.',
      uk: 'Групувати можна й за колонкою, яку ви не показуєте. Додайте `customer_id` у GROUP BY, але не пишіть її в SELECT.',
    },
    reply: {
      en: 'Lucas Reed, $782! He found us at the market, too. I’m sending all five a hand-written card.',
      uk: 'Lucas Reed, $782! І він теж дізнався про нас на ринку. Надішлю всім п’ятьом листівки, підписані від руки.',
    },
    solution: `SELECT c.first_name, c.last_name, ROUND(SUM(${lineRevenue}), 2) AS revenue\nFROM customers c\nJOIN orders o ON o.customer_id = c.customer_id\nJOIN order_items oi ON oi.order_id = o.order_id\n${notCancelled}\nGROUP BY c.customer_id, c.first_name, c.last_name\nORDER BY revenue DESC\nLIMIT 5;`,
    check: { orderMatters: true },
  },
  {
    id: 'l8-orders-per-customer',
    kind: 'challenge',
    title: { en: 'Who keeps coming back', uk: 'Хто повертається' },
    from: 'maya',
    message: {
      en: 'Which source brings customers who keep coming back? For each `source`, show how many customers ordered and their average number of orders, rounded to 1 decimal place. Leave out cancelled orders. Call the columns `source`, `customers` and `orders_per_customer`, highest average first.',
      uk: 'Яке джерело приводить клієнтів, які повертаються знову? Для кожного `source` покажіть, скільки клієнтів замовляли, і їхню середню кількість замовлень, з округленням до 1 знака після коми. Скасовані замовлення не враховуйте. Назвіть колонки `source`, `customers` і `orders_per_customer`, від найбільшого середнього.',
    },
    tip: dividing,
    reply: {
      en: 'Friends first, 5.5 orders each, then the market at 4.0. Instagram and Google bring people who buy two or three times.',
      uk: 'Першими — друзі, по 5.5 замовлення, потім ринок — 4.0. Instagram і Google приводять людей, які купують два-три рази.',
    },
    solution: `SELECT c.source,\n       COUNT(DISTINCT c.customer_id) AS customers,\n       ROUND(1.0 * COUNT(*) / COUNT(DISTINCT c.customer_id), 1) AS orders_per_customer\nFROM customers c\nJOIN orders o ON o.customer_id = c.customer_id\n${notCancelled}\nGROUP BY c.source\nORDER BY orders_per_customer DESC;`,
    check: { orderMatters: true, checkColumnNames: true },
  },
  {
    id: 'l8-revenue-per-customer',
    kind: 'challenge',
    title: { en: 'What a customer is worth', uk: 'Скільки вартий клієнт' },
    from: 'maya',
    message: {
      en: 'And what is a customer from each source worth? For each `source`, show the revenue per customer who ordered, rounded to 2 decimal places, highest first. Leave out cancelled orders. Call the columns `source` and `revenue_per_customer`.',
      uk: 'А скільки вартий клієнт із кожного джерела? Для кожного `source` покажіть виторг на одного клієнта, який замовляв, з округленням до 2 знаків після коми, від найбільшого. Скасовані замовлення не враховуйте. Назвіть колонки `source` і `revenue_per_customer`.',
    },
    tip: dividing,
    reply: {
      en: 'A market customer is worth $215, almost twice an Instagram customer at $120. That changes how I see the stall.',
      uk: 'Клієнт із ринку вартий $215 — майже вдвічі більше, ніж клієнт з Instagram із його $120. Це змінює мій погляд на ятку.',
    },
    solution: `SELECT c.source,\n       ROUND(1.0 * SUM(${lineRevenue}) / COUNT(DISTINCT c.customer_id), 2) AS revenue_per_customer\nFROM customers c\nJOIN orders o ON o.customer_id = c.customer_id\nJOIN order_items oi ON oi.order_id = o.order_id\n${notCancelled}\nGROUP BY c.source\nORDER BY revenue_per_customer DESC;`,
    check: { orderMatters: true, checkColumnNames: true },
  },
  {
    id: 'l8-spring20-baskets',
    kind: 'challenge',
    title: { en: 'Did SPRING20 pay off?', uk: 'Чи окупився SPRING20?' },
    from: 'maya',
    message: {
      en: 'Leo wants to run SPRING20 again. For each promo code, with No promo for orders without one, show the number of orders and the average basket: revenue divided by orders, rounded to 2 decimal places. Cancelled orders don’t count. Columns `promo`, `orders` and `avg_basket`, biggest basket first.',
      uk: 'Лео хоче повторити SPRING20. Для кожного промокоду (No promo для замовлень без коду) покажіть кількість замовлень і середній кошик: виторг, поділений на кількість замовлень, з округленням до 2 знаків після коми. Скасовані замовлення не рахуються. Колонки `promo`, `orders` і `avg_basket`, від найбільшого кошика.',
    },
    tip: dividing,
    reply: {
      en: '$26.88 with SPRING20 against $57.48 without. Lots of small orders, and a quarter of them came back. Sorry, Leo.',
      uk: '$26.88 із SPRING20 проти $57.48 без нього. Багато маленьких замовлень, і чверть із них повернули. Вибач, Лео.',
    },
    solution: `SELECT CASE WHEN o.promo_code IS NULL THEN 'No promo' ELSE o.promo_code END AS promo,\n       COUNT(DISTINCT o.order_id) AS orders,\n       ROUND(1.0 * SUM(${lineRevenue}) / COUNT(DISTINCT o.order_id), 2) AS avg_basket\nFROM orders o\nJOIN order_items oi ON oi.order_id = o.order_id\n${notCancelled}\nGROUP BY promo\nORDER BY avg_basket DESC;`,
    check: { orderMatters: true, checkColumnNames: true },
  },
  {
    id: 'l8-best-saturdays',
    kind: 'challenge',
    title: { en: 'Our best Saturdays', uk: 'Наші найкращі суботи' },
    from: 'maya',
    message: {
      en: 'Which 3 Saturdays brought the stall the most revenue? Show `sale_date` and `revenue`, highest first.',
      uk: 'Які 3 суботи принесли ятці найбільше виторгу? Покажіть `sale_date` і `revenue`, від найбільшого.',
    },
    reply: {
      en: 'A cold Saturday in January came first! People buy plants to cheer up winter.',
      uk: 'Першою стала холодна субота в січні! Люди купують рослини, щоб скрасити зиму.',
    },
    solution:
      'SELECT sale_date, SUM(quantity * unit_price) AS revenue\nFROM market_sales\nGROUP BY sale_date\nORDER BY revenue DESC\nLIMIT 3;',
    check: { orderMatters: true, checkColumnNames: true },
  },
  {
    id: 'l8-stall-saturday',
    kind: 'challenge',
    title: { en: 'An average Saturday', uk: 'Звичайна субота' },
    from: 'maya',
    message: {
      en: 'If I open a second stall, I need to know what a Saturday is worth. In one row: the number of Saturdays we traded, the revenue per Saturday and the margin per Saturday (price paid minus cost, times quantity), both rounded to 2 decimal places. Columns `saturdays`, `revenue_per_saturday` and `margin_per_saturday`.',
      uk: 'Якщо я відкрию другу ятку, мені треба знати, скільки вартує одна субота. В одному рядку: кількість субот, коли ми торгували, виторг за суботу і маржа за суботу (сплачена ціна мінус собівартість, помножена на кількість), обидва з округленням до 2 знаків після коми. Колонки `saturdays`, `revenue_per_saturday` і `margin_per_saturday`.',
    },
    tip: dividing,
    reply: {
      en: '26 Saturdays, about $85 in sales and $55 in margin each. Enough to cover a pitch fee with room to spare.',
      uk: '26 субот, щоразу близько $85 продажів і $55 маржі. Цього вистачить на плату за місце, ще й залишиться.',
    },
    solution:
      'SELECT COUNT(DISTINCT m.sale_date) AS saturdays,\n       ROUND(1.0 * SUM(m.quantity * m.unit_price) / COUNT(DISTINCT m.sale_date), 2) AS revenue_per_saturday,\n       ROUND(1.0 * SUM(m.quantity * (m.unit_price - p.cost)) / COUNT(DISTINCT m.sale_date), 2) AS margin_per_saturday\nFROM market_sales m\nJOIN products p ON p.product_id = m.product_id;',
    check: { checkColumnNames: true },
  },
  {
    id: 'l8-market-fans-newsletter',
    kind: 'challenge',
    title: {
      en: 'Market fans, missing from the newsletter',
      uk: 'Прихильники ринку поза розсилкою',
    },
    from: 'maya',
    message: {
      en: 'Our market customers are our best. Which customers who found us at the market are not on the newsletter list yet? Show their emails.',
      uk: 'Наші клієнти з ринку — найкращі. Хто з клієнтів, які дізналися про нас на ринку, ще не в списку розсилки? Покажіть їхні адреси.',
    },
    reply: {
      en: 'Seven, and Lucas Reed, our best customer, is one of them! Leo will invite them all this week.',
      uk: 'Семеро, і серед них Lucas Reed, наш найкращий клієнт! Лео запросить їх усіх цього тижня.',
    },
    solution:
      "SELECT email FROM customers\nWHERE source = 'Market'\nEXCEPT\nSELECT email FROM newsletter_subscribers;",
  },
  {
    id: 'l8-the-decision',
    kind: 'predict',
    title: { en: 'Maya’s decision', uk: 'Рішення Маї' },
    from: 'maya',
    message: {
      en: 'You found the numbers that matter: a market customer is worth $214.53, an Instagram customer $120.23, and a SPRING20 basket is $26.88 against $57.48 without a promo. I have budget for one plan next season. Which one do the numbers support?',
      uk: 'Ви знайшли цифри, які мають значення: клієнт із ринку вартий $214.53, клієнт з Instagram — $120.23, а кошик із SPRING20 — $26.88 проти $57.48 без промокоду. На наступний сезон у мене є бюджет на один план. Який із них підтримують цифри?',
    },
    reply: {
      en: 'A second market stall it is. Thank you: a season ago these numbers lived in spreadsheets, and now you’ve answered my biggest question with SQL.',
      uk: 'Отже, друга ятка на ринку. Дякую: ще сезон тому ці цифри жили в таблицях, а тепер ви відповіли на моє найважливіше питання за допомогою SQL.',
    },
    query: evidence,
    queryHidden: true,
    question: {
      en: 'Which plan do the numbers support?',
      uk: 'Який план підтримують цифри?',
    },
    options: [
      {
        label: { en: 'A second market stall', uk: 'Друга ятка на ринку' },
        why: {
          en: 'Yes. Customers who meet us at the market spend almost twice as much as Instagram customers and come back more often, and every Saturday brings margin of its own.',
          uk: 'Так. Клієнти, які знайомляться з нами на ринку, витрачають майже вдвічі більше, ніж клієнти з Instagram, і частіше повертаються, а кожна субота ще й сама приносить маржу.',
        },
      },
      {
        label: { en: 'More Instagram marketing', uk: 'Більше реклами в Instagram' },
        why: {
          en: 'Instagram brings many customers, but each one spends about $120, the least of any source.',
          uk: 'Instagram приводить багато клієнтів, але кожен витрачає близько $120 — найменше з усіх джерел.',
        },
      },
      {
        label: { en: 'Repeat the SPRING20 sale', uk: 'Повторити розпродаж SPRING20' },
        why: {
          en: 'SPRING20 baskets were less than half the usual size, and over a quarter of those orders came back.',
          uk: 'Кошики з SPRING20 не дотягували й до половини звичайних, а понад чверть цих замовлень повернули.',
        },
      },
    ],
    answer: 0,
    verify: (result) => {
      const value = (fact: string) => Number(result.rows.find((row) => row[0] === fact)?.[1])
      if (value('Revenue per Instagram customer') > value('Revenue per Market customer')) {
        return 'More Instagram marketing'
      }
      return value('Average SPRING20 basket') > value('Average basket without a promo')
        ? 'Repeat the SPRING20 sale'
        : 'A second market stall'
    },
  },
]
