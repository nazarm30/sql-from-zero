import type { Lesson } from '../types'

const yes = { mark: 'yes' } as const
const no = { mark: 'no' } as const

/** Olena's lessons for Level 5 · Sorting into groups. */
export const level5Lessons: Lesson[] = [
  {
    id: 'l5-lesson-case',
    title: { en: 'Labels with CASE', uk: 'Мітки за допомогою CASE' },
    beforeTask: 1,
    steps: [
      {
        title: {
          en: 'Turning values into words: CASE gives each row a label',
          uk: 'Перетворюємо значення на слова: CASE дає кожному рядку мітку',
        },
        text: {
          en: 'A customer looking at our website doesn’t want to see “stock: 0”. They want to read “Sold out”. **CASE** makes a new column with values you choose. For each row it checks a condition: WHEN it’s true, THEN the row gets one value, ELSE it gets another.',
          uk: 'Покупець на нашому сайті не хоче бачити «stock: 0». Йому потрібні слова «Sold out», тобто «розпродано». **CASE** створює нову колонку зі значеннями, які вибираєте ви. Для кожного рядка він перевіряє умову: якщо вона справджується (WHEN), рядок отримує (THEN) одне значення, інакше (ELSE) — інше.',
        },
        syntax: {
          form: {
            en: 'CASE WHEN condition THEN value\n     ELSE other_value\nEND AS new_name',
            uk: 'CASE WHEN умова THEN значення\n     ELSE інше_значення\nEND AS нова_назва',
          },
          parts: [
            {
              name: { en: 'WHEN condition', uk: 'WHEN умова' },
              about: {
                en: 'A check, written just as in WHERE. You can have several WHENs.',
                uk: 'Перевірка, записана так само, як у WHERE. WHEN може бути кілька.',
              },
            },
            {
              name: { en: 'THEN value', uk: 'THEN значення' },
              about: {
                en: 'What the row gets when the check is true. Text goes in single quotes.',
                uk: 'Що отримує рядок, якщо умова справджується. Текст — в одинарних лапках.',
              },
            },
            {
              name: { en: 'ELSE other_value', uk: 'ELSE інше_значення' },
              about: {
                en: 'What all the other rows get. Without it, they get NULL.',
                uk: 'Що отримують усі інші рядки. Без нього вони отримають NULL.',
              },
              optional: true,
            },
            {
              name: 'END',
              about: {
                en: 'Closes the CASE. It’s easy to forget!',
                uk: 'Закриває CASE. Про нього легко забути!',
              },
            },
            {
              name: { en: 'AS new_name', uk: 'AS нова_назва' },
              about: {
                en: 'A clear name for the new column.',
                uk: 'Зрозуміла назва нової колонки.',
              },
              optional: true,
            },
          ],
        },
        example: {
          lead: {
            en: 'Zero in stock becomes “Sold out”, and everything else “In stock”:',
            uk: 'Нуль на складі стає «Sold out», а все інше — «In stock»:',
          },
          sql: "SELECT name, stock,\n  CASE WHEN stock = 0 THEN 'Sold out'\n       ELSE 'In stock'\n  END AS availability\nFROM products;",
          show: 'live',
          rows: 8,
        },
        check: {
          question: {
            en: 'What does this CASE return for a product with 25 in stock?',
            uk: 'Що поверне цей CASE для товару, якого на складі 25?',
          },
          options: [
            { label: "'In stock'" },
            {
              label: "'Sold out'",
              why: {
                en: 'That needs stock = 0. With 25, the WHEN is false, so ELSE answers.',
                uk: 'Для цього потрібно stock = 0. Коли 25, WHEN не справджується, тож відповідає ELSE.',
              },
            },
            {
              label: 'NULL',
              why: {
                en: 'NULL only comes when no WHEN matches and there’s no ELSE. Here ELSE catches it.',
                uk: 'NULL буває лише тоді, коли жоден WHEN не підійшов і немає ELSE. Тут його ловить ELSE.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: the WHEN is false, so the ELSE value is used.',
            uk: 'Так: WHEN не справджується, тож береться значення з ELSE.',
          },
          wrong: {
            en: 'Not quite. 25 isn’t 0, so ELSE gives the answer.',
            uk: 'Не зовсім. 25 — це не 0, тож відповідь дає ELSE.',
          },
        },
      },
      {
        title: { en: 'The first true WHEN wins', uk: 'Перемагає перший WHEN, що справджується' },
        text: {
          en: 'You can have as many WHENs as you need. SQL checks them from top to bottom and stops at the **first** one that’s true, so a $6 product is Budget, and SQL never looks at the second WHEN. That’s why the order matters: put the narrowest condition first.\n\nELSE takes whatever is left. Every product that got into neither Budget nor Mid, so everything over $30, gets the ELSE label: Premium.',
          uk: 'WHEN може бути скільки завгодно. SQL перевіряє їх згори донизу й зупиняється на **першому**, що справджується, тож товар за $6 — це Budget, і до другого WHEN SQL навіть не доходить. Тому порядок важливий: найвужчу умову ставте першою.\n\nELSE забирає все, що залишилося. Кожен товар, який не потрапив ні до Budget, ні до Mid, тобто все дорожче за $30, отримує мітку з ELSE: Premium.',
        },
        example: {
          lead: {
            en: 'Three products, and how each one gets its `price_band`:',
            uk: 'Три товари і те, як кожен отримує свій `price_band`:',
          },
          sql: "SELECT name, price,\n  CASE WHEN price < 15 THEN 'Budget'\n       WHEN price <= 30 THEN 'Mid'\n       ELSE 'Premium'\n  END AS price_band\nFROM products;",
          show: {
            columns: [
              { label: 'price', code: true },
              { label: 'price < 15', code: true },
              { label: 'price <= 30', code: true },
              { label: { en: 'Label', uk: 'Мітка' } },
            ],
            rows: [
              {
                cells: ['6.0', yes, { en: 'not checked', uk: 'не перевіряється' }, 'Budget'],
                highlight: true,
              },
              { cells: ['24.0', no, yes, 'Mid'] },
              { cells: ['58.0', no, no, { en: 'Premium (ELSE)', uk: 'Premium (ELSE)' }] },
            ],
          },
        },
        check: {
          question: {
            en: "If `WHEN price <= 30 THEN 'Mid'` came first and `WHEN price < 15 THEN 'Budget'` second, what would the $6 Echeveria get?",
            uk: "Якби першим стояв `WHEN price <= 30 THEN 'Mid'`, а другим `WHEN price < 15 THEN 'Budget'`, що отримала б Echeveria за $6?",
          },
          options: [
            { label: "'Mid'" },
            {
              label: "'Budget'",
              why: {
                en: '$6 is also 30 or less, so the first WHEN already matches and SQL stops there.',
                uk: '$6 — це теж 30 або менше, тож перший WHEN уже підходить, і SQL на ньому зупиняється.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right: the first true WHEN wins, so no product would ever be Budget.',
            uk: 'Правильно: перемагає перший WHEN, що справджується, тож жоден товар не став би Budget.',
          },
          wrong: {
            en: 'Not quite. SQL stops at the first true WHEN, and $6 ≤ 30 is true.',
            uk: 'Не зовсім. SQL зупиняється на першому WHEN, що справджується, а $6 ≤ 30 — це правда.',
          },
        },
      },
      {
        title: { en: 'ELSE, and life without it', uk: 'ELSE і що буде без нього' },
        text: {
          en: 'ELSE catches every row that no WHEN matched. Leave it out, and those rows get NULL, which is easy to miss. You can check for a missing value in a WHEN too, with `IS NULL`, just as in WHERE.',
          uk: 'ELSE ловить кожен рядок, якому не підійшов жоден WHEN. Якщо його не написати, такі рядки отримають NULL, а це легко не помітити. У WHEN теж можна перевірити, чи бракує значення, через `IS NULL`, так само як у WHERE.',
        },
        example: {
          lead: {
            en: 'There’s no ELSE here. Pots and tools have no `light` at all, so they become “Not a plant”. Plants that don’t need bright light match neither WHEN, so they get NULL:',
            uk: 'Тут немає ELSE. У горщиків та інструментів `light` не вказано взагалі, тож вони стають «Not a plant». Рослинам, яким не потрібне яскраве світло, не підходить жоден WHEN, тож вони отримують NULL:',
          },
          sql: "SELECT name, light,\n  CASE WHEN light = 'Bright' THEN 'Sunny window'\n       WHEN light IS NULL THEN 'Not a plant'\n  END AS spot\nFROM products\nWHERE product_id IN (1, 2, 4, 16, 25);",
          show: 'live',
        },
        check: {
          question: {
            en: "A product has `light = 'Low'`. What is its `spot`?",
            uk: "У товару `light = 'Low'`. Яким буде його `spot`?",
          },
          options: [
            { label: 'NULL' },
            {
              label: "'Not a plant'",
              why: {
                en: 'That WHEN needs light to be NULL, and here it’s Low.',
                uk: 'Цей WHEN потребує, щоб light був NULL, а тут Low.',
              },
            },
            {
              label: "'Sunny window'",
              why: {
                en: 'That WHEN needs Bright light.',
                uk: 'Цей WHEN потребує яскравого світла (Bright).',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: no WHEN matches and there’s no ELSE, so it’s NULL.',
            uk: 'Так: жоден WHEN не підходить, а ELSE немає, тож це NULL.',
          },
          wrong: {
            en: 'Not quite. Neither WHEN is true and there’s no ELSE, so the result is NULL.',
            uk: 'Не зовсім. Жоден WHEN не справджується, а ELSE немає, тож результат — NULL.',
          },
        },
      },
    ],
  },

  {
    id: 'l5-lesson-group-case',
    title: { en: 'Grouping by a label', uk: 'Групуємо за міткою' },
    beforeTask: 6,
    steps: [
      {
        title: {
          en: 'Counting your own categories: GROUP BY a CASE column',
          uk: 'Рахуємо за власними категоріями: GROUP BY за колонкою CASE',
        },
        text: {
          en: 'In Level 3 you grouped by columns that were already in the table. A column you made with CASE can be grouped in the same way. Give it a name with AS and use that name in GROUP BY: you get one row per label, with a count for each.',
          uk: 'На рівні 3 ви групували за колонками, які вже були в таблиці. Колонку, створену через CASE, можна групувати так само. Дайте їй назву через AS і використайте цю назву в GROUP BY: отримаєте по рядку на кожну мітку й кількість для кожної.',
        },
        example: {
          lead: {
            en: 'How many products are sold out, running low and in stock?',
            uk: 'Скільки товарів розпродано, скільки закінчується, а скільки є в наявності?',
          },
          sql: "SELECT\n  CASE WHEN stock = 0 THEN 'Sold out'\n       WHEN stock < 10 THEN 'Running low'\n       ELSE 'In stock'\n  END AS availability,\n  COUNT(*) AS products\nFROM products\nGROUP BY availability;",
          show: 'live',
        },
        check: {
          question: {
            en: 'Why does this query return 3 rows, not 30?',
            uk: 'Чому цей запит повертає 3 рядки, а не 30?',
          },
          options: [
            {
              label: {
                en: 'The 30 products share 3 different labels',
                uk: '30 товарів мають 3 різні мітки',
              },
            },
            {
              label: { en: 'Only 3 products have a label', uk: 'Лише 3 товари мають мітку' },
              why: {
                en: 'Every product gets a label, thanks to ELSE. The counts add up to 30.',
                uk: 'Мітку отримує кожен товар, завдяки ELSE. Разом кількості дають 30.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right: one row per label.',
            uk: 'Правильно: по рядку на мітку.',
          },
          wrong: {
            en: 'Not quite. GROUP BY gives one row per different label.',
            uk: 'Не зовсім. GROUP BY дає по рядку на кожну різну мітку.',
          },
        },
      },
      {
        title: {
          en: 'THEN and ELSE can return a column',
          uk: 'THEN і ELSE можуть повертати колонку',
        },
        text: {
          en: 'So far, THEN and ELSE gave back a fixed text. They can also give back **a column’s own value**. That’s handy when you want to change only some of the values and leave the rest as they are. Write the column’s name without quotes: in quotes, it would be just a word.',
          uk: 'Досі THEN і ELSE повертали сталий текст. Вони можуть повертати й **значення самої колонки**. Це зручно, коли треба змінити лише деякі значення, а решту залишити як є. Назву колонки пишіть без лапок: у лапках це було б просто слово.',
        },
        example: {
          lead: {
            en: 'Customers with no source become Unknown, and everyone else keeps their own:',
            uk: 'Клієнти без джерела стають Unknown, а решта зберігає власне:',
          },
          sql: "SELECT\n  CASE WHEN source IS NULL THEN 'Unknown'\n       ELSE source\n  END AS how_found,\n  COUNT(*) AS customers\nFROM customers\nGROUP BY how_found;",
          show: 'live',
        },
        check: {
          question: {
            en: "For a customer whose source is 'Google', what does this CASE return?",
            uk: "Що поверне цей CASE для клієнта з джерелом 'Google'?",
          },
          options: [
            { label: "'Google'" },
            {
              label: "'Unknown'",
              why: {
                en: 'Unknown is only for NULL. Google isn’t NULL, so ELSE returns the source itself.',
                uk: 'Unknown — лише для NULL. Google — не NULL, тож ELSE повертає саме джерело.',
              },
            },
            {
              label: 'NULL',
              why: {
                en: 'There is an ELSE, and it returns the source column.',
                uk: 'Тут є ELSE, і він повертає колонку source.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: ELSE returns the value of `source`.',
            uk: 'Так: ELSE повертає значення `source`.',
          },
          wrong: {
            en: 'Not quite. ELSE returns the customer’s own source.',
            uk: 'Не зовсім. ELSE повертає власне джерело клієнта.',
          },
        },
      },
    ],
  },

  {
    id: 'l5-lesson-conditional-counts',
    title: { en: 'Counting with conditions', uk: 'Рахуємо з умовами' },
    beforeTask: 9,
    steps: [
      {
        title: {
          en: 'Several counts side by side: SUM(CASE …) counts matching rows',
          uk: 'Кілька підрахунків поруч: SUM(CASE …) рахує рядки, що підходять',
        },
        text: {
          en: 'How many orders were returned, and how many cancelled? With WHERE you’d need two queries, because each one keeps only one kind of row. Here’s a trick that does it in one. CASE gives each row a 1 if it matches and a 0 if it doesn’t, and SUM adds them up. All the ones together make the number of matching rows.',
          uk: 'Скільки замовлень повернули, а скільки скасували? З WHERE знадобилося б два запити, бо кожен залишає рядки лише одного виду. Ось прийом, який робить це в одному. CASE дає кожному рядку 1, якщо він підходить, і 0, якщо ні, а SUM їх додає. Усі одиниці разом — це кількість рядків, що підходять.',
        },
        syntax: {
          form: {
            en: 'SUM(CASE WHEN condition THEN 1 ELSE 0 END)',
            uk: 'SUM(CASE WHEN умова THEN 1 ELSE 0 END)',
          },
          parts: [
            {
              name: { en: 'condition', uk: 'умова' },
              about: {
                en: "Which rows to count, like `status = 'Returned'`.",
                uk: "Які рядки рахувати, наприклад `status = 'Returned'`.",
              },
            },
            {
              name: 'THEN 1 ELSE 0',
              about: {
                en: 'One point for a row that matches, none for the others.',
                uk: 'Одиниця за рядок, що підходить, і нуль за інші.',
              },
            },
          ],
        },
        example: {
          lead: { en: 'Three counts in one row:', uk: 'Три підрахунки в одному рядку:' },
          sql: "SELECT COUNT(*) AS orders,\n  SUM(CASE WHEN status = 'Returned' THEN 1 ELSE 0 END) AS returned,\n  SUM(CASE WHEN status = 'Cancelled' THEN 1 ELSE 0 END) AS cancelled\nFROM orders;",
          show: 'live',
        },
        check: {
          question: {
            en: 'What does `SUM(CASE WHEN rating = 5 THEN 1 ELSE 0 END)` give?',
            uk: 'Що дає `SUM(CASE WHEN rating = 5 THEN 1 ELSE 0 END)`?',
          },
          options: [
            {
              label: {
                en: 'The number of five-star orders',
                uk: 'Кількість замовлень із п’ятьма зірками',
              },
            },
            {
              label: { en: 'The total of all ratings', uk: 'Суму всіх оцінок' },
              why: {
                en: 'That would be SUM(rating). Here every five-star order adds 1, and every other order adds 0.',
                uk: 'Це був би SUM(rating). Тут кожне замовлення з п’ятьма зірками додає 1, а решта — 0.',
              },
            },
            {
              label: { en: 'The number of rated orders', uk: 'Кількість оцінених замовлень' },
              why: {
                en: 'That would be COUNT(rating). This one only adds 1 for a rating of 5.',
                uk: 'Це був би COUNT(rating). Тут 1 додається лише за оцінку 5.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: a 1 for every five-star order, added up.',
            uk: 'Так: по 1 за кожне замовлення з п’ятьма зірками, і все це разом.',
          },
          wrong: {
            en: 'Not quite. Each five-star order adds 1, the others add 0.',
            uk: 'Не зовсім. Кожне замовлення з п’ятьма зірками додає 1, решта — 0.',
          },
        },
      },
      {
        title: { en: 'A count for every group', uk: 'Кількість для кожної групи' },
        text: {
          en: 'Now add GROUP BY, and you get the same count for every group: a small table that compares the groups. This is one of the most useful patterns in an analyst’s work, so it’s worth practising.',
          uk: 'Тепер додайте GROUP BY — і отримаєте такий самий підрахунок для кожної групи: невелику таблицю, у якій групи можна порівняти. Це один із найкорисніших прийомів у роботі аналітика, тож його варто добре потренувати.',
        },
        example: {
          lead: {
            en: 'For each category: how many products, and how many of them have fewer than 10 in stock?',
            uk: 'Для кожної категорії: скільки в ній товарів і скільки з них мають на складі менше ніж 10?',
          },
          sql: 'SELECT category,\n  COUNT(*) AS products,\n  SUM(CASE WHEN stock < 10 THEN 1 ELSE 0 END) AS running_low\nFROM products\nGROUP BY category;',
          show: 'live',
        },
        check: {
          question: {
            en: 'Which counts the orders that used a promo code?',
            uk: 'Що порахує замовлення з промокодом?',
          },
          options: [
            { label: 'SUM(CASE WHEN promo_code IS NOT NULL THEN 1 ELSE 0 END)' },
            {
              label: 'SUM(CASE WHEN promo_code IS NOT NULL THEN 0 ELSE 1 END)',
              why: {
                en: 'The 1 and 0 are swapped, so this counts the orders without a code.',
                uk: '1 і 0 переставлені місцями, тож так порахуються замовлення без коду.',
              },
            },
            {
              label: 'SUM(promo_code)',
              why: {
                en: 'Promo codes are text, so there’s nothing sensible to add up.',
                uk: 'Промокоди — це текст, тож додавати тут нічого.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: 1 for every order with a code.',
            uk: 'Так: 1 за кожне замовлення з кодом.',
          },
          wrong: {
            en: 'Not quite. Give 1 to the rows you want to count and 0 to the rest.',
            uk: 'Не зовсім. Дайте 1 рядкам, які хочете порахувати, і 0 — решті.',
          },
        },
      },
    ],
  },

  {
    id: 'l5-lesson-percentages',
    title: { en: 'Percentages', uk: 'Відсотки' },
    beforeTask: 12,
    steps: [
      {
        title: {
          en: 'A trap to know before percentages: whole numbers divide into whole numbers',
          uk: 'Пастка, про яку треба знати до відсотків: цілі числа діляться на цілі',
        },
        text: {
          en: 'In SQLite, dividing one whole number by another gives a whole number: everything after the decimal point is thrown away. So 105 / 240 is 0, not 0.4375. The cure is a decimal point: multiply by **1.0** first, and the whole calculation uses decimals. For a percentage, multiply by **100.0**, which does both jobs at once.',
          uk: 'У SQLite ділення цілого числа на ціле дає ціле: усе після коми відкидається. Тож 105 / 240 — це 0, а не 0.4375. Допоможе десяткова крапка: спершу помножте на **1.0** — і все обчислення працюватиме з дробовими числами. Для відсотків множте на **100.0**: це вирішує обидва завдання одразу.',
        },
        example: {
          lead: {
            en: 'The same division, first with whole numbers, then with 100.0 in front:',
            uk: 'Те саме ділення: спершу з цілими числами, потім зі 100.0 попереду:',
          },
          sql: 'SELECT 105 / 240 AS whole,\n       100.0 * 105 / 240 AS percent;',
          show: 'live',
        },
        check: {
          question: {
            en: 'What does `7 / 2` give in SQLite?',
            uk: 'Що дає `7 / 2` у SQLite?',
          },
          options: [{ label: '3' }, { label: '3.5' }, { label: '4' }],
          answer: 0,
          right: {
            en: 'Yes: whole numbers in, a whole number out. The .5 is dropped, not rounded.',
            uk: 'Так: на вході цілі числа — на виході ціле. Частина .5 відкидається, а не округлюється.',
          },
          wrong: {
            en: 'Not quite. SQLite drops what’s after the point: 3.',
            uk: 'Не зовсім. SQLite відкидає все після крапки: 3.',
          },
        },
      },
      {
        title: { en: 'A share in percent', uk: 'Частка у відсотках' },
        text: {
          en: 'A share answers “how many out of all?”. Count the matching rows with `SUM(CASE …)`, divide by all of them, `COUNT(*)`, and multiply by 100.0 to get a percentage. Put 100.0 **first**, before the division, or it comes too late. Then round.',
          uk: 'Частка відповідає на питання «скільки з усіх?». Порахуйте рядки, що підходять, через `SUM(CASE …)`, поділіть на їхню загальну кількість, `COUNT(*)`, і помножте на 100.0, щоб отримати відсоток. Ставте 100.0 **на початку**, перед діленням, бо після нього буде запізно. Потім округліть.',
        },
        syntax: {
          form: {
            en: 'ROUND(100.0 * matching / total, digits)',
            uk: 'ROUND(100.0 * підходять / усього, знаки)',
          },
          parts: [
            {
              name: '100.0',
              about: {
                en: 'Turns the share into a percentage and keeps the decimals.',
                uk: 'Перетворює частку на відсоток і зберігає дробову частину.',
              },
            },
            {
              name: { en: 'matching', uk: 'підходять' },
              about: {
                en: 'How many rows match, usually `SUM(CASE WHEN … THEN 1 ELSE 0 END)`.',
                uk: 'Скільки рядків підходить, зазвичай `SUM(CASE WHEN … THEN 1 ELSE 0 END)`.',
              },
            },
            {
              name: { en: 'total', uk: 'усього' },
              about: {
                en: 'How many rows there are, usually `COUNT(*)`.',
                uk: 'Скільки рядків усього, зазвичай `COUNT(*)`.',
              },
            },
            {
              name: { en: 'digits', uk: 'знаки' },
              about: {
                en: 'How many decimal places to keep.',
                uk: 'Скільки знаків після коми залишити.',
              },
              optional: true,
            },
          ],
        },
        example: {
          lead: {
            en: 'The share of orders that were returned:',
            uk: 'Частка замовлень, які повернули:',
          },
          sql: "SELECT ROUND(100.0 * SUM(CASE WHEN status = 'Returned' THEN 1 ELSE 0 END)\n             / COUNT(*), 1) AS returned_pct\nFROM orders;",
          show: 'live',
        },
        check: {
          question: {
            en: 'Which one gives a percentage, not 0?',
            uk: 'Що дасть відсоток, а не 0?',
          },
          options: [
            { label: '100.0 * SUM(…) / COUNT(*)' },
            {
              label: 'SUM(…) / COUNT(*) * 100.0',
              why: {
                en: 'The division happens first, with whole numbers, so it’s already 0 before the 100.0 arrives.',
                uk: 'Ділення відбувається першим, із цілими числами, тож результат уже 0 ще до множення на 100.0.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right: 100.0 first, so the division uses decimals.',
            uk: 'Правильно: спершу 100.0, тож ділення працює з дробовими числами.',
          },
          wrong: {
            en: 'Not quite. Multiply by 100.0 before dividing.',
            uk: 'Не зовсім. Помножте на 100.0 до ділення.',
          },
        },
      },
    ],
  },
]
