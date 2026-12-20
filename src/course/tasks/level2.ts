import type { Task } from '../types'

/**
 * Level 2 · Who buys from us? Leo (marketing) and Priya (operations) ask; the customers
 * table arrives. Lessons sit before tasks 1, 4, 7, 13, 16 and 18. Tasks 3, 5, 6 and 19
 * bring back sorting, calculated columns, LIMIT and DISTINCT from Level 1.
 */
export const level2: Task[] = [
  {
    id: 'l2-canada',
    title: { en: 'Our Canadian customers', uk: 'Наші клієнти з Канади' },
    from: 'leo',
    message: {
      en: 'Hi, I’m Leo, I run marketing. We’re planning an ad campaign in Canada. Can you list our Canadian customers: first name, last name and city?',
      uk: 'Привіт, я Лео, відповідаю за маркетинг. Ми плануємо рекламну кампанію в Канаді. Покажіть, будь ласка, наших клієнтів із Канади: ім’я, прізвище й місто.',
    },
    reply: {
      en: '23 people already. Canada is worth a proper campaign!',
      uk: 'Уже 23 людини. Канада варта справжньої кампанії!',
    },
    solution: "SELECT first_name, last_name, city\nFROM customers\nWHERE country = 'Canada';",
    hints: [
      {
        en: 'The columns are `first_name`, `last_name` and `city`, from the `customers` table.',
        uk: 'Колонки — `first_name`, `last_name` і `city`, з таблиці `customers`.',
      },
      {
        en: "After FROM, add `WHERE country = 'Canada'`. Text goes in single quotes, with a capital C.",
        uk: "Після FROM додайте `WHERE country = 'Canada'`. Текст пишемо в одинарних лапках, з великої C.",
      },
    ],
  },
  {
    id: 'l2-sold-out',
    title: { en: 'Sold out', uk: 'Розпродано' },
    from: 'priya',
    message: {
      en: 'Hi, Priya here, from operations. Before I call our suppliers: which products have nothing left in stock? Their names and categories, please.',
      uk: 'Привіт, це Прія з операційного відділу. Перш ніж дзвонити постачальникам: яких товарів зовсім не лишилося на складі? Назви й категорії, будь ласка.',
    },
    reply: {
      en: 'Three products, three different suppliers. I’ll start calling.',
      uk: 'Три товари, три різні постачальники. Починаю дзвонити.',
    },
    solution: 'SELECT name, category\nFROM products\nWHERE stock = 0;',
    hints: [
      {
        en: 'The `stock` column counts units in the warehouse. Nothing left means it equals 0.',
        uk: 'Колонка `stock` рахує одиниці на складі. «Нічого не лишилося» означає, що вона дорівнює 0.',
      },
      {
        en: 'Numbers don’t need quotes: `WHERE stock = 0`.',
        uk: 'Числам лапки не потрібні: `WHERE stock = 0`.',
      },
    ],
  },
  {
    id: 'l2-seattle',
    title: { en: 'Seattle customers', uk: 'Клієнти із Сіетла' },
    from: 'priya',
    message: {
      en: 'We might start local deliveries in Seattle. Show the first name, last name and email of our Seattle customers, sorted by last name, and by first name when last names match.',
      uk: 'Можливо, ми почнемо локальну доставку в Сіетлі. Покажіть ім’я, прізвище й email наших клієнтів із Сіетла, відсортовані за прізвищем, а за однакового прізвища — за ім’ям.',
    },
    reply: {
      en: '13 customers in one city. That’s enough for a delivery van!',
      uk: '13 клієнтів в одному місті. Цього вистачить для фургона доставки!',
    },
    solution:
      "SELECT first_name, last_name, email\nFROM customers\nWHERE city = 'Seattle'\nORDER BY last_name, first_name;",
    hints: [
      {
        en: "Filter with `WHERE city = 'Seattle'`, then sort. ORDER BY comes after WHERE.",
        uk: "Відфільтруйте через `WHERE city = 'Seattle'`, а потім відсортуйте. ORDER BY іде після WHERE.",
      },
      {
        en: 'Sort by two columns, separated by a comma: `ORDER BY last_name, first_name`.',
        uk: 'Сортуйте за двома колонками через кому: `ORDER BY last_name, first_name`.',
      },
    ],
    check: { orderMatters: true },
  },
  {
    id: 'l2-running-low',
    title: { en: 'Running low', uk: 'Закінчується' },
    from: 'priya',
    message: {
      en: 'Which products are running low, with fewer than 10 units in stock? Names and stock, please.',
      uk: 'Яких товарів залишилося мало, менше ніж 10 одиниць на складі? Назви й залишок, будь ласка.',
    },
    reply: {
      en: 'So the Bonsai kit and the Bird of Paradise go on my list as well.',
      uk: 'Отже, Bonsai Starter Kit і Bird of Paradise теж ідуть у мій список.',
    },
    solution: 'SELECT name, stock\nFROM products\nWHERE stock < 10;',
    hints: [
      {
        en: 'Fewer than 10 means “less than”: `<`.',
        uk: '«Менше ніж 10» — це знак `<`.',
      },
      {
        en: '`WHERE stock < 10` keeps 9, 8 and so on down to 0, but not 10 itself.',
        uk: '`WHERE stock < 10` залишає 9, 8 і так далі до 0, але не саме 10.',
      },
    ],
  },
  {
    id: 'l2-premium',
    title: { en: 'The premium collection', uk: 'Преміум-колекція' },
    from: 'leo',
    message: {
      en: 'For a “premium collection” email I need every product that costs $30 or more: its name, price and margin (price minus cost, called `margin`), most expensive first.',
      uk: 'Для розсилки «Преміум-колекція» мені потрібні всі товари, що коштують $30 або більше: назва, ціна й маржа (ціна мінус собівартість, назва `margin`), від найдорожчого.',
    },
    reply: {
      en: 'Five products for the email, and the Bonsai kit tops both columns.',
      uk: 'П’ять товарів для розсилки, і бонсай-набір лідирує в обох колонках.',
    },
    solution:
      'SELECT name, price, price - cost AS margin\nFROM products\nWHERE price >= 30\nORDER BY price DESC;',
    hints: [
      {
        en: '$30 or more includes $30 itself, so use `>=`.',
        uk: '$30 або більше включає й самі $30, тож використайте `>=`.',
      },
      {
        en: 'The margin is a calculated column, as in Level 1: `price - cost AS margin`. Then sort with `ORDER BY price DESC`.',
        uk: 'Маржа — обчислювана колонка, як на рівні 1: `price - cost AS margin`. Потім відсортуйте через `ORDER BY price DESC`.',
      },
    ],
    check: { orderMatters: true, checkColumnNames: true },
  },
  {
    id: 'l2-first-of-2026',
    title: { en: 'First customers of 2026', uk: 'Перші клієнти 2026 року' },
    from: 'leo',
    message: {
      en: 'I want to thank the first 5 customers who signed up in 2026. Show their first name, last name and signup date, earliest first.',
      uk: 'Хочу подякувати першим 5 клієнтам, які зареєструвалися у 2026 році. Покажіть їхні ім’я, прізвище й дату реєстрації, від найранішої.',
    },
    reply: {
      en: 'Sofia, Nina, David, Grace and Evelyn. Thank-you cards are on their way!',
      uk: 'Sofia, Nina, David, Grace і Evelyn. Листівки з подякою вже в дорозі!',
    },
    solution:
      "SELECT first_name, last_name, signup_date\nFROM customers\nWHERE signup_date >= '2026-01-01'\nORDER BY signup_date\nLIMIT 5;",
    hints: [
      {
        en: "Dates in YYYY-MM-DD form compare as you’d expect: `signup_date >= '2026-01-01'`.",
        uk: "Дати у форматі РРРР-ММ-ДД порівнюються так, як ви очікуєте: `signup_date >= '2026-01-01'`.",
      },
      {
        en: 'Then sort by `signup_date` and keep 5 rows with LIMIT.',
        uk: 'Потім відсортуйте за `signup_date` і залиште 5 рядків через LIMIT.',
      },
    ],
    check: { orderMatters: true },
  },
  {
    id: 'l2-cat-friendly',
    title: { en: 'Safe for cats, happy in the shade', uk: 'Безпечні для котів, люблять тінь' },
    from: 'priya',
    message: {
      en: 'A customer just wrote to us: she has a cat and a rather dark flat. Which plants are pet-safe (`pet_safe` is 1) and happy in low light? Just the names, please.',
      uk: 'Нам щойно написала покупчиня: у неї кіт і досить темна квартира. Які рослини безпечні для тварин (`pet_safe` дорівнює 1) і добре почуваються при слабкому світлі? Лише назви, будь ласка.',
    },
    reply: {
      en: 'Three options for her. I’ll send them right away.',
      uk: 'Три варіанти для неї. Зараз же надішлю.',
    },
    solution: "SELECT name\nFROM products\nWHERE pet_safe = 1 AND light = 'Low';",
    hints: [
      {
        en: 'Both conditions must be true, so join them with AND.',
        uk: 'Мають справджуватися обидві умови, тож поєднайте їх через AND.',
      },
      {
        en: "One condition is `pet_safe = 1`; the other is about the `light` column. Text goes in quotes: `'Low'`.",
        uk: "Одна умова — `pet_safe = 1`, друга стосується колонки `light`. Текст пишемо в лапках: `'Low'`.",
      },
    ],
  },
  {
    id: 'l2-canada-instagram',
    title: { en: 'Canada, via Instagram', uk: 'Канада через Instagram' },
    from: 'leo',
    message: {
      en: 'Which of our Canadian customers found us on Instagram? First name, last name and city.',
      uk: 'Хто з клієнтів із Канади знайшов нас в Instagram? Ім’я, прізвище й місто.',
    },
    reply: {
      en: 'Seven of them. So Instagram does reach Canada!',
      uk: 'Семеро. Отже, Instagram таки доходить до Канади!',
    },
    solution:
      "SELECT first_name, last_name, city\nFROM customers\nWHERE country = 'Canada' AND source = 'Instagram';",
    hints: [
      {
        en: 'How a customer found us is in the `source` column.',
        uk: 'Те, як клієнт про нас дізнався, записано в колонці `source`.',
      },
      {
        en: "Both must hold: `country = 'Canada' AND source = …`",
        uk: "Мають справджуватися обидві умови: `country = 'Canada' AND source = …`",
      },
    ],
  },
  {
    id: 'l2-near-the-stall',
    title: { en: 'Near the market stall', uk: 'Поруч із яткою' },
    from: 'priya',
    message: {
      en: 'Our market stall is in Portland, and Seattle isn’t far away. Show every customer from either city: first name, last name and city.',
      uk: 'Наша ятка на ринку — у Портленді, а Сіетл недалеко. Покажіть усіх клієнтів із будь-якого з цих двох міст: ім’я, прізвище й місто.',
    },
    reply: {
      en: 'Twenty customers a short drive away. Good to know for pickups.',
      uk: 'Двадцять клієнтів на відстані короткої поїздки. Варто знати для самовивозу.',
    },
    solution:
      "SELECT first_name, last_name, city\nFROM customers\nWHERE city = 'Portland' OR city = 'Seattle';",
    hints: [
      {
        en: 'A customer lives in only one city, so AND would find nobody. You need OR.',
        uk: 'Клієнт живе лише в одному місті, тож AND нікого не знайде. Потрібен OR.',
      },
      {
        en: "Write the full condition on both sides of OR: `city = 'Portland' OR city = …`",
        uk: "Пишіть повну умову з обох боків OR: `city = 'Portland' OR city = …`",
      },
    ],
  },
  {
    id: 'l2-not-plants',
    title: { en: 'Everything but plants', uk: 'Усе, крім рослин' },
    from: 'priya',
    message: {
      en: 'I’m listing everything that isn’t a living plant for our insurance. Show the name and category of every product that isn’t in Plants.',
      uk: 'Я складаю для страховки список усього, що не є живими рослинами. Покажіть назву й категорію кожного товару не з категорії Plants.',
    },
    reply: {
      en: 'Pots, soil, tools… 15 products. That’s half the catalogue!',
      uk: 'Горщики, ґрунт, інструменти… 15 товарів. Це половина каталогу!',
    },
    solution: "SELECT name, category\nFROM products\nWHERE NOT category = 'Plants';",
    hints: [
      {
        en: "Plants have `'Plants'` in the `category` column. You want every other category.",
        uk: "У рослин у колонці `category` стоїть `'Plants'`. Вам потрібні всі інші категорії.",
      },
      {
        en: 'Put NOT in front of a condition to turn it around, or use `<>`, which means “not equal”.',
        uk: 'Поставте NOT перед умовою, щоб перевернути її, або використайте `<>`, що означає «не дорівнює».',
      },
    ],
  },
  {
    id: 'l2-predict-brackets',
    kind: 'predict',
    title: { en: 'Brackets or not?', uk: 'З дужками чи без?' },
    from: 'leo',
    message: {
      en: 'I wrote this query myself! I wanted Canadian customers who came from Instagram or Google. Without running it: who does it actually return?',
      uk: 'Я сам написав цей запит! Хотів отримати клієнтів із Канади, які прийшли з Instagram або Google. Не виконуючи його, скажіть: кого він насправді поверне?',
    },
    reply: {
      en: 'Ouch, I’d have emailed half the USA. Brackets it is!',
      uk: 'Ой, я б написав половині США. Отже, дужки!',
    },
    query:
      "SELECT first_name, country, source\nFROM customers\nWHERE country = 'Canada' AND source = 'Instagram' OR source = 'Google';",
    question: { en: 'Who does it return?', uk: 'Кого він поверне?' },
    options: [
      {
        label: {
          en: 'Canadian customers from Instagram or Google',
          uk: 'Клієнтів із Канади, які прийшли з Instagram або Google',
        },
        why: {
          en: 'That’s what Leo wanted, but AND is worked out first. The query reads as (Canada and Instagram) or Google, so Google customers from any country get in.',
          uk: 'Саме цього хотів Лео, але AND виконується першим. Запит читається як (Канада і Instagram) або Google, тож потрапляють клієнти з Google із будь-якої країни.',
        },
      },
      {
        label: {
          en: 'Canadians from Instagram, plus Google customers from any country',
          uk: 'Канадців з Instagram, а також клієнтів із Google з будь-якої країни',
        },
        why: {
          en: 'Yes. AND is worked out before OR, so this reads as (Canada and Instagram) or Google. Every Google customer gets in, the Americans too.',
          uk: 'Так. AND виконується раніше за OR, тож це читається як (Канада і Instagram) або Google. Потрапляє кожен клієнт із Google, американці теж.',
        },
      },
      {
        label: {
          en: 'Nobody: no one comes from Instagram and Google at once',
          uk: 'Нікого: ніхто не приходить з Instagram і Google одночасно',
        },
        why: {
          en: "That would be true for `source = 'Instagram' AND source = 'Google'`. Here OR joins them, so rows do come back.",
          uk: "Так було б для `source = 'Instagram' AND source = 'Google'`. Тут їх поєднує OR, тож рядки повертаються.",
        },
      },
    ],
    answer: 1,
    verify: (result) =>
      result.rows.some((row) => row[1] === 'USA')
        ? 'Canadians from Instagram, plus Google customers from any country'
        : 'Canadian customers from Instagram or Google',
  },
  {
    id: 'l2-fix-brackets',
    kind: 'fix',
    title: { en: 'Low or medium light', uk: 'Слабке або середнє світло' },
    from: 'priya',
    message: {
      en: 'Another customer with a cat, but her flat is a little brighter. I wanted pet-safe plants for low or medium light, yet this query also shows plants that aren’t safe. Can you fix it?',
      uk: 'Ще одна покупчиня з котом, але її квартира трохи світліша. Я хотіла безпечні для тварин рослини для слабкого або середнього світла, але цей запит показує й небезпечні. Виправте його, будь ласка.',
    },
    reply: {
      en: 'All six are safe now. The Monstera and the Rubber Plant are gone.',
      uk: 'Тепер усі шість безпечні. Monstera і Rubber Plant зникли.',
    },
    broken:
      "SELECT name, light, pet_safe\nFROM products\nWHERE pet_safe = 1 AND light = 'Low' OR light = 'Medium';",
    solution:
      "SELECT name, light, pet_safe\nFROM products\nWHERE pet_safe = 1 AND (light = 'Low' OR light = 'Medium');",
    hints: [
      {
        en: 'Run it and look at the Monstera Deliciosa: its `pet_safe` is 0, so why is it there? Remember that AND is worked out before OR.',
        uk: 'Виконайте запит і подивіться на Monstera Deliciosa: її `pet_safe` дорівнює 0, то чому вона тут? Пам’ятайте, що AND виконується раніше за OR.',
      },
      {
        en: 'Put brackets around the two light conditions, so OR is worked out first.',
        uk: 'Візьміть дві умови про світло в дужки, щоб першим виконався OR.',
      },
    ],
  },
  {
    id: 'l2-west-coast',
    title: { en: 'The West Coast', uk: 'Західне узбережжя' },
    from: 'leo',
    message: {
      en: 'For a West Coast campaign I need customers in Seattle, Portland, San Francisco or Los Angeles: first name, last name and city. Try IN, it’s shorter than four ORs.',
      uk: 'Для кампанії на Західному узбережжі мені потрібні клієнти із Сіетла, Портленда, Сан-Франциско або Лос-Анджелеса: ім’я, прізвище й місто. Спробуйте IN — це коротше, ніж чотири OR.',
    },
    reply: {
      en: '28 customers on the West Coast. That’s over a third of everyone!',
      uk: '28 клієнтів на Західному узбережжі. Це більше третини всіх!',
    },
    solution:
      "SELECT first_name, last_name, city\nFROM customers\nWHERE city IN ('Seattle', 'Portland', 'San Francisco', 'Los Angeles');",
    hints: [
      {
        en: "IN takes a list in brackets: `city IN ('Seattle', 'Portland', …)`.",
        uk: "IN приймає список у дужках: `city IN ('Seattle', 'Portland', …)`.",
      },
      {
        en: "City names must match exactly, spaces and capitals included: `'San Francisco'`, `'Los Angeles'`.",
        uk: "Назви міст мають збігатися точно, з пробілами й великими літерами: `'San Francisco'`, `'Los Angeles'`.",
      },
    ],
    check: { requires: ['IN'] },
  },
  {
    id: 'l2-gift-ideas',
    title: { en: 'Gifts from $15 to $25', uk: 'Подарунки від $15 до $25' },
    from: 'leo',
    message: {
      en: 'People keep asking us for gift ideas from $15 to $25. Show the name and price of every product in that range, $15 and $25 included.',
      uk: 'Нас постійно просять порадити подарунок від $15 до $25. Покажіть назву й ціну кожного товару в цьому діапазоні, включно з $15 і $25.',
    },
    reply: {
      en: 'Thirteen gift ideas. The gift page practically writes itself!',
      uk: 'Тринадцять ідей для подарунків. Сторінка з подарунками майже готова!',
    },
    solution: 'SELECT name, price\nFROM products\nWHERE price BETWEEN 15 AND 25;',
    hints: [
      {
        en: 'BETWEEN takes the low value, then AND, then the high value.',
        uk: 'BETWEEN приймає нижнє значення, потім AND, потім верхнє.',
      },
      {
        en: 'Both edges are included, which is just what the message asks for.',
        uk: 'Обидві межі входять — саме те, що потрібно за повідомленням.',
      },
    ],
    check: { requires: ['BETWEEN'] },
  },
  {
    id: 'l2-first-quarter',
    title: { en: 'The first quarter', uk: 'Перший квартал' },
    from: 'leo',
    message: {
      en: 'How many new customers did the first quarter bring? Show everyone who signed up from 1 January to 31 March 2026: first name, last name and signup date.',
      uk: 'Скільки нових клієнтів приніс перший квартал? Покажіть усіх, хто зареєструвався з 1 січня по 31 березня 2026 року: ім’я, прізвище й дату реєстрації.',
    },
    reply: {
      en: '29 sign-ups in three months. Winter was busier than I thought!',
      uk: '29 реєстрацій за три місяці. Зима була жвавішою, ніж я думав!',
    },
    solution:
      "SELECT first_name, last_name, signup_date\nFROM customers\nWHERE signup_date BETWEEN '2026-01-01' AND '2026-03-31';",
    hints: [
      {
        en: 'BETWEEN works with dates too, written as text in quotes.',
        uk: 'BETWEEN працює і з датами, записаними як текст у лапках.',
      },
      {
        en: "The range starts at `'2026-01-01'`. Where does it end?",
        uk: "Діапазон починається з `'2026-01-01'`. А де закінчується?",
      },
    ],
    check: { requires: ['BETWEEN'] },
  },
  {
    id: 'l2-gmail',
    title: { en: 'Gmail users', uk: 'Користувачі Gmail' },
    from: 'leo',
    message: {
      en: 'Our newsletter keeps landing in Gmail’s Promotions tab. Which customers have a Gmail address? First name and email.',
      uk: 'Наша розсилка постійно потрапляє у вкладку «Промоакції» в Gmail. У кого з клієнтів адреса Gmail? Ім’я та email.',
    },
    reply: {
      en: '41 out of 80. Fixing this is now my top priority.',
      uk: '41 із 80. Тепер виправити це — мій головний пріоритет.',
    },
    solution: "SELECT first_name, email\nFROM customers\nWHERE email LIKE '%@gmail.com';",
    hints: [
      {
        en: 'Gmail addresses end with `@gmail.com`. Use LIKE, with `%` for everything before it.',
        uk: 'Адреси Gmail закінчуються на `@gmail.com`. Використайте LIKE, а все, що перед цим, позначте `%`.',
      },
      {
        en: "The pattern goes in quotes: `'%@gmail.com'`.",
        uk: "Шаблон пишемо в лапках: `'%@gmail.com'`.",
      },
    ],
    check: { requires: ['LIKE'] },
  },
  {
    id: 'l2-predict-pots',
    kind: 'predict',
    title: { en: 'Looking for pots', uk: 'Шукаємо горщики' },
    from: 'priya',
    message: {
      en: 'I wanted a list of our pots, so I searched for “pot”. Without running the query: which of these three products will it return?',
      uk: 'Я хотіла список наших горщиків, тож шукала «pot». Не виконуючи запит, скажіть: який із цих трьох товарів він поверне?',
    },
    reply: {
      en: 'The Golden Pothos is a plant, not a pot! And the Hanging Planter is a pot, but it’s missing. Good to know.',
      uk: 'Golden Pothos — рослина, а не горщик! А Hanging Planter — горщик, але його немає. Буду знати.',
    },
    query: "SELECT name\nFROM products\nWHERE name LIKE '%pot%';",
    question: { en: 'Which of these does it return?', uk: 'Який із цих товарів він поверне?' },
    options: [
      {
        label: 'Hanging Planter',
        why: {
          en: 'It is a pot, but LIKE only looks at the letters, and “Hanging Planter” doesn’t contain “pot”.',
          uk: 'Це горщик, але LIKE дивиться лише на літери, а в «Hanging Planter» немає «pot».',
        },
      },
      {
        label: 'Golden Pothos',
        why: {
          en: 'Yes. “Pothos” contains “Pot”, and in SQLite LIKE ignores capitals, so this plant matches too.',
          uk: 'Так. «Pothos» містить «Pot», а в SQLite LIKE не розрізняє великі літери, тож ця рослина теж підходить.',
        },
      },
      {
        label: 'Moss Pole',
        why: {
          en: '“Pole” starts with “Po”, but the next letter is l, not t. The pattern needs all three letters together.',
          uk: '«Pole» починається з «Po», але далі йде l, а не t. Шаблону потрібні всі три літери поспіль.',
        },
      },
    ],
    answer: 1,
    verify: (result) =>
      ['Hanging Planter', 'Golden Pothos', 'Moss Pole'].find((name) =>
        result.rows.some((row) => row[0] === name),
      ) ?? '',
  },
  {
    id: 'l2-fix-null',
    kind: 'fix',
    title: { en: 'No city on file', uk: 'Місто не вказане' },
    from: 'priya',
    message: {
      en: 'We can’t plan deliveries for customers without a city. I tried to find them, but this query returns nothing. Can you fix it?',
      uk: 'Ми не можемо планувати доставку клієнтам без міста. Я пробувала їх знайти, але цей запит нічого не повертає. Виправте його, будь ласка.',
    },
    reply: {
      en: 'Six customers. I’ll email them and ask for their city.',
      uk: 'Шестеро клієнтів. Напишу їм і попрошу вказати місто.',
    },
    broken: 'SELECT first_name, last_name, email\nFROM customers\nWHERE city = NULL;',
    solution: 'SELECT first_name, last_name, email\nFROM customers\nWHERE city IS NULL;',
    hints: [
      {
        en: 'Nothing is ever equal to NULL, not even NULL itself, so `= NULL` keeps no rows.',
        uk: 'Ніщо ніколи не дорівнює NULL, навіть сам NULL, тож `= NULL` не залишає жодного рядка.',
      },
      {
        en: 'Use `IS NULL` instead of `= NULL`.',
        uk: 'Напишіть `IS NULL` замість `= NULL`.',
      },
    ],
  },
  {
    id: 'l2-sources',
    title: { en: 'How people find us', uk: 'Як про нас дізнаються' },
    from: 'leo',
    message: {
      en: 'Which sources do our customers mention? Show each source once, and leave out the customers who didn’t tell us.',
      uk: 'Які джерела називають наші клієнти? Покажіть кожне джерело один раз і пропустіть клієнтів, які нам цього не сказали.',
    },
    reply: {
      en: 'Instagram, Google, Friend and Market. Four channels to compare later.',
      uk: 'Instagram, Google, Friend і Market. Чотири канали, які згодом порівняємо.',
    },
    solution: 'SELECT DISTINCT source\nFROM customers\nWHERE source IS NOT NULL;',
    hints: [
      {
        en: 'Each source once: that’s DISTINCT, from Level 1.',
        uk: 'Кожне джерело один раз — це DISTINCT, з рівня 1.',
      },
      {
        en: 'To leave out the empty values, add `WHERE source IS NOT NULL`.',
        uk: 'Щоб пропустити порожні значення, додайте `WHERE source IS NOT NULL`.',
      },
    ],
  },
  {
    id: 'l2-challenge-campaign',
    kind: 'challenge',
    title: { en: 'The new Canada campaign', uk: 'Нова кампанія в Канаді' },
    from: 'leo',
    message: {
      en: 'Last one, and it’s the big one. For the Canada campaign I need customers in Canada who came from Instagram or Google and signed up in 2026. Show their first name, last name, source and signup date.',
      uk: 'Останнє, і найважливіше. Для кампанії в Канаді мені потрібні клієнти з Канади, які прийшли з Instagram або Google і зареєструвалися у 2026 році. Покажіть їхні ім’я, прізвище, джерело й дату реєстрації.',
    },
    reply: {
      en: 'Eight people, exactly who I wanted, and no surprises from the USA this time.',
      uk: 'Вісім людей — саме ті, кого я хотів, і цього разу без сюрпризів зі США.',
    },
    solution:
      "SELECT first_name, last_name, source, signup_date\nFROM customers\nWHERE country = 'Canada'\n  AND source IN ('Instagram', 'Google')\n  AND signup_date >= '2026-01-01';",
  },
]
