import type { Localized, Task } from '../types'
import { dividing } from './tips'

/**
 * Bonus practice: 30 tasks across everything the course teaches, for students who want more.
 * It isn't a level. It has its own page and progress, and the course is complete without it.
 * Each task names the lesson that refreshes what it needs (`lesson`), as there are no new ones.
 */
export interface BonusPart {
  title: Localized
  /** The levels this part goes back to. */
  note: Localized
  tasks: Task[]
}

const picking: Task[] = [
  {
    id: 'bonus-half-price',
    lesson: 'l1-lesson-order',
    title: { en: 'Half-price weekend', uk: 'Вихідні за пів ціни' },
    from: 'maya',
    message: {
      en: 'The season is over, and some shelves are still full! For a half-price weekend, show the name, the stock and half of the price, as `half_price`, of every product with 40 or more units in stock. Most stock first, and by name when the stock is the same.',
      uk: 'Сезон закінчився, а деякі полиці досі повні! Для вихідних за пів ціни покажіть назву, запас і половину ціни (назвіть колонку `half_price`) кожного товару, якого на складі 40 або більше. Спершу ті, яких найбільше, а за однакового запасу — за назвою.',
    },
    reply: {
      en: 'Ten products, with 120 little Echeverias in front at $3 each. People will carry them home by the tray!',
      uk: 'Десять товарів, а попереду 120 маленьких Echeveria по $3. Їх розбиратимуть цілими лотками!',
    },
    solution:
      'SELECT name, stock, price / 2 AS half_price\nFROM products\nWHERE stock >= 40\nORDER BY stock DESC, name;',
    hints: [
      {
        en: 'You can calculate right in SELECT: `price / 2 AS half_price`. WHERE keeps the rows with enough stock.',
        uk: 'Рахувати можна прямо в SELECT: `price / 2 AS half_price`. WHERE залишить рядки з достатнім запасом.',
      },
      {
        en: 'Sort by two columns, and only the first one needs DESC: `ORDER BY stock DESC, name`.',
        uk: 'Сортуйте за двома колонками, і DESC потрібен лише першій: `ORDER BY stock DESC, name`.',
      },
    ],
    check: { orderMatters: true, checkColumnNames: true },
  },
  {
    id: 'bonus-canadian-cities',
    lesson: 'l1-lesson-distinct',
    title: { en: 'Where we deliver in Canada', uk: 'Куди ми доставляємо в Канаді' },
    from: 'leo',
    message: {
      en: 'I’m updating the delivery page. Which Canadian cities do our customers live in? Show each city once, in alphabetical order, and leave out the customers who didn’t tell us their city.',
      uk: 'Оновлюю сторінку про доставку. У яких канадських містах живуть наші клієнти? Покажіть кожне місто один раз, за абеткою, і не враховуйте клієнтів, які не вказали місто.',
    },
    reply: {
      en: 'Five cities, from Calgary to Vancouver. The page is up to date.',
      uk: 'П’ять міст, від Calgary до Vancouver. Сторінку оновлено.',
    },
    solution:
      "SELECT DISTINCT city\nFROM customers\nWHERE country = 'Canada' AND city IS NOT NULL\nORDER BY city;",
    hints: [
      {
        en: 'DISTINCT right after SELECT shows each city once.',
        uk: 'DISTINCT одразу після SELECT покаже кожне місто один раз.',
      },
      {
        en: 'Two conditions: the country is Canada, and the city `IS NOT NULL`.',
        uk: 'Дві умови: країна — Canada, а місто — `IS NOT NULL`.',
      },
    ],
    check: { orderMatters: true },
  },
  {
    id: 'bonus-predict-not-safe',
    lesson: 'l2-lesson-null',
    kind: 'predict',
    title: { en: 'Warning cards', uk: 'Попереджувальні картки' },
    from: 'priya',
    message: {
      en: 'I’m printing warning cards for plants that aren’t safe for pets. A reminder: `pet_safe` is 1 for safe plants, 0 for the others, and empty for everything that isn’t a plant. Without running it: which products will this query return?',
      uk: 'Друкую попереджувальні картки для рослин, небезпечних для тварин. Нагадаю: `pet_safe` — це 1 для безпечних рослин, 0 для інших, а для всього, що не рослина, там порожньо. Не запускаючи запит: які товари він поверне?',
    },
    reply: {
      en: 'Eight cards, then, and no warning on the watering can.',
      uk: 'Отже, вісім карток, і жодного попередження на лійці.',
    },
    query: 'SELECT name\nFROM products\nWHERE pet_safe <> 1;',
    question: { en: 'Which products will it return?', uk: 'Які товари він поверне?' },
    options: [
      {
        label: {
          en: 'Every product except the pet-safe plants',
          uk: 'Усі товари, крім безпечних рослин',
        },
        why: {
          en: 'It sounds like that, but pots and tools have NULL in `pet_safe`, and comparing with NULL never gives “true”.',
          uk: 'Звучить саме так, але в горщиків та інструментів у `pet_safe` стоїть NULL, а порівняння з NULL ніколи не справджується.',
        },
      },
      {
        label: {
          en: 'Only the plants that aren’t pet-safe',
          uk: 'Лише рослини, небезпечні для тварин',
        },
        why: {
          en: 'Yes: only rows with 0. The rows with NULL drop out, because SQL can’t say whether an unknown value differs from 1.',
          uk: 'Так: лише рядки з 0. Рядки з NULL випадають, бо SQL не може сказати, чи відрізняється невідоме значення від 1.',
        },
      },
      {
        label: { en: 'Only pots, tools and soil', uk: 'Лише горщики, інструменти й ґрунт' },
        why: {
          en: 'Those have NULL. To find them, you would write `pet_safe IS NULL`.',
          uk: 'У них NULL. Щоб їх знайти, треба написати `pet_safe IS NULL`.',
        },
      },
    ],
    answer: 1,
    verify: (result) =>
      result.rows.length === 8 ? 'Only the plants that aren’t pet-safe' : 'something else',
  },
  {
    id: 'bonus-fix-two-sources',
    lesson: 'l2-lesson-and-or',
    kind: 'fix',
    title: { en: 'Friends and market', uk: 'Друзі та ринок' },
    from: 'leo',
    message: {
      en: 'Our most loyal customers come from friends and from the market stall. I wanted the first name and source of everyone from either of the two, but I get nobody at all. Can you fix it?',
      uk: 'Наші найвідданіші клієнти приходять від друзів і з ятки на ринку. Я хотів побачити ім’я і джерело кожного, хто прийшов звідти чи звідти, але не бачу нікого. Можете виправити?',
    },
    reply: {
      en: '29 people! Of course: one customer can’t have two sources at the same time.',
      uk: '29 людей! Ну звісно: в одного клієнта не може бути двох джерел одночасно.',
    },
    broken:
      "SELECT first_name, source\nFROM customers\nWHERE source = 'Friend' AND source = 'Market';",
    solution: "SELECT first_name, source\nFROM customers\nWHERE source IN ('Friend', 'Market');",
    hints: [
      {
        en: 'SQL checks one row at a time. Can the source of a single customer be Friend and Market at once?',
        uk: 'SQL перевіряє по одному рядку. Чи може джерело одного клієнта бути одночасно Friend і Market?',
      },
      {
        en: 'You need OR between the conditions, or a list: `source IN (…)`.',
        uk: 'Між умовами потрібен OR або список: `source IN (…)`.',
      },
    ],
  },
  {
    id: 'bonus-not-gmail',
    lesson: 'l2-lesson-like',
    title: { en: 'Testers without Gmail', uk: 'Тестувальники без Gmail' },
    from: 'leo',
    message: {
      en: 'I’m testing a new email design, and first I want to see it outside Gmail. Show the first name and email of customers from the USA who signed up in 2025 and don’t have a Gmail address.',
      uk: 'Тестую новий дизайн листів і спершу хочу побачити його не в Gmail. Покажіть ім’я та email клієнтів зі США, які зареєструвалися у 2025 році й мають адресу не на Gmail.',
    },
    reply: {
      en: 'Five testers, and all of them have known us since last year. A perfect little group.',
      uk: 'П’ять тестувальників, і всі знають нас ще з минулого року. Чудова невелика група.',
    },
    solution:
      "SELECT first_name, email\nFROM customers\nWHERE country = 'USA'\n  AND signup_date BETWEEN '2025-01-01' AND '2025-12-31'\n  AND email NOT LIKE '%@gmail.com';",
    hints: [
      {
        en: 'Three conditions joined with AND: the country, the signup date and the email.',
        uk: 'Три умови, поєднані через AND: країна, дата реєстрації та email.',
      },
      {
        en: "NOT turns LIKE around as well: `email NOT LIKE '%@gmail.com'`. For the year, use BETWEEN with its first and last day.",
        uk: "NOT перевертає і LIKE: `email NOT LIKE '%@gmail.com'`. Для року візьміть BETWEEN із його першим і останнім днем.",
      },
    ],
  },
]

const counting: Task[] = [
  {
    id: 'bonus-may-buyers',
    lesson: 'l3-lesson-count-values',
    title: { en: 'Who ordered in May?', uk: 'Хто замовляв у травні?' },
    from: 'maya',
    message: {
      en: 'May was our busiest month. How many different customers ordered in May 2026? Cancelled orders don’t count, as always. Just one number, please.',
      uk: 'Травень був нашим найзавантаженішим місяцем. Скільки різних клієнтів зробили замовлення в травні 2026 року? Скасовані замовлення, як завжди, не рахуються. Лише одне число, будь ласка.',
    },
    reply: {
      en: '42 people behind 62 orders. Some of them came back within the same month!',
      uk: '42 людини і 62 замовлення. Дехто повернувся ще того самого місяця!',
    },
    solution:
      "SELECT COUNT(DISTINCT customer_id)\nFROM orders\nWHERE order_date BETWEEN '2026-05-01' AND '2026-05-31'\n  AND status <> 'Cancelled';",
    hints: [
      {
        en: 'Someone who ordered twice should count once: `COUNT(DISTINCT customer_id)`.',
        uk: 'Того, хто замовив двічі, треба порахувати один раз: `COUNT(DISTINCT customer_id)`.',
      },
      {
        en: 'In WHERE, keep the dates from `2026-05-01` to `2026-05-31`, and only orders that aren’t Cancelled.',
        uk: 'У WHERE залиште дати від `2026-05-01` до `2026-05-31` і лише нескасовані замовлення.',
      },
    ],
  },
  {
    id: 'bonus-category-overview',
    lesson: 'l3-lesson-group-by',
    title: { en: 'An overview for the insurance', uk: 'Огляд для страхової' },
    from: 'priya',
    message: {
      en: 'The insurance company wants an overview of the warehouse. For each category, show how many units we have in stock altogether, the lowest price and the highest price.',
      uk: 'Страхова компанія просить огляд складу. Для кожної категорії покажіть, скільки одиниць у нас на складі загалом, найнижчу ціну й найвищу ціну.',
    },
    reply: {
      en: '468 plants under one roof. No wonder it smells like a jungle in here.',
      uk: '468 рослин під одним дахом. Не дивно, що тут пахне джунглями.',
    },
    solution:
      'SELECT category, SUM(stock), MIN(price), MAX(price)\nFROM products\nGROUP BY category;',
    hints: [
      {
        en: 'One row per category means `GROUP BY category`.',
        uk: 'Один рядок на категорію — це `GROUP BY category`.',
      },
      {
        en: 'Three functions side by side: SUM for the stock, MIN and MAX for the price.',
        uk: 'Три функції поруч: SUM для запасу, MIN і MAX для ціни.',
      },
    ],
  },
  {
    id: 'bonus-predict-average',
    lesson: 'l3-lesson-sum-avg',
    kind: 'predict',
    title: { en: 'The order nobody rated', uk: 'Замовлення без оцінки' },
    from: 'priya',
    message: {
      en: 'Look at four of our orders. Three of them were rated 2, 5 and 5, and the fourth one wasn’t rated at all. Without running it: what average will this query show?',
      uk: 'Подивіться на чотири наші замовлення. Три з них оцінили на 2, 5 і 5, а четверте не оцінили взагалі. Не запускаючи запит: яке середнє він покаже?',
    },
    reply: {
      en: 'So a missing rating doesn’t pull us down. Good to know!',
      uk: 'Отже, відсутня оцінка не тягне нас униз. Добре знати!',
    },
    query: 'SELECT AVG(rating)\nFROM orders\nWHERE order_id IN (1187, 1192, 1193, 1195);',
    question: { en: 'What average will it show?', uk: 'Яке середнє він покаже?' },
    options: [
      {
        label: '3.0',
        why: {
          en: 'That’s 12 divided by all 4 orders, as if the missing rating were a zero. AVG doesn’t count it at all.',
          uk: 'Це 12, поділене на всі 4 замовлення, ніби відсутня оцінка — нуль. AVG її взагалі не враховує.',
        },
      },
      {
        label: '4.0',
        why: {
          en: 'Yes: 2 + 5 + 5 is 12, divided by the 3 ratings that exist.',
          uk: 'Так: 2 + 5 + 5 — це 12, поділене на 3 наявні оцінки.',
        },
      },
      {
        label: 'NULL',
        why: {
          en: 'One NULL doesn’t spoil the average: AVG skips it. You’d get NULL only if none of the orders had a rating.',
          uk: 'Один NULL не псує середнього: AVG його пропускає. NULL вийшов би, лише якби жодне замовлення не мало оцінки.',
        },
      },
    ],
    answer: 1,
    verify: (result) => Number(result.rows[0]?.[0]).toFixed(1),
  },
  {
    id: 'bonus-fix-shipping-average',
    lesson: 'l3-lesson-sum-avg',
    kind: 'fix',
    title: { en: 'A bracket out of place', uk: 'Дужка не на місці' },
    from: 'priya',
    message: {
      en: 'I wanted the average shipping cost for each promo code, rounded to 2 decimal places and without cancelled orders. But SQLite complains about AVG. Can you fix it?',
      uk: 'Мені потрібна середня вартість доставки для кожного промокоду, з округленням до 2 знаків після коми і без скасованих замовлень. Але SQLite скаржиться на AVG. Можете виправити?',
    },
    reply: {
      en: '$6.48 for SPRING20 orders, about twice as much as without a code. Small orders don’t reach free shipping!',
      uk: '$6.48 для замовлень зі SPRING20 — приблизно вдвічі більше, ніж без коду. Маленькі замовлення не дотягують до безкоштовної доставки!',
    },
    broken:
      "SELECT promo_code, ROUND(AVG(shipping_cost, 2))\nFROM orders\nWHERE status <> 'Cancelled'\nGROUP BY promo_code;",
    solution:
      "SELECT promo_code, ROUND(AVG(shipping_cost), 2)\nFROM orders\nWHERE status <> 'Cancelled'\nGROUP BY promo_code;",
    hints: [
      {
        en: 'AVG takes one value: the column. Whose is the number 2?',
        uk: 'AVG приймає одне значення — колонку. Кому належить число 2?',
      },
      {
        en: 'Close AVG’s bracket right after `shipping_cost`, so that the 2 goes to ROUND.',
        uk: 'Закрийте дужку AVG одразу після `shipping_cost`, щоб 2 дісталося ROUND.',
      },
    ],
  },
  {
    id: 'bonus-signups-by-year',
    lesson: 'l3-lesson-months',
    title: { en: 'Growing year by year', uk: 'Зростаємо рік за роком' },
    from: 'leo',
    message: {
      en: 'For a chart on our About page: how many customers signed up in each year? Show the year, like `2025`, and the number of customers.',
      uk: 'Для графіка на сторінці «Про нас»: скільки клієнтів зареєструвалося кожного року? Покажіть рік, наприклад `2025`, і кількість клієнтів.',
    },
    reply: {
      en: '22 in 2025, and 58 in just the first half of 2026. We’re growing like ivy!',
      uk: '22 у 2025 році й 58 лише за першу половину 2026-го. Ростемо, як плющ!',
    },
    solution: 'SELECT SUBSTR(signup_date, 1, 4) AS year, COUNT(*)\nFROM customers\nGROUP BY year;',
    hints: [
      {
        en: 'In a date like `2025-03-14`, the year is the first 4 characters. SUBSTR can cut them out.',
        uk: 'У даті на зразок `2025-03-14` рік — це перші 4 символи. SUBSTR може їх вирізати.',
      },
      {
        en: 'Name that column with AS and group by the name: `SUBSTR(signup_date, 1, 4) AS year`.',
        uk: 'Назвіть цю колонку через AS і згрупуйте за назвою: `SUBSTR(signup_date, 1, 4) AS year`.',
      },
    ],
  },
]

const groupsAndCase: Task[] = [
  {
    id: 'bonus-shipping-spenders',
    lesson: 'l4-lesson-having',
    title: { en: 'Too much for shipping', uk: 'Забагато за доставку' },
    from: 'priya',
    message: {
      en: 'Some customers pay a lot for shipping over time. Which ones paid more than $30 in total, not counting cancelled orders? Show the `customer_id` and the total, rounded to 2 decimal places.',
      uk: 'Деякі клієнти з часом платять за доставку чимало. Хто заплатив загалом понад $30, без скасованих замовлень? Покажіть `customer_id` і суму, з округленням до 2 знаків після коми.',
    },
    reply: {
      en: 'Four customers, and number 22 paid $41.70! They deserve a free delivery or two.',
      uk: 'Четверо клієнтів, а номер 22 заплатив $41.70! Вони заслужили кілька безкоштовних доставок.',
    },
    solution:
      "SELECT customer_id, ROUND(SUM(shipping_cost), 2)\nFROM orders\nWHERE status <> 'Cancelled'\nGROUP BY customer_id\nHAVING SUM(shipping_cost) > 30;",
    hints: [
      {
        en: 'A fact about one order goes in WHERE; a fact about all of a customer’s orders together goes in HAVING.',
        uk: 'Факт про одне замовлення — у WHERE, а про всі замовлення клієнта разом — у HAVING.',
      },
      {
        en: 'After `GROUP BY customer_id`, add `HAVING SUM(shipping_cost) > 30`.',
        uk: 'Після `GROUP BY customer_id` додайте `HAVING SUM(shipping_cost) > 30`.',
      },
    ],
  },
  {
    id: 'bonus-fix-quotes',
    lesson: 'l5-lesson-case',
    kind: 'fix',
    title: { en: 'Reorder or fine?', uk: 'Замовляти чи ні?' },
    from: 'priya',
    message: {
      en: 'Every product should get an `action`: Reorder when fewer than 10 are left, and Fine otherwise. But SQLite says there’s no such column. I don’t want a column, I want a word! Can you fix it?',
      uk: 'Кожен товар має отримати `action`: Reorder, якщо лишилося менше ніж 10, і Fine в інших випадках. Але SQLite каже, що такої колонки немає. Мені не потрібна колонка, мені потрібне слово! Можете виправити?',
    },
    reply: {
      en: 'Five products to reorder. Words need quotes, numbers don’t. I’ll remember that!',
      uk: 'П’ять товарів треба замовити. Словам потрібні лапки, числам — ні. Запам’ятаю!',
    },
    broken:
      'SELECT name, stock,\n  CASE WHEN stock < 10 THEN Reorder\n       ELSE Fine\n  END AS action\nFROM products;',
    solution:
      "SELECT name, stock,\n  CASE WHEN stock < 10 THEN 'Reorder'\n       ELSE 'Fine'\n  END AS action\nFROM products;",
    hints: [
      {
        en: 'Without quotes, SQL thinks a word is the name of a column.',
        uk: 'Без лапок SQL думає, що слово — це назва колонки.',
      },
      {
        en: "Put both labels in single quotes: `'Reorder'` and `'Fine'`.",
        uk: "Візьміть обидві мітки в одинарні лапки: `'Reorder'` і `'Fine'`.",
      },
    ],
  },
  {
    id: 'bonus-happy-unhappy',
    lesson: 'l5-lesson-conditional-counts',
    title: { en: 'Happy and unhappy months', uk: 'Вдалі й невдалі місяці' },
    from: 'priya',
    message: {
      en: 'I’d like to compare how customers felt from month to month. For each `month`, like `2026-01`, show how many orders were rated 4 or 5, as `happy`, and how many were rated 1 or 2, as `unhappy`.',
      uk: 'Хочу порівняти настрій клієнтів місяць за місяцем. Для кожного `month`, наприклад `2026-01`, покажіть, скільки замовлень оцінили на 4 або 5 (`happy`) і скільки — на 1 або 2 (`unhappy`).',
    },
    reply: {
      en: 'Nine unhappy ratings in May, and only two in all the other months together. I know which courier to call.',
      uk: 'Дев’ять поганих оцінок у травні й лише дві за всі інші місяці разом. Я знаю, якому кур’єру зателефонувати.',
    },
    solution:
      'SELECT SUBSTR(order_date, 1, 7) AS month,\n  SUM(CASE WHEN rating >= 4 THEN 1 ELSE 0 END) AS happy,\n  SUM(CASE WHEN rating <= 2 THEN 1 ELSE 0 END) AS unhappy\nFROM orders\nGROUP BY month;',
    hints: [
      {
        en: 'Two counts side by side, each with its own condition: `SUM(CASE WHEN … THEN 1 ELSE 0 END)`.',
        uk: 'Два підрахунки поруч, кожен зі своєю умовою: `SUM(CASE WHEN … THEN 1 ELSE 0 END)`.',
      },
      {
        en: 'The month is `SUBSTR(order_date, 1, 7)`. Name it with AS and group by it.',
        uk: 'Місяць — це `SUBSTR(order_date, 1, 7)`. Назвіть його через AS і згрупуйте за ним.',
      },
    ],
    check: { checkColumnNames: true },
  },
  {
    id: 'bonus-predict-late-100',
    lesson: 'l5-lesson-percentages',
    kind: 'predict',
    title: { en: 'A percentage that comes too late', uk: 'Запізнілий відсоток' },
    from: 'leo',
    message: {
      en: '14 of our 240 orders were returned. My calculator says that’s 5.8 percent. Without running it: what will my query say?',
      uk: 'Із 240 наших замовлень повернули 14. Мій калькулятор каже, що це 5.8 відсотка. Не запускаючи: що скаже мій запит?',
    },
    reply: {
      en: 'Zero returns would be lovely, but no. So 100.0 goes first. Got it!',
      uk: 'Нуль повернень — це було б чудово, але ні. Отже, 100.0 ставимо на початку. Зрозумів!',
    },
    query:
      "SELECT SUM(CASE WHEN status = 'Returned' THEN 1 ELSE 0 END)\n       / COUNT(*) * 100.0 AS returned_pct\nFROM orders;",
    question: { en: 'What will the query show?', uk: 'Що покаже запит?' },
    options: [
      {
        label: '5.8',
        why: {
          en: 'It would be about 5.8 with 100.0 at the front. Here the division happens first, between two whole numbers.',
          uk: 'Було б близько 5.8, якби 100.0 стояло на початку. Тут спершу виконується ділення двох цілих чисел.',
        },
      },
      {
        label: '5.0',
        why: {
          en: 'The decimals do get lost, but earlier than that: 14 / 240 is already 0, and 0 times 100.0 is still 0.',
          uk: 'Дробова частина справді губиться, але ще раніше: 14 / 240 — це вже 0, а 0, помножений на 100.0, — теж 0.',
        },
      },
      {
        label: '0.0',
        why: {
          en: 'Yes: 14 / 240 with whole numbers is 0, and multiplying by 100.0 afterwards can’t bring the decimals back.',
          uk: 'Так: 14 / 240 із цілими числами — це 0, і множення на 100.0 після цього вже не поверне дробову частину.',
        },
      },
    ],
    answer: 2,
    verify: (result) => Number(result.rows[0]?.[0]).toFixed(1),
  },
  {
    id: 'bonus-canada-share',
    lesson: 'l5-lesson-percentages',
    title: { en: 'Which source brings Canadians?', uk: 'Яке джерело приводить канадців?' },
    from: 'leo',
    message: {
      en: 'For each `source`, what percentage of its customers live in Canada? Round it to 1 decimal place, and leave out the customers with no source.',
      uk: 'Який відсоток клієнтів із кожного `source` живе в Канаді? Округліть до 1 знака після коми й не враховуйте клієнтів без джерела.',
    },
    reply: {
      en: 'Instagram leads with 31.8%, but the four are closer than I expected.',
      uk: 'Попереду Instagram із 31.8%, але всі чотири ближчі одне до одного, ніж я думав.',
    },
    solution:
      "SELECT source,\n  ROUND(100.0 * SUM(CASE WHEN country = 'Canada' THEN 1 ELSE 0 END) / COUNT(*), 1)\nFROM customers\nWHERE source IS NOT NULL\nGROUP BY source;",
    hints: [
      {
        en: "Count the Canadians in each group with `SUM(CASE WHEN country = 'Canada' THEN 1 ELSE 0 END)`.",
        uk: "Порахуйте канадців у кожній групі через `SUM(CASE WHEN country = 'Canada' THEN 1 ELSE 0 END)`.",
      },
      {
        en: 'Multiply by 100.0 first, then divide by `COUNT(*)`, and put ROUND around it all.',
        uk: 'Спершу помножте на 100.0, потім поділіть на `COUNT(*)` і візьміть усе в ROUND.',
      },
    ],
  },
]

const joining: Task[] = [
  {
    id: 'bonus-apology-list',
    lesson: 'l6-lesson-inner-join',
    title: { en: 'Letters of apology', uk: 'Листи з вибаченнями' },
    from: 'priya',
    message: {
      en: 'I want to write to everyone who gave us a bad rating. For every order rated 1 or 2, show the `order_id`, the customer’s first name, their email and the rating.',
      uk: 'Хочу написати кожному, хто поставив нам погану оцінку. Для кожного замовлення з оцінкою 1 або 2 покажіть `order_id`, ім’я клієнта, його email та оцінку.',
    },
    reply: {
      en: 'Eleven people. I’ll write to every one of them myself today.',
      uk: 'Одинадцять людей. Сьогодні ж напишу кожному особисто.',
    },
    solution:
      'SELECT o.order_id, c.first_name, c.email, o.rating\nFROM orders o\nJOIN customers c ON c.customer_id = o.customer_id\nWHERE o.rating <= 2;',
    hints: [
      {
        en: 'The rating is in orders, the name and email in customers. They share `customer_id`.',
        uk: 'Оцінка — в orders, а ім’я та email — у customers. Спільна колонка — `customer_id`.',
      },
      {
        en: 'After the JOIN … ON line, add `WHERE o.rating <= 2`.',
        uk: 'Після рядка з JOIN … ON додайте `WHERE o.rating <= 2`.',
      },
    ],
  },
  {
    id: 'bonus-gift-sets',
    lesson: 'l6-lesson-other-joins',
    title: { en: 'Gift sets under $20', uk: 'Подарункові набори до $20' },
    from: 'leo',
    message: {
      en: 'Gift sets! Pair every product from Accessories with every gift wrap. Show the product’s name, the wrap’s name as `wrap`, and the two prices together as `total`, but only for sets that cost less than $20.',
      uk: 'Подарункові набори! Поєднайте кожен товар з Accessories з кожним подарунковим пакуванням. Покажіть назву товару, назву пакування як `wrap` і суму двох цін як `total`, але лише для наборів, дешевших за $20.',
    },
    reply: {
      en: 'Six sets from $12 to $19, all with a Plant Mister or a Moss Pole. Ready for birthdays!',
      uk: 'Шість наборів від $12 до $19, і в кожному Plant Mister або Moss Pole. Готові до днів народження!',
    },
    solution:
      "SELECT p.name, g.name AS wrap, p.price + g.price AS total\nFROM products p\nCROSS JOIN gift_wraps g\nWHERE p.category = 'Accessories' AND p.price + g.price < 20;",
    hints: [
      {
        en: 'Every product with every wrap means CROSS JOIN, with no ON.',
        uk: 'Кожен товар із кожним пакуванням — це CROSS JOIN, без ON.',
      },
      {
        en: 'Both tables have `name` and `price`, so give them short names. In WHERE, repeat the sum: `p.price + g.price < 20`.',
        uk: 'В обох таблицях є `name` і `price`, тож дайте їм короткі назви. У WHERE повторіть суму: `p.price + g.price < 20`.',
      },
    ],
  },
  {
    id: 'bonus-fix-wrong-products',
    lesson: 'l6-lesson-inner-join',
    kind: 'fix',
    title: { en: 'That’s not what I packed', uk: 'Я пакувала не це' },
    from: 'priya',
    message: {
      en: 'I packed order 1006 myself, and there was an Echeveria in it. But this query says it was a Bird of Paradise! The number of rows is right, only the names are wrong. Can you fix it?',
      uk: 'Замовлення 1006 я пакувала сама, і там була Echeveria. Але цей запит каже, що Bird of Paradise! Кількість рядків правильна, неправильні лише назви. Можете виправити?',
    },
    reply: {
      en: 'Echeveria, Monstera, a watering can and a Snake Plant. Yes, that’s my box!',
      uk: 'Echeveria, Monstera, лійка і Snake Plant. Так, це моя коробка!',
    },
    broken:
      'SELECT p.name, oi.quantity\nFROM order_items oi\nJOIN products p ON p.product_id = oi.item_id\nWHERE oi.order_id = 1006;',
    solution:
      'SELECT p.name, oi.quantity\nFROM order_items oi\nJOIN products p ON p.product_id = oi.product_id\nWHERE oi.order_id = 1006;',
    hints: [
      {
        en: 'When names don’t belong to their rows, look at ON: which columns does it compare?',
        uk: 'Якщо назви не відповідають рядкам, подивіться на ON: які колонки він порівнює?',
      },
      {
        en: '`item_id` is the number of the order line itself. The product’s number in `order_items` is `product_id`.',
        uk: '`item_id` — це номер самого рядка замовлення. Номер товару в `order_items` — це `product_id`.',
      },
    ],
  },
  {
    id: 'bonus-plants-at-the-stall',
    lesson: 'l6-lesson-left-join',
    title: { en: 'Plants that never saw the market', uk: 'Рослини, які не бачили ринку' },
    from: 'maya',
    message: {
      en: 'Which plants have never been sold at the stall? For every product in Plants, show its name and how many times it appears in `market_sales`, with 0 for the ones we never sold there.',
      uk: 'Які рослини ми жодного разу не продали на ятці? Для кожного товару з Plants покажіть назву і скільки разів він трапляється в `market_sales`, із 0 для тих, яких ми там не продавали.',
    },
    reply: {
      en: 'Seven plants with a zero, and the Monstera is one of them! A few are coming with me on Saturday.',
      uk: 'Сім рослин із нулем, і серед них Monstera! У суботу візьму кілька із собою.',
    },
    solution:
      "SELECT p.name, COUNT(m.sale_id)\nFROM products p\nLEFT JOIN market_sales m ON m.product_id = p.product_id\nWHERE p.category = 'Plants'\nGROUP BY p.product_id, p.name;",
    hints: [
      {
        en: 'To keep plants with no sales, start FROM products and use LEFT JOIN.',
        uk: 'Щоб залишити рослини без продажів, почніть із FROM products і використайте LEFT JOIN.',
      },
      {
        en: 'Count a column from the right table, `COUNT(m.sale_id)`: `COUNT(*)` would give 1 instead of 0.',
        uk: 'Рахуйте колонку з правої таблиці, `COUNT(m.sale_id)`: `COUNT(*)` дав би 1 замість 0.',
      },
    ],
  },
  {
    id: 'bonus-predict-full-join',
    lesson: 'l6-lesson-other-joins',
    kind: 'predict',
    title: { en: 'Everyone on either list', uk: 'Усі з обох списків' },
    from: 'leo',
    message: {
      en: 'We have 80 customers and 60 newsletter subscribers, and 25 people are on both lists. Every email appears only once in each list. Without running it: how many rows will this FULL JOIN return?',
      uk: 'У нас 80 клієнтів і 60 підписників розсилки, і 25 людей є в обох списках. У кожному списку кожна адреса трапляється лише раз. Не запускаючи запит: скільки рядків поверне цей FULL JOIN?',
    },
    reply: {
      en: '115 different people! That’s a bigger audience than I thought.',
      uk: '115 різних людей! Це більша аудиторія, ніж я думав.',
    },
    query:
      'SELECT c.email AS customer, n.email AS subscriber\nFROM customers c\nFULL JOIN newsletter_subscribers n ON n.email = c.email;',
    question: { en: 'How many rows will it return?', uk: 'Скільки рядків він поверне?' },
    options: [
      {
        label: '25',
        why: {
          en: 'Those are only the matches, which is what plain JOIN would keep.',
          uk: 'Це лише пари, тобто те, що залишив би звичайний JOIN.',
        },
      },
      {
        label: '80',
        why: {
          en: 'That’s every customer, as with LEFT JOIN. FULL JOIN keeps the subscribers without a match too.',
          uk: 'Це всі клієнти, як у LEFT JOIN. FULL JOIN залишає ще й підписників без пари.',
        },
      },
      {
        label: '115',
        why: {
          en: 'Yes: 25 pairs, 55 customers without a match and 35 subscribers without a match.',
          uk: 'Так: 25 пар, 55 клієнтів без пари і 35 підписників без пари.',
        },
      },
      {
        label: '140',
        why: {
          en: 'That’s 80 + 60, as with UNION ALL. In a JOIN, each of the 25 people on both lists takes one row, not two.',
          uk: 'Це 80 + 60, як у UNION ALL. У JOIN кожен із 25 людей з обох списків займає один рядок, а не два.',
        },
      },
    ],
    answer: 2,
    verify: (result) => String(result.rows.length),
  },
  {
    id: 'bonus-basket-by-country',
    lesson: 'l6-lesson-three-tables',
    title: { en: 'Bigger baskets', uk: 'Чиї кошики більші' },
    from: 'maya',
    message: {
      en: 'Who fills bigger baskets, Canada or the USA? For each customer country, show the average order value: revenue divided by the number of orders, rounded to 2 decimal places. Leave out cancelled orders.',
      uk: 'У кого більші кошики — у Канади чи США? Для кожної країни клієнтів покажіть середню вартість замовлення: виторг, поділений на кількість замовлень, з округленням до 2 знаків після коми. Скасовані замовлення не враховуйте.',
    },
    tip: dividing,
    reply: {
      en: '$53.25 in the USA and $43.16 in Canada. I’ll ask Leo what we could offer our Canadians.',
      uk: '$53.25 у США і $43.16 у Канаді. Спитаю Лео, що ми можемо запропонувати канадцям.',
    },
    solution:
      "SELECT c.country,\n  ROUND(1.0 * SUM(oi.quantity * oi.unit_price) / COUNT(DISTINCT o.order_id), 2)\nFROM customers c\nJOIN orders o ON o.customer_id = c.customer_id\nJOIN order_items oi ON oi.order_id = o.order_id\nWHERE o.status <> 'Cancelled'\nGROUP BY c.country;",
    hints: [
      {
        en: 'Chain three tables: customers → orders → order_items. Revenue is `SUM(oi.quantity * oi.unit_price)`.',
        uk: 'З’єднайте три таблиці: customers → orders → order_items. Виторг — це `SUM(oi.quantity * oi.unit_price)`.',
      },
      {
        en: 'An order with 3 lines appears 3 times after the join, so count orders with `COUNT(DISTINCT o.order_id)`.',
        uk: 'Замовлення з 3 рядками після з’єднання трапляється 3 рази, тож рахуйте замовлення через `COUNT(DISTINCT o.order_id)`.',
      },
    ],
  },
]

const combining: Task[] = [
  {
    id: 'bonus-gift-price-list',
    lesson: 'l7-lesson-union',
    title: { en: 'One price list for gifts', uk: 'Один прайс-лист для подарунків' },
    from: 'leo',
    message: {
      en: 'I need one price list for the gift page: the name and price of every product in Accessories and of every gift wrap, all in a single list, cheapest first.',
      uk: 'Мені потрібен один прайс-лист для сторінки подарунків: назва й ціна кожного товару з Accessories і кожного подарункового пакування, усе в одному списку, від найдешевшого.',
    },
    reply: {
      en: 'From $2.50 for Kraft paper to $89 for the Bonsai Starter Kit. Something for everyone!',
      uk: 'Від $2.50 за Kraft paper до $89 за Bonsai Starter Kit. Кожен щось знайде!',
    },
    solution:
      "SELECT name, price FROM products\nWHERE category = 'Accessories'\nUNION ALL\nSELECT name, price FROM gift_wraps\nORDER BY price;",
    hints: [
      {
        en: 'Two queries with the same two columns, and UNION ALL between them.',
        uk: 'Два запити з тими самими двома колонками, а між ними UNION ALL.',
      },
      {
        en: 'ORDER BY sorts the whole list, so write it once, at the very end.',
        uk: 'ORDER BY сортує весь список, тож напишіть його один раз, у самому кінці.',
      },
    ],
    check: { orderMatters: true },
  },
  {
    id: 'bonus-canadian-subscribers',
    lesson: 'l7-lesson-intersect-except',
    title: { en: 'Canadian readers', uk: 'Канадські читачі' },
    from: 'leo',
    message: {
      en: 'Which of our Canadian customers also get the newsletter? Just their emails, please.',
      uk: 'Хто з наших канадських клієнтів ще й отримує розсилку? Лише адреси, будь ласка.',
    },
    reply: {
      en: 'Seven of them. They’ll be the first to hear our Canadian news.',
      uk: 'Семеро. Вони першими дізнаються наші канадські новини.',
    },
    solution:
      "SELECT email FROM customers\nWHERE country = 'Canada'\nINTERSECT\nSELECT email FROM newsletter_subscribers;",
    hints: [
      {
        en: 'You’re looking for emails that are in both lists: Canadian customers and newsletter subscribers.',
        uk: 'Ви шукаєте адреси, які є в обох списках: серед канадських клієнтів і серед підписників.',
      },
      {
        en: "Put INTERSECT between two queries. The first one has its own `WHERE country = 'Canada'`.",
        uk: "Поставте INTERSECT між двома запитами. У першого є власний `WHERE country = 'Canada'`.",
      },
    ],
  },
  {
    id: 'bonus-predict-except',
    lesson: 'l7-lesson-intersect-except',
    kind: 'predict',
    title: { en: 'All of these, but not those', uk: 'Усі ці, крім тих' },
    from: 'maya',
    message: {
      en: 'We have four categories: Accessories, Care, Plants and Pots. Only two products cost more than $50: the Bonsai Starter Kit, in Accessories, and the Bird of Paradise, in Plants. Without running it: what will this query return?',
      uk: 'У нас чотири категорії: Accessories, Care, Plants і Pots. Лише два товари коштують понад $50: Bonsai Starter Kit з Accessories і Bird of Paradise з Plants. Не запускаючи запит: що він поверне?',
    },
    reply: {
      en: 'Care and Pots, the two categories with nothing over $50. A nice idea for a gift guide!',
      uk: 'Care і Pots — дві категорії, де немає нічого дорожчого за $50. Гарна ідея для подарункового гіда!',
    },
    query:
      'SELECT category FROM products\nEXCEPT\nSELECT category FROM products\nWHERE price > 50;',
    question: { en: 'Which categories will it return?', uk: 'Які категорії він поверне?' },
    options: [
      {
        label: { en: 'Accessories and Plants', uk: 'Accessories і Plants' },
        why: {
          en: 'That’s what the second query finds. EXCEPT takes those away from the first result.',
          uk: 'Їх знаходить другий запит. EXCEPT прибирає їх із першого результату.',
        },
      },
      {
        label: { en: 'Care and Pots', uk: 'Care і Pots' },
        why: {
          en: 'Yes: all four categories, minus the two that have a product over $50. Each one is listed once.',
          uk: 'Так: усі чотири категорії мінус дві, у яких є товар, дорожчий за $50. Кожна показана один раз.',
        },
      },
      {
        label: { en: 'All four categories', uk: 'Усі чотири категорії' },
        why: {
          en: 'That’s the first query on its own. EXCEPT removes every category the second one finds.',
          uk: 'Це результат лише першого запиту. EXCEPT прибирає кожну категорію, яку знаходить другий.',
        },
      },
    ],
    answer: 1,
    verify: (result) => result.rows.map(([category]) => category).join(' and '),
  },
  {
    id: 'bonus-fix-union-columns',
    lesson: 'l7-lesson-union',
    kind: 'fix',
    title: { en: 'Who is who', uk: 'Хто є хто' },
    from: 'leo',
    message: {
      en: 'I’m putting our two email lists together, and I want a column `kind` that says Customer or Subscriber in every row. But SQLite says the two parts have a different number of columns. Can you fix it?',
      uk: 'Об’єдную два наші списки адрес і хочу мати колонку `kind`, у якій для кожного рядка буде Customer або Subscriber. Але SQLite каже, що у двох частинах різна кількість колонок. Можете виправити?',
    },
    reply: {
      en: '140 rows, and every one has its label. People on both lists appear twice, once as each. Perfect!',
      uk: '140 рядків, і в кожного своя мітка. Люди з обох списків є двічі, по разу в кожній ролі. Чудово!',
    },
    broken:
      "SELECT email, 'Customer' AS kind FROM customers\nUNION ALL\nSELECT email FROM newsletter_subscribers;",
    solution:
      "SELECT email, 'Customer' AS kind FROM customers\nUNION ALL\nSELECT email, 'Subscriber' FROM newsletter_subscribers;",
    hints: [
      {
        en: 'The first query returns two columns. How many does the second one return?',
        uk: 'Перший запит повертає дві колонки. А скільки повертає другий?',
      },
      {
        en: "Give the second query a label of its own: the text `'Subscriber'` after a comma.",
        uk: "Дайте другому запиту власну мітку: текст `'Subscriber'` після коми.",
      },
    ],
    check: { checkColumnNames: true },
  },
]

const everything: Task[] = [
  {
    id: 'bonus-canada-margin',
    lesson: 'l6-lesson-three-tables',
    kind: 'challenge',
    title: { en: 'What earns us most in Canada', uk: 'Що приносить найбільше в Канаді' },
    from: 'leo',
    message: {
      en: 'Which 3 products earned us the most margin from Canadian customers? That’s the price paid minus the product’s cost, times the quantity, added up. Columns `name` and `margin`, rounded to 2 decimal places, biggest first. Cancelled orders don’t count.',
      uk: 'Які 3 товари принесли нам найбільше маржі від канадських клієнтів? Це сплачена ціна мінус собівартість товару, помножена на кількість, і все разом. Колонки `name` і `margin`, з округленням до 2 знаків після коми, від найбільшої. Скасовані замовлення не рахуються.',
    },
    tip: {
      en: 'You’ll need four tables. Go step by step: customers → orders → order_items → products.',
      uk: 'Знадобляться чотири таблиці. Ідіть крок за кроком: customers → orders → order_items → products.',
    },
    reply: {
      en: 'The Monstera wins with $186.80. It travels better than I thought!',
      uk: 'Перемагає Monstera: $186.80. Вона переносить дорогу краще, ніж я думав!',
    },
    solution:
      "SELECT p.name, ROUND(SUM(oi.quantity * (oi.unit_price - p.cost)), 2) AS margin\nFROM customers c\nJOIN orders o ON o.customer_id = c.customer_id\nJOIN order_items oi ON oi.order_id = o.order_id\nJOIN products p ON p.product_id = oi.product_id\nWHERE c.country = 'Canada' AND o.status <> 'Cancelled'\nGROUP BY p.name\nORDER BY margin DESC\nLIMIT 3;",
    check: { orderMatters: true, checkColumnNames: true },
  },
  {
    id: 'bonus-return-share',
    lesson: 'l5-lesson-conditional-counts',
    kind: 'challenge',
    title: { en: 'What comes back most', uk: 'Що повертають найчастіше' },
    from: 'priya',
    message: {
      en: 'Which category comes back the most? For each category, show what percentage of the units sold online were in orders that were returned. Columns `category` and `returned_pct`, rounded to 1 decimal place, highest first. Cancelled orders don’t count.',
      uk: 'Товари якої категорії повертають найчастіше? Для кожної категорії покажіть, який відсоток проданих онлайн одиниць був у повернених замовленнях. Колонки `category` і `returned_pct`, з округленням до 1 знака після коми, від найбільшого. Скасовані замовлення не рахуються.',
    },
    tip: {
      en: 'After THEN you can put a column instead of 1: `SUM(CASE WHEN … THEN oi.quantity ELSE 0 END)` adds up units. And 100.0 goes first.',
      uk: 'Після THEN замість 1 можна поставити колонку: `SUM(CASE WHEN … THEN oi.quantity ELSE 0 END)` додає одиниці товару. А 100.0 ставимо на початку.',
    },
    reply: {
      en: 'Accessories, at 9.4%. I’ll check how we pack them.',
      uk: 'Accessories, 9.4%. Перевірю, як ми їх пакуємо.',
    },
    solution:
      "SELECT p.category,\n  ROUND(100.0 * SUM(CASE WHEN o.status = 'Returned' THEN oi.quantity ELSE 0 END)\n        / SUM(oi.quantity), 1) AS returned_pct\nFROM order_items oi\nJOIN orders o ON o.order_id = oi.order_id\nJOIN products p ON p.product_id = oi.product_id\nWHERE o.status <> 'Cancelled'\nGROUP BY p.category\nORDER BY returned_pct DESC;",
    check: { orderMatters: true, checkColumnNames: true },
  },
  {
    id: 'bonus-plants-by-month',
    lesson: 'l7-lesson-combining',
    kind: 'challenge',
    title: { en: 'Plants through the season', uk: 'Рослини протягом сезону' },
    from: 'maya',
    message: {
      en: 'How did plants sell through the season, online and at the stall? For each channel and month, show the revenue from products in Plants. Columns `channel` (Online or Market), `month` (like `2026-01`) and `revenue`, rounded to 2 decimal places, sorted by month and then by channel. Cancelled orders don’t count.',
      uk: 'Як продавалися рослини протягом сезону, онлайн і на ятці? Для кожного каналу й місяця покажіть виторг від товарів із Plants. Колонки `channel` (Online або Market), `month` (наприклад `2026-01`) і `revenue`, з округленням до 2 знаків після коми, відсортовані за місяцем, а потім за каналом. Скасовані замовлення не рахуються.',
    },
    tip: {
      en: 'Write and test the two parts separately, then put UNION ALL between them. ORDER BY comes once, at the very end.',
      uk: 'Напишіть і перевірте дві частини окремо, а потім поставте між ними UNION ALL. ORDER BY пишемо один раз, у самому кінці.',
    },
    reply: {
      en: 'The stall had its best month in April, with $335, and online peaked in June, with $2,027.80. That’s how I’ll plan next year.',
      uk: 'Найкращий місяць ятки — квітень, $335, а онлайн-продажі сягнули піка в червні: $2,027.80. Так і плануватиму наступний рік.',
    },
    solution:
      "SELECT 'Online' AS channel, SUBSTR(o.order_date, 1, 7) AS month,\n       ROUND(SUM(oi.quantity * oi.unit_price), 2) AS revenue\nFROM order_items oi\nJOIN orders o ON o.order_id = oi.order_id\nJOIN products p ON p.product_id = oi.product_id\nWHERE o.status <> 'Cancelled' AND p.category = 'Plants'\nGROUP BY SUBSTR(o.order_date, 1, 7)\nUNION ALL\nSELECT 'Market', SUBSTR(m.sale_date, 1, 7),\n       ROUND(SUM(m.quantity * m.unit_price), 2)\nFROM market_sales m\nJOIN products p ON p.product_id = m.product_id\nWHERE p.category = 'Plants'\nGROUP BY SUBSTR(m.sale_date, 1, 7)\nORDER BY month, channel;",
    check: { orderMatters: true, checkColumnNames: true },
  },
  {
    id: 'bonus-quiet-customers',
    lesson: 'l4-lesson-where-having',
    kind: 'challenge',
    title: { en: 'We miss you', uk: 'Ми за вами скучили' },
    from: 'leo',
    message: {
      en: 'Some customers have gone quiet. Find everyone whose last order was before 1 May 2026, and show their first name, last name, email and the date of that order, as `last_order`. Oldest date first, and by last name when the dates are the same. Cancelled orders don’t count.',
      uk: 'Деякі клієнти затихли. Знайдіть усіх, чиє останнє замовлення було до 1 травня 2026 року, і покажіть їхні ім’я, прізвище, email та дату цього замовлення як `last_order`. Спершу найдавніші, а за однакових дат — за прізвищем. Скасовані замовлення не рахуються.',
    },
    tip: {
      en: 'MAX works on dates too: the largest date is the latest one. Group by `customer_id` as well, to keep the two Emma Wilsons apart.',
      uk: 'MAX працює і з датами: найбільша дата — найпізніша. Групуйте ще й за `customer_id`, щоб не змішати двох Емм Вілсон.',
    },
    reply: {
      en: 'Ten people, and Sofia hasn’t ordered since February. I’ll send each of them a little “we miss you”.',
      uk: 'Десятеро, а Sofia не замовляла з лютого. Надішлю кожному маленьке «ми за вами скучили».',
    },
    solution:
      "SELECT c.first_name, c.last_name, c.email, MAX(o.order_date) AS last_order\nFROM customers c\nJOIN orders o ON o.customer_id = c.customer_id\nWHERE o.status <> 'Cancelled'\nGROUP BY c.customer_id, c.first_name, c.last_name, c.email\nHAVING MAX(o.order_date) < '2026-05-01'\nORDER BY last_order, c.last_name;",
    check: { orderMatters: true, checkColumnNames: true },
  },
  {
    id: 'bonus-loyalty-club',
    lesson: 'l5-lesson-case',
    kind: 'challenge',
    title: { en: 'The loyalty club', uk: 'Клуб постійних клієнтів' },
    from: 'maya',
    message: {
      en: 'The last one, and it’s my favourite. I’m starting a loyalty club for everyone with 5 or more orders. Show their first name, last name, `revenue` rounded to 2 decimal places, and `tier`: Gold from $500, Silver from $250, and Bronze below that. Highest revenue first, and cancelled orders don’t count.',
      uk: 'Останнє, і моє улюблене. Я відкриваю клуб для всіх, у кого 5 або більше замовлень. Покажіть їхні ім’я, прізвище, `revenue` з округленням до 2 знаків після коми і `tier`: Gold від $500, Silver від $250, а нижче — Bronze. Спершу найбільший виторг, а скасовані замовлення не рахуються.',
    },
    tip: {
      en: "CASE can check a total: `CASE WHEN SUM(…) >= 500 THEN 'Gold' …`. And after joining order lines, count the orders with `COUNT(DISTINCT o.order_id)`.",
      uk: "CASE може перевіряти й суму: `CASE WHEN SUM(…) >= 500 THEN 'Gold' …`. А після з’єднання з рядками замовлень рахуйте замовлення через `COUNT(DISTINCT o.order_id)`.",
    },
    reply: {
      en: 'Two Gold members, nine Silver and three Bronze. You’ve just opened our loyalty club with a single query. I couldn’t be prouder!',
      uk: 'Двоє Gold, дев’ятеро Silver і троє Bronze. Ви щойно відкрили наш клуб одним-єдиним запитом. Я неймовірно вами пишаюся!',
    },
    solution:
      "SELECT c.first_name, c.last_name,\n       ROUND(SUM(oi.quantity * oi.unit_price), 2) AS revenue,\n       CASE WHEN SUM(oi.quantity * oi.unit_price) >= 500 THEN 'Gold'\n            WHEN SUM(oi.quantity * oi.unit_price) >= 250 THEN 'Silver'\n            ELSE 'Bronze'\n       END AS tier\nFROM customers c\nJOIN orders o ON o.customer_id = c.customer_id\nJOIN order_items oi ON oi.order_id = o.order_id\nWHERE o.status <> 'Cancelled'\nGROUP BY c.customer_id, c.first_name, c.last_name\nHAVING COUNT(DISTINCT o.order_id) >= 5\nORDER BY revenue DESC;",
    check: { orderMatters: true, checkColumnNames: true },
  },
]

export const BONUS_PARTS: BonusPart[] = [
  {
    title: { en: 'Picking and sorting rows', uk: 'Вибираємо й сортуємо рядки' },
    note: { en: 'Levels 1 and 2', uk: 'Рівні 1 і 2' },
    tasks: picking,
  },
  {
    title: { en: 'Counting and grouping', uk: 'Рахуємо й групуємо' },
    note: { en: 'Level 3', uk: 'Рівень 3' },
    tasks: counting,
  },
  {
    title: { en: 'Filtering groups, and CASE', uk: 'Фільтруємо групи і CASE' },
    note: { en: 'Levels 4 and 5', uk: 'Рівні 4 і 5' },
    tasks: groupsAndCase,
  },
  {
    title: { en: 'Joining tables', uk: 'З’єднуємо таблиці' },
    note: { en: 'Level 6', uk: 'Рівень 6' },
    tasks: joining,
  },
  {
    title: { en: 'Combining results', uk: 'Поєднуємо результати' },
    note: { en: 'Level 7', uk: 'Рівень 7' },
    tasks: combining,
  },
  {
    title: { en: 'Everything together', uk: 'Усе разом' },
    note: { en: 'Challenges, as in Level 8', uk: 'Виклики, як на рівні 8' },
    tasks: everything,
  },
]
