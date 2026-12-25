import type { Task } from '../types'

/**
 * Level 3 · Counting the orders. Priya (operations) and Maya ask; the orders table arrives.
 * Lessons sit before tasks 1, 4, 8, 12 and 18. Tasks 2, 11, 16 and 19 bring back WHERE,
 * calculated columns, ORDER BY with LIMIT, and dates from earlier levels.
 */
export const level3: Task[] = [
  {
    id: 'l3-all-orders',
    title: { en: 'How many orders?', uk: 'Скільки замовлень?' },
    from: 'maya',
    message: {
      en: 'The orders are in the database at last! First question, and I just want one number: how many orders have we had?',
      uk: 'Замовлення нарешті в базі даних! Перше питання, і мені потрібне лише одне число: скільки замовлень у нас було?',
    },
    reply: {
      en: '240 orders in six months. For a shop that started as a market stall, I’ll take that!',
      uk: '240 замовлень за пів року. Як для магазину, що починався з ятки на ринку, — чудово!',
    },
    solution: 'SELECT COUNT(*)\nFROM orders;',
    hints: [
      {
        en: '`COUNT(*)` counts the rows of a table.',
        uk: '`COUNT(*)` рахує рядки таблиці.',
      },
      {
        en: 'The orders live in the `orders` table: `SELECT COUNT(*) FROM …`',
        uk: 'Замовлення зберігаються в таблиці `orders`: `SELECT COUNT(*) FROM …`',
      },
    ],
  },
  {
    id: 'l3-cancelled',
    title: { en: 'Cancelled orders', uk: 'Скасовані замовлення' },
    from: 'priya',
    message: {
      en: 'How many orders were cancelled? Just the number, please.',
      uk: 'Скільки замовлень скасували? Лише число, будь ласка.',
    },
    reply: {
      en: 'Twelve. Not many, but I’d like to know why. A story for another day.',
      uk: 'Дванадцять. Небагато, але хотілося б знати чому. Але це вже інша історія.',
    },
    solution: "SELECT COUNT(*)\nFROM orders\nWHERE status = 'Cancelled';",
    hints: [
      {
        en: 'Keep only the cancelled orders with WHERE, then count them.',
        uk: 'Залиште лише скасовані замовлення через WHERE, а потім порахуйте їх.',
      },
      {
        en: "The status is written exactly as `'Cancelled'`, with a capital C.",
        uk: "Статус записаний саме як `'Cancelled'`, з великої C.",
      },
    ],
  },
  {
    id: 'l3-free-shipping',
    title: { en: 'Free shipping', uk: 'Безкоштовна доставка' },
    from: 'maya',
    message: {
      en: 'Shipping is free when an order reaches $50, so its `shipping_cost` is 0. How many orders shipped for free? Call the column `free_shipping`.',
      uk: 'Доставка безкоштовна, коли замовлення сягає $50, тоді його `shipping_cost` дорівнює 0. Скільки замовлень доставили безкоштовно? Назвіть колонку `free_shipping`.',
    },
    reply: {
      en: '105 of 240. Almost half our customers spend enough for free shipping. Nice!',
      uk: '105 із 240. Майже половина покупців витрачає достатньо для безкоштовної доставки. Чудово!',
    },
    solution: 'SELECT COUNT(*) AS free_shipping\nFROM orders\nWHERE shipping_cost = 0;',
    hints: [
      {
        en: 'Filter the free orders with `WHERE shipping_cost = 0`, then count.',
        uk: 'Відфільтруйте безкоштовні замовлення через `WHERE shipping_cost = 0`, а потім порахуйте.',
      },
      {
        en: 'Name the count with AS: `COUNT(*) AS free_shipping`.',
        uk: 'Назвіть кількість через AS: `COUNT(*) AS free_shipping`.',
      },
    ],
    check: { checkColumnNames: true },
  },
  {
    id: 'l3-rated',
    title: { en: 'Rated orders', uk: 'Оцінені замовлення' },
    from: 'priya',
    message: {
      en: 'After each delivery we ask customers to rate it from 1 to 5. How many orders actually got a rating?',
      uk: 'Після кожної доставки ми просимо клієнтів оцінити її від 1 до 5. Скільки замовлень насправді отримали оцінку?',
    },
    reply: {
      en: '152. So more than a third of customers never rate us. Hmm.',
      uk: '152. Отже, понад третина клієнтів нас не оцінює. Хм.',
    },
    solution: 'SELECT COUNT(rating)\nFROM orders;',
    hints: [
      {
        en: 'Orders without a rating have NULL in the `rating` column.',
        uk: 'У замовлень без оцінки в колонці `rating` стоїть NULL.',
      },
      {
        en: 'Put the column inside COUNT, and the NULLs are skipped: `COUNT(rating)`.',
        uk: 'Поставте колонку всередину COUNT, і NULL буде пропущено: `COUNT(rating)`.',
      },
    ],
  },
  {
    id: 'l3-predict-count',
    kind: 'predict',
    title: { en: 'Counting promo codes', uk: 'Рахуємо промокоди' },
    from: 'priya',
    message: {
      en: 'Here’s a puzzle. We have 240 orders, and 175 of them have no promo code. Without running it: what number will this query give?',
      uk: 'Ось задачка. У нас 240 замовлень, і 175 із них без промокоду. Не виконуючи запит, скажіть: яке число він дасть?',
    },
    reply: {
      en: '65 orders with a code. And now I know COUNT has a mind of its own!',
      uk: '65 замовлень із кодом. Тепер я знаю, що в COUNT свій характер!',
    },
    query: 'SELECT COUNT(promo_code)\nFROM orders;',
    question: { en: 'What does it return?', uk: 'Що він поверне?' },
    options: [
      {
        label: '240',
        why: {
          en: 'That would be COUNT(*). With a column inside, the rows where it is NULL are skipped.',
          uk: 'Так було б із COUNT(*). Якщо всередині колонка, рядки, де вона NULL, пропускаються.',
        },
      },
      {
        label: '175',
        why: {
          en: 'That’s the number of orders without a code. COUNT(promo_code) counts the ones that have one.',
          uk: 'Це кількість замовлень без коду. COUNT(promo_code) рахує ті, у яких він є.',
        },
      },
      {
        label: '65',
        why: {
          en: 'Yes: 240 orders minus the 175 with no code. COUNT(column) skips NULL.',
          uk: 'Так: 240 замовлень мінус 175 без коду. COUNT(колонка) пропускає NULL.',
        },
      },
    ],
    answer: 2,
    verify: (result) => String(result.rows[0]?.[0]),
  },
  {
    id: 'l3-customers-who-ordered',
    title: { en: 'Customers who ordered', uk: 'Клієнти, які замовляли' },
    from: 'maya',
    message: {
      en: 'Many people order more than once. How many different customers have placed at least one order?',
      uk: 'Багато хто замовляє не раз. Скільки різних клієнтів зробили хоча б одне замовлення?',
    },
    reply: {
      en: '68 of our 80 registered customers. So a few signed up and never bought. Interesting…',
      uk: '68 із 80 зареєстрованих клієнтів. Отже, кілька людей зареєструвалися, але так нічого й не купили. Цікаво…',
    },
    solution: 'SELECT COUNT(DISTINCT customer_id)\nFROM orders;',
    hints: [
      {
        en: 'Each order has a `customer_id`. Count each customer only once.',
        uk: 'У кожного замовлення є `customer_id`. Порахуйте кожного клієнта лише один раз.',
      },
      {
        en: 'Put DISTINCT inside COUNT: `COUNT(DISTINCT customer_id)`.',
        uk: 'Поставте DISTINCT усередину COUNT: `COUNT(DISTINCT customer_id)`.',
      },
    ],
    check: { requires: ['DISTINCT'] },
  },
  {
    id: 'l3-fix-promo-codes',
    kind: 'fix',
    title: { en: 'How many promo codes?', uk: 'Скільки промокодів?' },
    from: 'maya',
    message: {
      en: 'I wanted to know how many different promo codes customers have used, but this says 65. We don’t have 65 codes! Can you fix it?',
      uk: 'Я хотіла дізнатися, скільки різних промокодів використали клієнти, але тут 65. У нас немає 65 кодів! Виправте, будь ласка.',
    },
    reply: {
      en: 'Two: WELCOME10 and SPRING20. That sounds more like it.',
      uk: 'Два: WELCOME10 і SPRING20. Оце вже схоже на правду.',
    },
    broken: 'SELECT COUNT(promo_code)\nFROM orders;',
    solution: 'SELECT COUNT(DISTINCT promo_code)\nFROM orders;',
    hints: [
      {
        en: '65 is the number of orders that used a code. The same code was used many times.',
        uk: '65 — це кількість замовлень із кодом. Той самий код використовували багато разів.',
      },
      {
        en: 'Count each different code once, with DISTINCT inside COUNT.',
        uk: 'Порахуйте кожен різний код один раз, поставивши DISTINCT усередину COUNT.',
      },
    ],
  },
  {
    id: 'l3-shipping-total',
    title: { en: 'Shipping, in total', uk: 'Доставка загалом' },
    from: 'priya',
    message: {
      en: 'How much have customers paid us for shipping, all together?',
      uk: 'Скільки клієнти заплатили нам за доставку загалом?',
    },
    reply: {
      en: '$938.25. That almost covers our courier bill. Almost.',
      uk: '$938.25. Це майже покриває рахунок кур’єрської служби. Майже.',
    },
    solution: 'SELECT SUM(shipping_cost)\nFROM orders;',
    hints: [
      {
        en: 'Adding up a column is a job for SUM.',
        uk: 'Додати всі значення колонки — це робота для SUM.',
      },
      {
        en: 'The column is `shipping_cost`: `SUM(shipping_cost)`.',
        uk: 'Колонка називається `shipping_cost`: `SUM(shipping_cost)`.',
      },
    ],
  },
  {
    id: 'l3-average-rating',
    title: { en: 'Our average rating', uk: 'Наша середня оцінка' },
    from: 'priya',
    message: {
      en: 'What’s our average delivery rating? Round it to 1 decimal place, the way review sites show it.',
      uk: 'Яка наша середня оцінка доставки? Округліть до 1 знака після коми, як показують сайти відгуків.',
    },
    reply: {
      en: '4.1 out of 5. Good, but I want us above 4.5 by next season.',
      uk: '4.1 із 5. Добре, але до наступного сезону я хочу вийти за 4.5.',
    },
    solution: 'SELECT ROUND(AVG(rating), 1)\nFROM orders;',
    hints: [
      {
        en: 'AVG gives the average, and it skips the orders without a rating.',
        uk: 'AVG дає середнє і пропускає замовлення без оцінки.',
      },
      {
        en: 'Wrap it in ROUND with 1 decimal place: `ROUND(AVG(rating), 1)`.',
        uk: 'Загорніть його в ROUND з 1 знаком після коми: `ROUND(AVG(rating), 1)`.',
      },
    ],
    check: { requires: ['ROUND'] },
  },
  {
    id: 'l3-price-range',
    title: { en: 'Our price range', uk: 'Наш ціновий діапазон' },
    from: 'maya',
    message: {
      en: 'An investor asked about our prices. In one row: the cheapest price, the most expensive price and the average price, rounded to 2 decimal places.',
      uk: 'Інвестор запитав про наші ціни. В одному рядку: найнижча ціна, найвища ціна і середня ціна, округлена до 2 знаків після коми.',
    },
    reply: {
      en: 'From $6 to $89, about $24 on average. I can say that with confidence now.',
      uk: 'Від $6 до $89, у середньому близько $24. Тепер я можу сказати це впевнено.',
    },
    solution: 'SELECT MIN(price), MAX(price), ROUND(AVG(price), 2)\nFROM products;',
    hints: [
      {
        en: 'Three aggregates in one SELECT, separated by commas: MIN, MAX and AVG.',
        uk: 'Три агрегатні функції в одному SELECT через кому: MIN, MAX і AVG.',
      },
      {
        en: 'Round only the average: `ROUND(AVG(price), 2)`. Prices are in the `products` table.',
        uk: 'Округліть лише середнє: `ROUND(AVG(price), 2)`. Ціни — у таблиці `products`.',
      },
    ],
    check: { requires: ['MIN', 'MAX', 'ROUND'] },
  },
  {
    id: 'l3-stock-worth',
    title: { en: 'What the warehouse is worth', uk: 'Скільки вартий склад' },
    from: 'maya',
    message: {
      en: 'For the insurance form: what is all our stock worth at today’s prices? That’s price times stock for each product, added up.',
      uk: 'Для страхової форми: скільки вартують усі наші запаси за сьогоднішніми цінами? Це ціна, помножена на запас, для кожного товару, і все це разом.',
    },
    reply: {
      en: '$16,674 sitting on our shelves. I’ll make sure the cover is enough.',
      uk: '$16,674 на наших полицях. Перевірю, щоб страховки вистачило.',
    },
    solution: 'SELECT SUM(price * stock)\nFROM products;',
    hints: [
      {
        en: 'In Level 1 you calculated `price * stock` for each product. Now add those up.',
        uk: 'На рівні 1 ви рахували `price * stock` для кожного товару. Тепер додайте їх.',
      },
      {
        en: 'SUM can add up a calculation: `SUM(price * stock)`.',
        uk: 'SUM може додавати обчислення: `SUM(price * stock)`.',
      },
    ],
  },
  {
    id: 'l3-fix-per-status',
    kind: 'fix',
    title: { en: 'Orders by status', uk: 'Замовлення за статусом' },
    from: 'priya',
    message: {
      en: 'I wanted the number of orders for each status, but I get one row saying all 240 are delivered. That can’t be right! Can you fix it?',
      uk: 'Я хотіла кількість замовлень для кожного статусу, але отримую один рядок, де всі 240 доставлені. Так не може бути! Виправте, будь ласка.',
    },
    reply: {
      en: 'Four statuses, and only 208 delivered. That’s the real picture.',
      uk: 'Чотири статуси, і доставлених лише 208. Ось справжня картина.',
    },
    broken: 'SELECT status, COUNT(*) AS orders\nFROM orders;',
    solution: 'SELECT status, COUNT(*) AS orders\nFROM orders\nGROUP BY status;',
    hints: [
      {
        en: 'Without GROUP BY, COUNT squeezes the whole table into one row.',
        uk: 'Без GROUP BY COUNT стискає всю таблицю в один рядок.',
      },
      {
        en: 'Add `GROUP BY status` at the end, so you get one row per status.',
        uk: 'Додайте в кінці `GROUP BY status`, щоб отримати по рядку на статус.',
      },
    ],
  },
  {
    id: 'l3-customers-per-city',
    title: { en: 'Customers per city', uk: 'Клієнти за містами' },
    from: 'priya',
    message: {
      en: 'I’m comparing courier prices by city. Show each city and how many customers we have there.',
      uk: 'Я порівнюю ціни кур’єрів за містами. Покажіть кожне місто і скільки в ньому наших клієнтів.',
    },
    reply: {
      en: 'Seattle leads with 13. But New York appears twice, and there’s a group with no city. We’ll need to tidy that data up.',
      uk: 'Лідирує Сіетл — 13. Але New York трапляється двічі, а ще є група без міста. Ці дані доведеться впорядкувати.',
    },
    solution: 'SELECT city, COUNT(*)\nFROM customers\nGROUP BY city;',
    hints: [
      {
        en: 'One row per city means `GROUP BY city`.',
        uk: 'Рядок на кожне місто — це `GROUP BY city`.',
      },
      {
        en: 'Select the city and `COUNT(*)`, from the `customers` table.',
        uk: 'Виберіть місто й `COUNT(*)` з таблиці `customers`.',
      },
    ],
  },
  {
    id: 'l3-category-summary',
    title: { en: 'A summary for each category', uk: 'Підсумок за категоріями' },
    from: 'maya',
    message: {
      en: 'For each product category: how many products are in it, and their average price rounded to 2 decimal places?',
      uk: 'Для кожної категорії товарів: скільки в ній товарів і яка їхня середня ціна, округлена до 2 знаків після коми?',
    },
    reply: {
      en: 'Plants are half the catalogue, and Accessories have the highest average, thanks to that Bonsai kit.',
      uk: 'Рослини — це половина каталогу, а найвища середня ціна в аксесуарів, завдяки тому бонсай-набору.',
    },
    solution: 'SELECT category, COUNT(*), ROUND(AVG(price), 2)\nFROM products\nGROUP BY category;',
    hints: [
      {
        en: 'Group the products by `category`, then use two aggregates in SELECT.',
        uk: 'Згрупуйте товари за `category`, а потім використайте дві агрегатні функції в SELECT.',
      },
      {
        en: '`COUNT(*)` for the number of products and `ROUND(AVG(price), 2)` for the average.',
        uk: '`COUNT(*)` — для кількості товарів, `ROUND(AVG(price), 2)` — для середньої ціни.',
      },
    ],
    check: { requires: ['GROUP BY', 'ROUND'] },
  },
  {
    id: 'l3-predict-names',
    kind: 'predict',
    title: { en: 'Two Emma Wilsons', uk: 'Дві Емми Вілсон' },
    from: 'maya',
    message: {
      en: 'Fun fact: two different customers are both called Emma Wilson, one in Portland and one in Seattle. Without running it: what will this query show for Emma Wilson?',
      uk: 'Цікавий факт: двох різних клієнток звуть Emma Wilson, одна з Портленда, друга із Сіетла. Не виконуючи запит, скажіть: що він покаже для Emma Wilson?',
    },
    reply: {
      en: 'One row, with 2. So grouping by name would mix the two Emmas up. Good thing every customer has an ID.',
      uk: 'Один рядок із числом 2. Отже, групування за іменем змішало б двох Емм. Добре, що в кожного клієнта є ID.',
    },
    query:
      'SELECT first_name, last_name, COUNT(*) AS customers\nFROM customers\nGROUP BY first_name, last_name;',
    question: {
      en: 'What does the result show for Emma Wilson?',
      uk: 'Що результат покаже для Emma Wilson?',
    },
    options: [
      {
        label: { en: 'One row, with 2', uk: 'Один рядок із числом 2' },
        why: {
          en: 'Yes. GROUP BY puts rows with the same values together. Both Emmas have the same first and last name, so they share one group of 2.',
          uk: 'Так. GROUP BY об’єднує рядки з однаковими значеннями. В обох Емм однакові ім’я й прізвище, тож вони потрапляють в одну групу з 2.',
        },
      },
      {
        label: { en: 'Two rows, with 1 each', uk: 'Два рядки, у кожному 1' },
        why: {
          en: 'They are different people, but GROUP BY only sees the values you group by. Both are Emma Wilson, so they land in one group.',
          uk: 'Це різні люди, але GROUP BY бачить лише значення, за якими групуємо. Обидві — Emma Wilson, тож опиняються в одній групі.',
        },
      },
      {
        label: { en: 'One row, with 1', uk: 'Один рядок із числом 1' },
        why: {
          en: 'The two rows do merge into one, but COUNT(*) counts both of them.',
          uk: 'Два рядки справді зливаються в один, але COUNT(*) рахує обидва.',
        },
      },
    ],
    answer: 0,
    verify: (result) => {
      const emmas = result.rows.filter((row) => row[0] === 'Emma' && row[1] === 'Wilson')
      if (emmas.length === 2) return 'Two rows, with 1 each'
      return Number(emmas[0]?.[2]) === 2 ? 'One row, with 2' : 'One row, with 1'
    },
  },
  {
    id: 'l3-top-customers',
    title: { en: 'Our most loyal customers', uk: 'Наші найвідданіші клієнти' },
    from: 'maya',
    message: {
      en: 'I want to send a thank-you gift to our 3 most loyal customers. Show the `customer_id` of the 3 customers with the most orders and how many orders each placed, most first.',
      uk: 'Хочу надіслати подарунок на знак подяки трьом найвідданішим клієнтам. Покажіть `customer_id` трьох клієнтів із найбільшою кількістю замовлень і скільки замовлень зробив кожен, від найбільшої кількості.',
    },
    tip: {
      en: 'Remember keeping only the top 3 rows with ORDER BY and LIMIT, from Level 1?',
      uk: 'Пам’ятаєте з рівня 1, як залишити лише 3 перші рядки за допомогою ORDER BY і LIMIT?',
    },
    reply: {
      en: 'Customers 21, 9 and 22: 11, 10 and 9 orders. I’ll look them up and send the gifts.',
      uk: 'Клієнти 21, 9 і 22: 11, 10 і 9 замовлень. Знайду їх і надішлю подарунки.',
    },
    solution:
      'SELECT customer_id, COUNT(*) AS orders\nFROM orders\nGROUP BY customer_id\nORDER BY orders DESC\nLIMIT 3;',
    hints: [
      {
        en: 'Group the orders by `customer_id` and count them, as with the statuses.',
        uk: 'Згрупуйте замовлення за `customer_id` і порахуйте їх, як зі статусами.',
      },
      {
        en: 'Then sort by the count, largest first, and keep 3 rows: `ORDER BY COUNT(*) DESC LIMIT 3`.',
        uk: 'Потім відсортуйте за кількістю, від найбільшої, і залиште 3 рядки: `ORDER BY COUNT(*) DESC LIMIT 3`.',
      },
    ],
    check: { orderMatters: true },
  },
  {
    id: 'l3-promo-groups',
    title: { en: 'Orders by promo code', uk: 'Замовлення за промокодом' },
    from: 'priya',
    message: {
      en: 'How many orders used each promo code? I’d like the orders without a code in the list too.',
      uk: 'Скільки замовлень використали кожен промокод? Хочу бачити в списку й замовлення без коду.',
    },
    reply: {
      en: 'SPRING20 was used 46 times, much more than WELCOME10. And the empty group shows the orders without a code.',
      uk: 'SPRING20 використали 46 разів, набагато частіше, ніж WELCOME10. А порожня група — це замовлення без коду.',
    },
    solution: 'SELECT promo_code, COUNT(*)\nFROM orders\nGROUP BY promo_code;',
    hints: [
      {
        en: 'Group by `promo_code`. The orders without a code form a group of their own, NULL.',
        uk: 'Групуйте за `promo_code`. Замовлення без коду утворюють окрему групу — NULL.',
      },
      {
        en: 'Use `COUNT(*)` here: `COUNT(promo_code)` would give 0 for the NULL group.',
        uk: 'Використайте тут `COUNT(*)`: `COUNT(promo_code)` дав би 0 для групи NULL.',
      },
    ],
  },
  {
    id: 'l3-orders-per-month',
    title: { en: 'Orders per month', uk: 'Замовлення щомісяця' },
    from: 'maya',
    message: {
      en: 'I keep saying spring is our busy season. Prove me right: how many orders did we get each month? Show the month as `2026-01` and so on.',
      uk: 'Я постійно кажу, що весна — наш гарячий сезон. Доведіть, що я маю рацію: скільки замовлень ми отримали щомісяця? Покажіть місяць у вигляді `2026-01` і так далі.',
    },
    reply: {
      en: 'From 13 in January to 65 in May. Spring it is, I was right!',
      uk: 'Від 13 у січні до 65 у травні. Таки весна, я мала рацію!',
    },
    solution: 'SELECT SUBSTR(order_date, 1, 7) AS month, COUNT(*)\nFROM orders\nGROUP BY month;',
    hints: [
      {
        en: '`SUBSTR(order_date, 1, 7)` turns a date into its month, like `2026-01`.',
        uk: '`SUBSTR(order_date, 1, 7)` перетворює дату на її місяць, наприклад `2026-01`.',
      },
      {
        en: 'Name it with AS, count the orders, and group by that name.',
        uk: 'Назвіть його через AS, порахуйте замовлення й згрупуйте за цією назвою.',
      },
    ],
  },
  {
    id: 'l3-signups-2026',
    title: { en: 'Sign-ups in 2026', uk: 'Реєстрації у 2026 році' },
    from: 'maya',
    message: {
      en: 'And new customers? For customers who signed up in 2026, show each month and how many signed up in it.',
      uk: 'А нові клієнти? Для клієнтів, які зареєструвалися у 2026 році, покажіть кожен місяць і скільки людей у ньому зареєструвалося.',
    },
    reply: {
      en: 'January and May had 14 sign-ups each, March only 4. More orders in spring, but not always more new people.',
      uk: 'У січні й травні по 14 реєстрацій, у березні лише 4. Навесні більше замовлень, але не завжди більше нових людей.',
    },
    solution:
      "SELECT SUBSTR(signup_date, 1, 7) AS month, COUNT(*)\nFROM customers\nWHERE signup_date >= '2026-01-01'\nGROUP BY month;",
    hints: [
      {
        en: 'Same idea as orders per month, with `signup_date` from the `customers` table.',
        uk: 'Та сама ідея, що й із замовленнями щомісяця, але з `signup_date` з таблиці `customers`.',
      },
      {
        en: "Keep only 2026 with `WHERE signup_date >= '2026-01-01'`. WHERE goes before GROUP BY.",
        uk: "Залиште лише 2026 рік через `WHERE signup_date >= '2026-01-01'`. WHERE стоїть перед GROUP BY.",
      },
    ],
  },
  {
    id: 'l3-challenge-status-report',
    kind: 'challenge',
    title: { en: 'The status report', uk: 'Звіт за статусами' },
    from: 'priya',
    message: {
      en: 'Last one for this week: for each status, show the number of orders and the average rating rounded to 1 decimal place. Call the columns `orders` and `avg_rating`.',
      uk: 'Останнє на цей тиждень: для кожного статусу покажіть кількість замовлень і середню оцінку, округлену до 1 знака після коми. Назвіть колонки `orders` і `avg_rating`.',
    },
    reply: {
      en: 'Returned orders average 3.3, well below the rest. And there are no ratings at all for cancelled or shipped orders. That makes sense: nothing was delivered.',
      uk: 'Повернені замовлення мають у середньому 3.3, значно нижче за решту. А для скасованих і відправлених оцінок немає взагалі. Логічно: нічого ж не доставили.',
    },
    solution:
      'SELECT status, COUNT(*) AS orders, ROUND(AVG(rating), 1) AS avg_rating\nFROM orders\nGROUP BY status;',
    check: { checkColumnNames: true },
  },
]
