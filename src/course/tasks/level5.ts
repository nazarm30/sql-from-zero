import type { Task } from '../types'

const priceBand =
  "CASE WHEN price < 15 THEN 'Budget'\n       WHEN price <= 30 THEN 'Mid'\n       ELSE 'Premium'\n  END AS price_band"

/**
 * Level 5 · Sorting into groups. Leo (with Priya twice) wants rows sorted into labelled
 * groups; no new tables. Lessons sit before tasks 1, 6, 9 and 12. Tasks 3, 9 and 14 bring
 * back WHERE, SUBSTR months and the cancelled-orders rule.
 */
export const level5: Task[] = [
  {
    id: 'l5-price-bands',
    title: { en: 'Budget, Mid or Premium', uk: 'Budget, Mid чи Premium' },
    from: 'leo',
    message: {
      en: 'For the new website filters, every product needs a price band: Budget under $15, Mid from $15 to $30, Premium above $30. Show the name, price and the band, in a column called `price_band`.',
      uk: 'Для нових фільтрів на сайті кожному товару потрібен ціновий діапазон: Budget — дешевше за $15, Mid — від $15 до $30, Premium — понад $30. Покажіть назву, ціну й діапазон у колонці `price_band`.',
    },
    reply: {
      en: 'Perfect. The filter goes live this week!',
      uk: 'Ідеально. Фільтр запрацює вже цього тижня!',
    },
    solution: `SELECT name, price,\n  ${priceBand}\nFROM products;`,
    hints: [
      {
        en: "Start with the narrowest band: `WHEN price < 15 THEN 'Budget'`.",
        uk: "Почніть із найвужчого діапазону: `WHEN price < 15 THEN 'Budget'`.",
      },
      {
        en: "Then `WHEN price <= 30 THEN 'Mid'`, and ELSE for Premium. Close with `END AS price_band`.",
        uk: "Потім `WHEN price <= 30 THEN 'Mid'` і ELSE для Premium. Закрийте через `END AS price_band`.",
      },
    ],
    check: { checkColumnNames: true, requires: ['CASE'] },
  },
  {
    id: 'l5-pet-friendly',
    title: { en: 'Safe for pets?', uk: 'Безпечно для тварин?' },
    from: 'leo',
    message: {
      en: 'Product pages shouldn’t show 1, 0 or NULL. For each product, show its name and a column `pet_friendly` that says Yes when `pet_safe` is 1, No when it’s 0, and Not a plant otherwise.',
      uk: 'На сторінках товарів не має бути 1, 0 чи NULL. Для кожного товару покажіть назву й колонку `pet_friendly`, де буде Yes, коли `pet_safe` дорівнює 1, No — коли 0, і Not a plant в інших випадках.',
    },
    reply: {
      en: 'Much friendlier. Cat owners will thank us.',
      uk: 'Набагато зрозуміліше. Власники котів нам подякують.',
    },
    solution:
      "SELECT name,\n  CASE WHEN pet_safe = 1 THEN 'Yes'\n       WHEN pet_safe = 0 THEN 'No'\n       ELSE 'Not a plant'\n  END AS pet_friendly\nFROM products;",
    hints: [
      {
        en: 'Two WHENs, one for 1 and one for 0, then ELSE for everything else.',
        uk: 'Два WHEN — один для 1, другий для 0, — а потім ELSE для всього іншого.',
      },
      {
        en: "ELSE catches the NULLs: `ELSE 'Not a plant'`. Then `END AS pet_friendly`.",
        uk: "ELSE ловить NULL: `ELSE 'Not a plant'`. Потім `END AS pet_friendly`.",
      },
    ],
    check: { checkColumnNames: true, requires: ['CASE'] },
  },
  {
    id: 'l5-free-or-paid',
    title: { en: 'Free or paid shipping', uk: 'Безкоштовна чи платна доставка' },
    from: 'priya',
    message: {
      en: 'For June orders only, show the `order_id` and a column `shipping` that says Free when the shipping cost was 0 and Paid otherwise.',
      uk: 'Лише для червневих замовлень покажіть `order_id` і колонку `shipping`, де буде Free, коли доставка коштувала 0, і Paid в інших випадках.',
    },
    reply: {
      en: 'Thanks! I’ll check these against the courier’s June invoice.',
      uk: 'Дякую! Звірю це з червневим рахунком кур’єра.',
    },
    solution:
      "SELECT order_id,\n  CASE WHEN shipping_cost = 0 THEN 'Free'\n       ELSE 'Paid'\n  END AS shipping\nFROM orders\nWHERE order_date >= '2026-06-01';",
    hints: [
      {
        en: "Keep only June with WHERE: `order_date >= '2026-06-01'`.",
        uk: "Залиште лише червень через WHERE: `order_date >= '2026-06-01'`.",
      },
      {
        en: "One WHEN is enough: `WHEN shipping_cost = 0 THEN 'Free' ELSE 'Paid'`.",
        uk: "Достатньо одного WHEN: `WHEN shipping_cost = 0 THEN 'Free' ELSE 'Paid'`.",
      },
    ],
    check: { checkColumnNames: true, requires: ['CASE'] },
  },
  {
    id: 'l5-fix-gift-sizes',
    kind: 'fix',
    title: { en: 'Gift sizes', uk: 'Розміри подарунків' },
    from: 'leo',
    message: {
      en: 'For the gift guide I wanted Small gift under $10, Gift under $25 and Big gift for the rest. But nothing comes out as Small gift, not even the $6 Echeveria! Can you fix it?',
      uk: 'Для гіда подарунками я хотів Small gift — дешевше за $10, Gift — дешевше за $25 і Big gift для решти. Але Small gift не з’являється взагалі, навіть для Echeveria за $6! Виправте, будь ласка.',
    },
    reply: {
      en: 'Four small gifts now. Of course: SQL stops at the first WHEN that’s true.',
      uk: 'Тепер чотири маленькі подарунки. Звісно: SQL зупиняється на першому WHEN, що справджується.',
    },
    broken:
      "SELECT name, price,\n  CASE WHEN price < 25 THEN 'Gift'\n       WHEN price < 10 THEN 'Small gift'\n       ELSE 'Big gift'\n  END AS gift_size\nFROM products;",
    solution:
      "SELECT name, price,\n  CASE WHEN price < 10 THEN 'Small gift'\n       WHEN price < 25 THEN 'Gift'\n       ELSE 'Big gift'\n  END AS gift_size\nFROM products;",
    hints: [
      {
        en: 'A $6 product is also under $25, so the first WHEN catches it.',
        uk: 'Товар за $6 теж дешевший за $25, тож його ловить перший WHEN.',
      },
      {
        en: 'Swap the two WHENs, so the narrower one, under $10, is checked first.',
        uk: 'Поміняйте два WHEN місцями, щоб вужча умова, дешевше за $10, перевірялася першою.',
      },
    ],
  },
  {
    id: 'l5-predict-no-else',
    kind: 'predict',
    title: { en: 'A rating of 3', uk: 'Оцінка 3' },
    from: 'leo',
    message: {
      en: 'Order 1003 got a rating of 3. I wrote this to label moods, but forgot something. Without running it: what will `mood` say for order 1003?',
      uk: 'Замовлення 1003 отримало оцінку 3. Я написав цей запит, щоб позначати настрій, але дещо забув. Не виконуючи його, скажіть: що буде в `mood` для замовлення 1003?',
    },
    reply: {
      en: 'NULL! A 3 is neither happy nor unhappy, and I forgot the ELSE.',
      uk: 'NULL! 3 — ні добре, ні погано, а ELSE я забув.',
    },
    query:
      "SELECT order_id, rating,\n  CASE WHEN rating >= 4 THEN 'Happy'\n       WHEN rating <= 2 THEN 'Unhappy'\n  END AS mood\nFROM orders\nWHERE order_id = 1003;",
    question: { en: 'What does `mood` say?', uk: 'Що буде в `mood`?' },
    options: [
      {
        label: 'Happy',
        why: {
          en: 'Happy needs a rating of 4 or more, and 3 is less.',
          uk: 'Для Happy потрібна оцінка 4 або більше, а 3 менше.',
        },
      },
      {
        label: 'Unhappy',
        why: {
          en: 'Unhappy needs 2 or less, and 3 is more.',
          uk: 'Для Unhappy потрібно 2 або менше, а 3 більше.',
        },
      },
      {
        label: 'NULL',
        why: {
          en: 'Yes. Neither WHEN is true for 3, and with no ELSE, CASE returns NULL.',
          uk: 'Так. Для 3 жоден WHEN не справджується, а без ELSE CASE повертає NULL.',
        },
      },
    ],
    answer: 2,
    verify: (result) => {
      const mood = result.rows[0]?.[2]
      return mood === null || mood === undefined ? 'NULL' : String(mood)
    },
  },
  {
    id: 'l5-band-counts',
    title: { en: 'Products per band', uk: 'Товари в кожному діапазоні' },
    from: 'leo',
    message: {
      en: 'How many products are in each price band? Same bands as before: Budget under $15, Mid from $15 to $30, Premium above $30. Show `price_band` and the count.',
      uk: 'Скільки товарів у кожному ціновому діапазоні? Діапазони ті самі: Budget — дешевше за $15, Mid — від $15 до $30, Premium — понад $30. Покажіть `price_band` і кількість.',
    },
    reply: {
      en: 'Mostly Mid, with just five Premium products. That’s our sweet spot.',
      uk: 'Здебільшого Mid і лише п’ять Premium. Ось наша золота середина.',
    },
    solution: `SELECT\n  ${priceBand},\n  COUNT(*)\nFROM products\nGROUP BY price_band;`,
    hints: [
      {
        en: 'Reuse the CASE from the first task, and name it `price_band`.',
        uk: 'Візьміть CASE з першого завдання й назвіть його `price_band`.',
      },
      {
        en: 'Add `COUNT(*)` and finish with `GROUP BY price_band`.',
        uk: 'Додайте `COUNT(*)` і завершіть через `GROUP BY price_band`.',
      },
    ],
    check: { requires: ['CASE', 'GROUP BY'] },
  },
  {
    id: 'l5-regions',
    title: { en: 'The West Coast and the rest', uk: 'Західне узбережжя та решта' },
    from: 'leo',
    message: {
      en: 'For ad budgets I need three regions. West Coast is Seattle, Portland, San Francisco, Los Angeles and Vancouver; everyone else counts by their country. Show `region` and the number of customers in each.',
      uk: 'Для рекламних бюджетів мені потрібні три регіони. West Coast — це Сіетл, Портленд, Сан-Франциско, Лос-Анджелес і Ванкувер; решту рахуємо за країною. Покажіть `region` і кількість клієнтів у кожному.',
    },
    reply: {
      en: '33 on the West Coast, more than the rest of the USA put together. That’s where the money goes.',
      uk: '33 на Західному узбережжі — більше, ніж у всій решті США разом. Ось куди підуть гроші.',
    },
    solution:
      "SELECT\n  CASE WHEN city IN ('Seattle', 'Portland', 'San Francisco', 'Los Angeles', 'Vancouver')\n       THEN 'West Coast'\n       ELSE country\n  END AS region,\n  COUNT(*)\nFROM customers\nGROUP BY region;",
    hints: [
      {
        en: "IN works inside CASE too: `WHEN city IN ('Seattle', …) THEN 'West Coast'`.",
        uk: "IN працює і всередині CASE: `WHEN city IN ('Seattle', …) THEN 'West Coast'`.",
      },
      {
        en: 'ELSE can return a column: `ELSE country`. Then group by `region`.',
        uk: 'ELSE може повертати колонку: `ELSE country`. Потім групуйте за `region`.',
      },
    ],
    check: { requires: ['CASE'] },
  },
  {
    id: 'l5-rating-moods',
    title: { en: 'How customers feel', uk: 'Що відчувають клієнти' },
    from: 'priya',
    message: {
      en: 'Let’s sort the ratings into moods: Happy for 4 or 5, Okay for 3, Unhappy for 1 or 2, and Not rated when there’s no rating. Show `mood` and the number of orders in each.',
      uk: 'Розкладімо оцінки за настроями: Happy — 4 або 5, Okay — 3, Unhappy — 1 або 2, і Not rated, коли оцінки немає. Покажіть `mood` і кількість замовлень у кожному.',
    },
    reply: {
      en: '116 happy, only 11 unhappy. But 88 not rated: I want to hear from those people.',
      uk: '116 задоволених, лише 11 незадоволених. Але 88 без оцінки — хочу почути цих людей.',
    },
    solution:
      "SELECT\n  CASE WHEN rating >= 4 THEN 'Happy'\n       WHEN rating = 3 THEN 'Okay'\n       WHEN rating <= 2 THEN 'Unhappy'\n       ELSE 'Not rated'\n  END AS mood,\n  COUNT(*)\nFROM orders\nGROUP BY mood;",
    hints: [
      {
        en: 'Three WHENs for the ratings, and ELSE for the orders without one.',
        uk: 'Три WHEN для оцінок і ELSE для замовлень без оцінки.',
      },
      {
        en: 'Name it `mood`, count with `COUNT(*)`, and group by `mood`.',
        uk: 'Назвіть його `mood`, порахуйте через `COUNT(*)` і згрупуйте за `mood`.',
      },
    ],
    check: { requires: ['CASE'] },
  },
  {
    id: 'l5-spring20-months',
    title: { en: 'SPRING20, month by month', uk: 'SPRING20 щомісяця' },
    from: 'leo',
    message: {
      en: 'How did the SPRING20 code do? For each month, show the month, the number of orders and how many of them used SPRING20.',
      uk: 'Як спрацював код SPRING20? Для кожного місяця покажіть місяць, кількість замовлень і скільки з них використали SPRING20.',
    },
    reply: {
      en: 'Only April and May, as planned: 46 orders in two months. People love a discount.',
      uk: 'Лише квітень і травень, як і планувалося: 46 замовлень за два місяці. Люди обожнюють знижки.',
    },
    solution:
      "SELECT SUBSTR(order_date, 1, 7) AS month,\n  COUNT(*),\n  SUM(CASE WHEN promo_code = 'SPRING20' THEN 1 ELSE 0 END)\nFROM orders\nGROUP BY month;",
    hints: [
      {
        en: 'Group by the month, `SUBSTR(order_date, 1, 7)`, and count all orders with `COUNT(*)`.',
        uk: 'Групуйте за місяцем, `SUBSTR(order_date, 1, 7)`, і порахуйте всі замовлення через `COUNT(*)`.',
      },
      {
        en: "Count the SPRING20 ones beside it: `SUM(CASE WHEN promo_code = 'SPRING20' THEN 1 ELSE 0 END)`.",
        uk: "Поруч порахуйте замовлення з SPRING20: `SUM(CASE WHEN promo_code = 'SPRING20' THEN 1 ELSE 0 END)`.",
      },
    ],
    check: { requires: ['CASE'] },
  },
  {
    id: 'l5-instagram-by-country',
    title: { en: 'Instagram in each country', uk: 'Instagram у кожній країні' },
    from: 'leo',
    message: {
      en: 'Is Instagram stronger in Canada or the USA? For each country, show the number of customers and how many found us on Instagram.',
      uk: 'Де Instagram сильніший — у Канаді чи США? Для кожної країни покажіть кількість клієнтів і скільки з них знайшли нас в Instagram.',
    },
    reply: {
      en: '7 of 23 in Canada, 15 of 57 in the USA. Canada is ahead, proportionally!',
      uk: '7 із 23 у Канаді, 15 із 57 у США. Пропорційно Канада попереду!',
    },
    solution:
      "SELECT country,\n  COUNT(*),\n  SUM(CASE WHEN source = 'Instagram' THEN 1 ELSE 0 END)\nFROM customers\nGROUP BY country;",
    hints: [
      {
        en: 'Group the customers by `country` and count them.',
        uk: 'Згрупуйте клієнтів за `country` і порахуйте їх.',
      },
      {
        en: 'Add a SUM(CASE …) that gives 1 when `source` is Instagram.',
        uk: 'Додайте SUM(CASE …), який дає 1, коли `source` — Instagram.',
      },
    ],
    check: { requires: ['CASE'] },
  },
  {
    id: 'l5-predict-count-zero',
    kind: 'predict',
    title: { en: 'COUNT or SUM?', uk: 'COUNT чи SUM?' },
    from: 'leo',
    message: {
      en: 'We have 240 orders, and 14 were returned. I tried to count the returns with COUNT instead of SUM. Without running it: what will this give?',
      uk: 'У нас 240 замовлень, і 14 повернули. Я спробував порахувати повернення через COUNT замість SUM. Не виконуючи запит, скажіть: що він дасть?',
    },
    reply: {
      en: '240?! Ah, of course: COUNT counts the zeros too. SUM it is.',
      uk: '240?! А, звісно: COUNT рахує й нулі. Отже, SUM.',
    },
    query: "SELECT COUNT(CASE WHEN status = 'Returned' THEN 1 ELSE 0 END)\nFROM orders;",
    question: { en: 'What does it return?', uk: 'Що він поверне?' },
    options: [
      {
        label: '14',
        why: {
          en: 'That’s what SUM would give. COUNT counts every value that isn’t NULL, and 0 is a value.',
          uk: 'Це дав би SUM. COUNT рахує кожне значення, що не є NULL, а 0 — це значення.',
        },
      },
      {
        label: '240',
        why: {
          en: 'Yes. Every row gets 1 or 0, and COUNT counts them all because neither is NULL.',
          uk: 'Так. Кожен рядок отримує 1 або 0, і COUNT рахує їх усі, бо жоден не NULL.',
        },
      },
      {
        label: '0',
        why: {
          en: 'COUNT doesn’t look at what the values are, only whether they’re there.',
          uk: 'COUNT не дивиться, які значення, лише чи вони є.',
        },
      },
    ],
    answer: 1,
    verify: (result) => String(result.rows[0]?.[0]),
  },
  {
    id: 'l5-free-shipping-share',
    title: { en: 'Share of free shipping', uk: 'Частка безкоштовної доставки' },
    from: 'priya',
    message: {
      en: 'What percentage of all orders shipped for free? One number, rounded to 1 decimal place.',
      uk: 'Який відсоток усіх замовлень доставили безкоштовно? Одне число, округлене до 1 знака після коми.',
    },
    reply: {
      en: '43.8%. Close to half. I’ll show that to the courier when we renegotiate.',
      uk: '43.8%. Майже половина. Покажу це кур’єру, коли переглядатимемо умови.',
    },
    solution:
      'SELECT ROUND(100.0 * SUM(CASE WHEN shipping_cost = 0 THEN 1 ELSE 0 END) / COUNT(*), 1)\nFROM orders;',
    hints: [
      {
        en: 'Count the free ones with `SUM(CASE WHEN shipping_cost = 0 THEN 1 ELSE 0 END)`.',
        uk: 'Порахуйте безкоштовні через `SUM(CASE WHEN shipping_cost = 0 THEN 1 ELSE 0 END)`.',
      },
      {
        en: 'Then `100.0 * … / COUNT(*)`, wrapped in ROUND with 1 decimal place.',
        uk: 'Потім `100.0 * … / COUNT(*)`, загорнуте в ROUND з 1 знаком після коми.',
      },
    ],
    check: { requires: ['CASE', 'ROUND'] },
  },
  {
    id: 'l5-fix-five-stars',
    kind: 'fix',
    title: { en: 'Five-star share', uk: 'Частка п’ятизіркових оцінок' },
    from: 'leo',
    message: {
      en: 'I wanted the percentage of rated orders that got 5 stars, rounded to 1 decimal place. But this says 0.0, and I know we have plenty of fives! Can you fix it?',
      uk: 'Я хотів дізнатися, який відсоток оцінених замовлень отримав 5 зірок, з округленням до 1 знака після коми. Але тут 0.0, а я знаю, що п’ятірок у нас багато! Виправте, будь ласка.',
    },
    reply: {
      en: '45.4%. Nearly half of all ratings are fives. I’m putting that on the homepage!',
      uk: '45.4%. Майже половина всіх оцінок — п’ятірки. Розміщу це на головній сторінці!',
    },
    broken:
      'SELECT ROUND(SUM(CASE WHEN rating = 5 THEN 1 ELSE 0 END) / COUNT(rating) * 100, 1)\nFROM orders;',
    solution:
      'SELECT ROUND(100.0 * SUM(CASE WHEN rating = 5 THEN 1 ELSE 0 END) / COUNT(rating), 1)\nFROM orders;',
    hints: [
      {
        en: 'The SUM and the COUNT are whole numbers, so dividing them gives 0 before the 100 ever arrives.',
        uk: 'SUM і COUNT — цілі числа, тож ділення дає 0 ще до множення на 100.',
      },
      {
        en: 'Start with `100.0 *`, so the division uses decimals.',
        uk: 'Почніть зі `100.0 *`, щоб ділення працювало з дробовими числами.',
      },
    ],
  },
  {
    id: 'l5-challenge-promo-returns',
    kind: 'challenge',
    title: { en: 'Do discounts bring returns?', uk: 'Чи приносять знижки повернення?' },
    from: 'leo',
    message: {
      en: 'My big question: do promo codes bring more returns? Not counting cancelled orders, show each promo code, with No promo for orders without one, the number of orders, and the percentage that were returned, rounded to 1 decimal place. Call the columns `promo`, `orders` and `return_rate`.',
      uk: 'Моє головне питання: чи приносять промокоди більше повернень? Не враховуючи скасованих замовлень, покажіть кожен промокод (No promo для замовлень без коду), кількість замовлень і відсоток повернених, округлений до 1 знака після коми. Назвіть колонки `promo`, `orders` і `return_rate`.',
    },
    reply: {
      en: '27.3% for SPRING20, against 1.2% with no promo. The spring sale brought orders, but a lot came back. Maya needs to see this.',
      uk: '27.3% для SPRING20 проти 1.2% без промокоду. Весняний розпродаж приніс замовлення, але багато з них повернули. Мая має це побачити.',
    },
    solution:
      "SELECT\n  CASE WHEN promo_code IS NULL THEN 'No promo' ELSE promo_code END AS promo,\n  COUNT(*) AS orders,\n  ROUND(100.0 * SUM(CASE WHEN status = 'Returned' THEN 1 ELSE 0 END) / COUNT(*), 1) AS return_rate\nFROM orders\nWHERE status <> 'Cancelled'\nGROUP BY promo;",
    check: { checkColumnNames: true },
  },
]
