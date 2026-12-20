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
        title: { en: 'CASE gives each row a label', uk: 'CASE дає кожному рядку мітку' },
        text: {
          en: 'Leo wants plain words instead of numbers. **CASE** checks a condition for each row: WHEN it’s true, THEN it returns one value, ELSE another. END closes it, and AS names the new column.',
          uk: 'Лео хоче замість чисел прості слова. **CASE** перевіряє умову для кожного рядка: WHEN вона справджується, THEN повертає одне значення, ELSE — інше. END закриває вираз, а AS дає назву новій колонці.',
        },
        example: {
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
          en: 'Add as many WHENs as you need. SQL checks them from top to bottom and stops at the first one that’s true, so the order matters: put the narrowest condition first. Here a $6 product is Budget, and SQL never looks at the second WHEN.',
          uk: 'Додавайте стільки WHEN, скільки потрібно. SQL перевіряє їх згори донизу й зупиняється на першому, що справджується, тож порядок важливий: найвужчу умову ставте першою. Тут товар за $6 — Budget, і до другого WHEN SQL навіть не доходить.',
        },
        example: {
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
          en: 'ELSE catches every row that no WHEN matched. Leave it out, and those rows get NULL. Checking for an empty value works as in WHERE, with `IS NULL`: here pots and tools become “Not a plant”, while plants that don’t need bright light get NULL.',
          uk: 'ELSE ловить кожен рядок, якому не підійшов жоден WHEN. Якщо його не написати, такі рядки отримають NULL. Перевірка на порожнє значення працює, як у WHERE, через `IS NULL`: тут горщики й інструменти стають «Not a plant», а рослини, яким не потрібне яскраве світло, отримують NULL.',
        },
        example: {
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
        title: { en: 'GROUP BY the CASE', uk: 'GROUP BY за CASE' },
        text: {
          en: 'A CASE column can be grouped like any other. Give it a name with AS and use that name in GROUP BY: you get one row per label.',
          uk: 'Колонку з CASE можна групувати, як будь-яку іншу. Дайте їй назву через AS і використайте цю назву в GROUP BY: отримаєте по рядку на кожну мітку.',
        },
        example: {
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
          en: 'THEN and ELSE don’t have to be fixed text: they can return a column’s value. Here customers with no source become Unknown, and everyone else keeps their own source.',
          uk: 'THEN і ELSE не обов’язково мають бути сталим текстом: вони можуть повертати значення колонки. Тут клієнти без джерела стають Unknown, а решта зберігає власне джерело.',
        },
        example: {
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
          en: 'SUM(CASE …) counts matching rows',
          uk: 'SUM(CASE …) рахує рядки, що підходять',
        },
        text: {
          en: 'Turn a condition into 1 or 0 with CASE, then add those up with SUM, and you get how many rows match. Because each one is an aggregate, you can put several side by side in one query.',
          uk: 'Перетворіть умову на 1 або 0 за допомогою CASE, а потім додайте їх через SUM — і отримаєте, скільки рядків підходить. Оскільки кожен такий вираз — агрегатна функція, кілька можна поставити поруч в одному запиті.',
        },
        example: {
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
          en: 'Combine it with GROUP BY, and you get a small table: for each category, the number of products and how many of them have fewer than 10 in stock.',
          uk: 'Поєднайте це з GROUP BY — і отримаєте невелику таблицю: для кожної категорії кількість товарів і скільки з них мають на складі менше ніж 10.',
        },
        example: {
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
          en: 'Whole numbers divide into whole numbers',
          uk: 'Цілі числа діляться на цілі числа',
        },
        text: {
          en: 'In SQLite, dividing one whole number by another gives a whole number: 105 / 240 is 0, not 0.4375. Put **100.0** in front, and the decimal point makes the whole calculation use decimals.',
          uk: 'У SQLite ділення цілого числа на ціле дає ціле: 105 / 240 — це 0, а не 0.4375. Поставте попереду **100.0**, і десяткова крапка змусить усе обчислення працювати з дробовими числами.',
        },
        example: {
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
          en: 'Count the matching rows with `SUM(CASE …)`, multiply by 100.0, divide by `COUNT(*)` and round. Here is the share of orders that were returned.',
          uk: 'Порахуйте рядки, що підходять, через `SUM(CASE …)`, помножте на 100.0, поділіть на `COUNT(*)` і округліть. Ось частка замовлень, які повернули.',
        },
        example: {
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
