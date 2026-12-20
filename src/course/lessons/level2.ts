import type { Lesson } from '../types'

const yes = { mark: 'yes' } as const
const no = { mark: 'no' } as const

/** Olena's lessons for Level 2 · Who buys from us? */
export const level2Lessons: Lesson[] = [
  {
    id: 'l2-lesson-where',
    title: { en: 'Picking rows with WHERE', uk: 'Вибираємо рядки за допомогою WHERE' },
    beforeTask: 1,
    steps: [
      {
        title: { en: 'A new table: customers', uk: 'Нова таблиця: customers' },
        text: {
          en: 'Your access has grown. The `customers` table holds everyone who registered on our website: 80 people. Each row is one customer, with their name, email, city, country, the day they signed up and how they found us, in `source`.',
          uk: 'Ваш доступ розширився. У таблиці `customers` є всі, хто зареєструвався на нашому сайті: 80 людей. Кожен рядок — один клієнт: ім’я, email, місто, країна, день реєстрації і те, як клієнт про нас дізнався, у колонці `source`.',
        },
        example: { sql: 'SELECT *\nFROM customers;', show: 'live', rows: 4 },
        check: {
          question: {
            en: 'In the `customers` table, what is one row?',
            uk: 'Що таке один рядок у таблиці `customers`?',
          },
          options: [
            { label: { en: 'One customer', uk: 'Один клієнт' } },
            {
              label: { en: 'One city', uk: 'Одне місто' },
              why: {
                en: 'Cities repeat: several customers live in Toronto. Each row is a person.',
                uk: 'Міста повторюються: у Торонто живе кілька клієнтів. Кожен рядок — це людина.',
              },
            },
            {
              label: { en: 'One order', uk: 'Одне замовлення' },
              why: {
                en: 'Orders get their own table in Level 3. This one is about people.',
                uk: 'Замовлення матимуть власну таблицю на рівні 3. Ця — про людей.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: one row per customer, 80 rows in all.',
            uk: 'Так: по рядку на клієнта, усього 80 рядків.',
          },
          wrong: {
            en: 'Not quite. Each row is one customer.',
            uk: 'Не зовсім. Кожен рядок — один клієнт.',
          },
        },
      },
      {
        title: { en: 'WHERE keeps the rows you ask for', uk: 'WHERE залишає потрібні рядки' },
        text: {
          en: 'So far every query returned every row. **WHERE** adds a condition after FROM, and only the rows where the condition is true stay in the result. Here only Canadian customers are left.',
          uk: 'Досі кожен запит повертав усі рядки. **WHERE** додає умову після FROM, і в результаті залишаються лише рядки, для яких умова справджується. Тут залишилися тільки клієнти з Канади.',
        },
        example: {
          sql: "SELECT first_name, last_name, country\nFROM customers\nWHERE country = 'Canada';",
          show: 'live',
          rows: 5,
        },
        check: {
          question: {
            en: 'What happens to customers from the USA in this query?',
            uk: 'Що відбувається з клієнтами зі США в цьому запиті?',
          },
          options: [
            { label: { en: 'They are left out', uk: 'Їх немає в результаті' } },
            {
              label: {
                en: 'They appear with an empty country',
                uk: 'Вони є, але з порожньою країною',
              },
              why: {
                en: 'WHERE doesn’t change values. It decides which rows stay, and theirs don’t.',
                uk: 'WHERE не змінює значень. Він вирішує, які рядки залишаться, і їхні не залишаються.',
              },
            },
            {
              label: { en: 'They come after the Canadians', uk: 'Вони йдуть після канадців' },
              why: {
                en: 'That would be sorting. WHERE removes the rows that don’t match.',
                uk: 'Це було б сортування. WHERE прибирає рядки, які не підходять.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right. The condition is false for them, so their rows are dropped.',
            uk: 'Правильно. Для них умова не справджується, тож їхні рядки відкинуто.',
          },
          wrong: {
            en: 'Not quite. Rows where the condition is false are left out.',
            uk: 'Не зовсім. Рядки, для яких умова не справджується, відкидаються.',
          },
        },
      },
      {
        title: { en: 'Text in quotes, numbers without', uk: 'Текст у лапках, числа без' },
        text: {
          en: "Text values go in single quotes, like `'Canada'`, and they must match exactly, capital letters included: `'canada'` finds nobody. Numbers need no quotes: here are the products with nothing left in stock.",
          uk: "Текстові значення пишемо в одинарних лапках, як `'Canada'`, і вони мають збігатися точно, з великими літерами включно: `'canada'` нікого не знайде. Числам лапки не потрібні: ось товари, яких зовсім не лишилося на складі.",
        },
        example: { sql: 'SELECT name, stock\nFROM products\nWHERE stock = 0;', show: 'live' },
        check: {
          question: {
            en: 'Which condition finds customers in Seattle?',
            uk: 'Яка умова знайде клієнтів із Сіетла?',
          },
          options: [
            {
              label: 'WHERE city = Seattle',
              why: {
                en: 'Without quotes, SQL takes Seattle for the name of a column, and there is no such column.',
                uk: 'Без лапок SQL сприймає Seattle як назву колонки, а такої колонки немає.',
              },
            },
            { label: "WHERE city = 'Seattle'" },
            {
              label: "WHERE city = 'seattle'",
              why: {
                en: 'The city is stored as Seattle, with a capital S, and = compares text exactly.',
                uk: 'Місто записане як Seattle, з великої S, а = порівнює текст точно.',
              },
            },
          ],
          answer: 1,
          right: {
            en: 'Yes: quotes, and the same capital letters as in the data.',
            uk: 'Так: лапки і ті самі великі літери, що й у даних.',
          },
          wrong: {
            en: 'Not quite. Text needs quotes and must match exactly.',
            uk: 'Не зовсім. Текст потребує лапок і має збігатися точно.',
          },
        },
      },
      {
        title: { en: 'Where WHERE goes', uk: 'Де стоїть WHERE' },
        text: {
          en: 'WHERE comes right after FROM. If you also sort, ORDER BY comes after WHERE: the database first picks the rows, then puts them in order.',
          uk: 'WHERE стоїть одразу після FROM. Якщо ви ще й сортуєте, ORDER BY іде після WHERE: база даних спершу вибирає рядки, а потім упорядковує їх.',
        },
        example: {
          sql: "SELECT first_name, last_name\nFROM customers\nWHERE city = 'Seattle'\nORDER BY last_name\nLIMIT 3;",
          show: {
            columns: [
              { label: { en: 'Part', uk: 'Частина' }, codeCells: true },
              { label: { en: 'What it says', uk: 'Що вона означає' } },
            ],
            rows: [
              { cells: ['SELECT', { en: 'which columns', uk: 'які колонки' }] },
              { cells: ['FROM', { en: 'from which table', uk: 'з якої таблиці' }] },
              { cells: ['WHERE', { en: 'which rows', uk: 'які рядки' }], highlight: true },
              { cells: ['ORDER BY', { en: 'in what order', uk: 'у якому порядку' }] },
              {
                cells: [
                  'LIMIT',
                  { en: 'how many rows, at most', uk: 'скільки рядків, щонайбільше' },
                ],
              },
            ],
          },
        },
        check: {
          question: {
            en: 'Which query has its parts in the right order?',
            uk: 'У якому запиті частини стоять у правильному порядку?',
          },
          options: [
            {
              label: "SELECT name FROM customers ORDER BY name WHERE city = 'Boston'",
              why: {
                en: 'WHERE must come before ORDER BY: rows are picked first, then sorted.',
                uk: 'WHERE має стояти перед ORDER BY: спершу вибираємо рядки, потім сортуємо.',
              },
            },
            { label: "SELECT name FROM customers WHERE city = 'Boston' ORDER BY name" },
            {
              label: "SELECT name WHERE city = 'Boston' FROM customers",
              why: {
                en: 'FROM comes before WHERE: first say which table, then which of its rows.',
                uk: 'FROM іде перед WHERE: спершу таблиця, а потім які з її рядків.',
              },
            },
          ],
          answer: 1,
          right: {
            en: 'Right: SELECT, FROM, WHERE, ORDER BY.',
            uk: 'Правильно: SELECT, FROM, WHERE, ORDER BY.',
          },
          wrong: {
            en: 'Not quite. The order is SELECT, FROM, WHERE, ORDER BY.',
            uk: 'Не зовсім. Порядок такий: SELECT, FROM, WHERE, ORDER BY.',
          },
        },
      },
    ],
  },

  {
    id: 'l2-lesson-compare',
    title: { en: 'Comparing values', uk: 'Порівнюємо значення' },
    beforeTask: 4,
    steps: [
      {
        title: { en: 'More than equal', uk: 'Не лише «дорівнює»' },
        text: {
          en: 'Besides `=`, WHERE understands the usual comparisons. They work on numbers, text and dates. This query keeps the products that cost $30 or more.',
          uk: 'Окрім `=`, WHERE розуміє звичні порівняння. Вони працюють із числами, текстом і датами. Цей запит залишає товари, що коштують $30 або більше.',
        },
        example: {
          sql: 'SELECT name, price\nFROM products\nWHERE price >= 30;',
          show: {
            columns: [
              { label: { en: 'Sign', uk: 'Знак' }, codeCells: true },
              { label: { en: 'Means', uk: 'Означає' } },
            ],
            rows: [
              { cells: ['=', { en: 'equal to', uk: 'дорівнює' }] },
              {
                cells: [
                  '<>',
                  { en: 'not equal to (!= works too)', uk: 'не дорівнює (!= теж працює)' },
                ],
              },
              { cells: ['<', { en: 'less than', uk: 'менше' }] },
              { cells: ['>', { en: 'greater than', uk: 'більше' }] },
              { cells: ['<=', { en: 'less than or equal to', uk: 'менше або дорівнює' }] },
              {
                cells: ['>=', { en: 'greater than or equal to', uk: 'більше або дорівнює' }],
                highlight: true,
              },
            ],
          },
        },
        check: {
          question: {
            en: 'Which condition finds products that cost less than $10?',
            uk: 'Яка умова знайде товари, дешевші за $10?',
          },
          options: [
            { label: 'price < 10' },
            {
              label: 'price > 10',
              why: {
                en: 'That keeps products that cost more than $10. The sign points the other way.',
                uk: 'Так залишаться товари, дорожчі за $10. Знак має дивитися в інший бік.',
              },
            },
            {
              label: 'price <= 10',
              why: {
                en: 'Close, but that also keeps a product that costs exactly $10.',
                uk: 'Майже, але так залишиться й товар, що коштує рівно $10.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: < means strictly less than.',
            uk: 'Так: < означає строго менше.',
          },
          wrong: {
            en: 'Not quite. Less than $10 is `price < 10`.',
            uk: 'Не зовсім. Дешевші за $10 — це `price < 10`.',
          },
        },
      },
      {
        title: { en: 'Is the edge included?', uk: 'Чи входить межа?' },
        text: {
          en: '`<` and `>` leave the value itself out; `<=` and `>=` keep it. So `price >= 34` includes the Monstera Deliciosa at exactly $34.',
          uk: '`<` і `>` не включають саме значення, а `<=` і `>=` включають. Тож `price >= 34` залишає Monstera Deliciosa, яка коштує рівно $34.',
        },
        example: { sql: 'SELECT name, price\nFROM products\nWHERE price >= 34;', show: 'live' },
        check: {
          question: {
            en: 'Would `WHERE price > 34` still show the Monstera Deliciosa?',
            uk: 'Чи покаже `WHERE price > 34` Monstera Deliciosa?',
          },
          options: [{ label: { en: 'Yes', uk: 'Так' } }, { label: { en: 'No', uk: 'Ні' } }],
          answer: 1,
          right: {
            en: 'Right: $34 isn’t greater than $34, so it drops out.',
            uk: 'Правильно: $34 не більше за $34, тож вона випадає.',
          },
          wrong: {
            en: 'Not quite. $34 isn’t greater than $34, so `>` leaves it out.',
            uk: 'Не зовсім. $34 не більше за $34, тож `>` її не залишає.',
          },
        },
      },
      {
        title: { en: 'Dates compare too', uk: 'Дати теж можна порівнювати' },
        text: {
          en: 'Dates are stored as text like `2026-01-08`: year, month, day. Written this way, earlier dates come before later ones, so comparisons just work. Keep the quotes and the YYYY-MM-DD form. These customers signed up in June 2026 or later.',
          uk: 'Дати зберігаються як текст, наприклад `2026-01-08`: рік, місяць, день. У такому записі ранні дати йдуть перед пізнішими, тож порівняння просто працюють. Не забувайте лапки і формат РРРР-ММ-ДД. Ці клієнти зареєструвалися в червні 2026 року або пізніше.',
        },
        example: {
          sql: "SELECT first_name, signup_date\nFROM customers\nWHERE signup_date >= '2026-06-01';",
          show: 'live',
        },
        check: {
          question: {
            en: 'Which condition finds customers who signed up before 2026?',
            uk: 'Яка умова знайде клієнтів, що зареєструвалися до 2026 року?',
          },
          options: [
            { label: "signup_date < '2026-01-01'" },
            {
              label: "signup_date <= '2026-01-01'",
              why: {
                en: 'That also keeps anyone who signed up on 1 January 2026.',
                uk: 'Так залишаться й ті, хто зареєструвався 1 січня 2026 року.',
              },
            },
            {
              label: "signup_date < '01/01/2026'",
              why: {
                en: 'Our dates are written year first. Text in another format compares wrongly with them.',
                uk: 'Наші дати записані з року. Текст в іншому форматі порівнюється з ними неправильно.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: everything before 1 January 2026.',
            uk: 'Так: усе, що до 1 січня 2026 року.',
          },
          wrong: {
            en: "Not quite. Before 2026 means `< '2026-01-01'`, in YYYY-MM-DD form.",
            uk: "Не зовсім. До 2026 року — це `< '2026-01-01'`, у форматі РРРР-ММ-ДД.",
          },
        },
      },
    ],
  },

  {
    id: 'l2-lesson-and-or',
    title: { en: 'Combining conditions: AND, OR, NOT', uk: 'Поєднуємо умови: AND, OR, NOT' },
    beforeTask: 7,
    steps: [
      {
        title: { en: 'AND: both must be true', uk: 'AND: справджуються обидві' },
        text: {
          en: 'Join two conditions with **AND**, and a row stays only if both are true. These plants are pet-safe **and** happy in low light.',
          uk: 'Поєднайте дві умови через **AND**, і рядок залишиться, лише якщо справджуються обидві. Ці рослини безпечні для тварин **і** добре ростуть при слабкому світлі.',
        },
        example: {
          sql: "SELECT name, light, pet_safe\nFROM products\nWHERE pet_safe = 1 AND light = 'Low';",
          show: 'live',
        },
        check: {
          question: {
            en: 'The Snake Plant needs low light but isn’t pet-safe. Is it in the result?',
            uk: 'Snake Plant любить слабке світло, але небезпечна для тварин. Чи є вона в результаті?',
          },
          options: [{ label: { en: 'Yes', uk: 'Так' } }, { label: { en: 'No', uk: 'Ні' } }],
          answer: 1,
          right: {
            en: 'Right: with AND, one true condition isn’t enough.',
            uk: 'Правильно: з AND однієї умови замало.',
          },
          wrong: {
            en: 'Not quite. With AND, both conditions must be true.',
            uk: 'Не зовсім. З AND мають справджуватися обидві умови.',
          },
        },
      },
      {
        title: { en: 'OR: at least one is true', uk: 'OR: справджується хоча б одна' },
        text: {
          en: 'With **OR**, a row stays if at least one condition is true. A customer can only live in one city, so to get two cities you need OR, not AND.',
          uk: 'З **OR** рядок залишається, якщо справджується хоча б одна умова. Клієнт може жити лише в одному місті, тож щоб отримати два міста, потрібен OR, а не AND.',
        },
        example: {
          sql: "SELECT first_name, city\nFROM customers\nWHERE city = 'Portland' OR city = 'Seattle';",
          show: 'live',
        },
        check: {
          question: {
            en: "What would `WHERE city = 'Portland' AND city = 'Seattle'` return?",
            uk: "Що поверне `WHERE city = 'Portland' AND city = 'Seattle'`?",
          },
          options: [
            {
              label: { en: 'Customers from both cities', uk: 'Клієнтів з обох міст' },
              why: {
                en: 'That’s what OR does. AND asks for one city that is both at once.',
                uk: 'Так працює OR. AND шукає місто, яке є обома одночасно.',
              },
            },
            { label: { en: 'Nobody', uk: 'Нікого' } },
          ],
          answer: 1,
          right: {
            en: 'Yes: no city is Portland and Seattle at the same time.',
            uk: 'Так: жодне місто не є водночас Портлендом і Сіетлом.',
          },
          wrong: {
            en: 'Not quite. With AND, one city would have to be both.',
            uk: 'Не зовсім. З AND одне місто мало б бути обома.',
          },
        },
      },
      {
        title: { en: 'NOT turns a condition around', uk: 'NOT перевертає умову' },
        text: {
          en: "Put **NOT** in front of a condition to keep the rows where it’s false. `NOT category = 'Plants'` means the same as `category <> 'Plants'`: everything except plants.",
          uk: "Поставте **NOT** перед умовою, щоб залишити рядки, для яких вона не справджується. `NOT category = 'Plants'` означає те саме, що й `category <> 'Plants'`: усе, крім рослин.",
        },
        example: {
          sql: "SELECT name, category\nFROM products\nWHERE NOT category = 'Plants';",
          show: 'live',
        },
        check: {
          question: {
            en: 'Which condition keeps every customer outside Canada?',
            uk: 'Яка умова залишить усіх клієнтів не з Канади?',
          },
          options: [
            { label: "NOT country = 'Canada'" },
            {
              label: "country = NOT 'Canada'",
              why: {
                en: 'NOT goes in front of the whole condition, not in front of the value.',
                uk: 'NOT ставиться перед усією умовою, а не перед значенням.',
              },
            },
            {
              label: "country = 'Canada'",
              why: {
                en: 'That keeps only the Canadians, the opposite of what we want.',
                uk: 'Так залишаться лише канадці — протилежне до потрібного.',
              },
            },
          ],
          answer: 0,
          right: {
            en: "Yes. `country <> 'Canada'` would work too.",
            uk: "Так. `country <> 'Canada'` теж спрацює.",
          },
          wrong: {
            en: 'Not quite. Put NOT in front of the whole condition.',
            uk: 'Не зовсім. Поставте NOT перед усією умовою.',
          },
        },
      },
      {
        title: { en: 'AND goes before OR', uk: 'AND виконується раніше за OR' },
        text: {
          en: "When AND and OR meet, AND is worked out first, like × before + in maths. So `country = 'Canada' AND source = 'Instagram' OR source = 'Google'` means (Canada and Instagram) or Google, and Google customers from the USA get in. Brackets make OR go first, as in the query here.",
          uk: "Коли трапляються AND і OR разом, спершу виконується AND, як множення перед додаванням у математиці. Тож `country = 'Canada' AND source = 'Instagram' OR source = 'Google'` означає (Канада і Instagram) або Google, і до результату потрапляють клієнти з Google зі США. Дужки змушують OR виконатися першим, як у цьому запиті.",
        },
        example: {
          sql: "SELECT first_name, country, source\nFROM customers\nWHERE country = 'Canada'\n  AND (source = 'Instagram' OR source = 'Google');",
          show: {
            columns: [
              { label: 'country', code: true },
              { label: 'source', code: true },
              { label: { en: 'Without brackets', uk: 'Без дужок' } },
              { label: { en: 'With brackets', uk: 'З дужками' } },
            ],
            rows: [
              { cells: ['Canada', 'Instagram', yes, yes] },
              { cells: ['Canada', 'Google', yes, yes] },
              { cells: ['USA', 'Google', yes, no], highlight: true },
              { cells: ['USA', 'Instagram', no, no] },
            ],
          },
        },
        check: {
          question: {
            en: 'Which means the same as `a AND b OR c`?',
            uk: 'Що означає те саме, що й `a AND b OR c`?',
          },
          options: [
            { label: '(a AND b) OR c' },
            {
              label: 'a AND (b OR c)',
              why: {
                en: 'That’s what the brackets in the example do. Without them, AND goes first.',
                uk: 'Саме це роблять дужки в прикладі. Без них першим виконується AND.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right. When in doubt, add brackets: they make your meaning clear.',
            uk: 'Правильно. Якщо сумніваєтеся, додайте дужки: вони роблять зміст зрозумілим.',
          },
          wrong: {
            en: 'Not quite. AND is worked out first, so it’s `(a AND b) OR c`.',
            uk: 'Не зовсім. AND виконується першим, тож це `(a AND b) OR c`.',
          },
        },
      },
    ],
  },

  {
    id: 'l2-lesson-in-between',
    title: { en: 'Shortcuts: IN and BETWEEN', uk: 'Скорочення: IN і BETWEEN' },
    beforeTask: 13,
    steps: [
      {
        title: { en: 'IN: one of a list', uk: 'IN: одне зі списку' },
        text: {
          en: "Instead of a chain of ORs, list the values in brackets after **IN**. `city IN ('Toronto', 'Montreal', 'Ottawa')` keeps customers from any of the three cities.",
          uk: "Замість ланцюжка OR перелічіть значення в дужках після **IN**. `city IN ('Toronto', 'Montreal', 'Ottawa')` залишає клієнтів із будь-якого з трьох міст.",
        },
        example: {
          sql: "SELECT first_name, city\nFROM customers\nWHERE city IN ('Toronto', 'Montreal', 'Ottawa');",
          show: 'live',
        },
        check: {
          question: {
            en: "Which means the same as `city IN ('Boston', 'Austin')`?",
            uk: "Що означає те саме, що й `city IN ('Boston', 'Austin')`?",
          },
          options: [
            { label: "city = 'Boston' OR city = 'Austin'" },
            {
              label: "city = 'Boston' AND city = 'Austin'",
              why: {
                en: 'One city can’t be both at once, so AND finds nobody. IN works like OR.',
                uk: 'Одне місто не може бути обома одразу, тож AND нікого не знайде. IN працює як OR.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: IN is a short way to write several ORs on one column.',
            uk: 'Так: IN — це короткий запис кількох OR для однієї колонки.',
          },
          wrong: {
            en: 'Not quite. IN works like OR.',
            uk: 'Не зовсім. IN працює як OR.',
          },
        },
      },
      {
        title: { en: 'BETWEEN: a range, edges included', uk: 'BETWEEN: діапазон разом із межами' },
        text: {
          en: '**BETWEEN** low **AND** high keeps values in a range, and both edges count. `price BETWEEN 9 AND 12` is the same as `price >= 9 AND price <= 12`, so the $12 Potting Mix is in.',
          uk: '**BETWEEN** нижня межа **AND** верхня межа залишає значення в діапазоні, і обидві межі входять. `price BETWEEN 9 AND 12` — те саме, що `price >= 9 AND price <= 12`, тож Potting Mix за $12 потрапляє в результат.',
        },
        example: {
          sql: 'SELECT name, price\nFROM products\nWHERE price BETWEEN 9 AND 12;',
          show: 'live',
        },
        check: {
          question: {
            en: 'Does `price BETWEEN 9 AND 12` keep a product that costs exactly $9?',
            uk: 'Чи залишить `price BETWEEN 9 AND 12` товар, що коштує рівно $9?',
          },
          options: [{ label: { en: 'Yes', uk: 'Так' } }, { label: { en: 'No', uk: 'Ні' } }],
          answer: 0,
          right: {
            en: 'Yes: both edges are included.',
            uk: 'Так: обидві межі входять.',
          },
          wrong: {
            en: 'Not quite. BETWEEN includes both edges, $9 and $12.',
            uk: 'Не зовсім. BETWEEN включає обидві межі, $9 і $12.',
          },
        },
      },
      {
        title: { en: 'BETWEEN with dates, and NOT', uk: 'BETWEEN із датами і NOT' },
        text: {
          en: 'BETWEEN works on dates too. These customers signed up in April 2026. Both shortcuts can be turned around: `NOT IN (…)` and `NOT BETWEEN … AND …`.',
          uk: 'BETWEEN працює і з датами. Ці клієнти зареєструвалися у квітні 2026 року. Обидва скорочення можна перевернути: `NOT IN (…)` і `NOT BETWEEN … AND …`.',
        },
        example: {
          sql: "SELECT first_name, signup_date\nFROM customers\nWHERE signup_date BETWEEN '2026-04-01' AND '2026-04-30';",
          show: 'live',
        },
        check: {
          question: {
            en: 'Which finds customers who signed up in March 2026?',
            uk: 'Яка умова знайде клієнтів, що зареєструвалися в березні 2026 року?',
          },
          options: [
            { label: "signup_date BETWEEN '2026-03-01' AND '2026-03-31'" },
            {
              label: "signup_date BETWEEN '2026-03-01' AND '2026-04-01'",
              why: {
                en: 'The end is included, so this also keeps anyone who signed up on 1 April.',
                uk: 'Кінець входить, тож так залишаться й ті, хто зареєструвався 1 квітня.',
              },
            },
            {
              label: "signup_date = '2026-03'",
              why: {
                en: 'Every date has a day too, so no date equals just a month.',
                uk: 'У кожній даті є ще й день, тож жодна дата не дорівнює просто місяцю.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: from the 1st to the 31st, both included.',
            uk: 'Так: з 1-го по 31-ше, обидва дні включно.',
          },
          wrong: {
            en: 'Not quite. March runs from the 1st to the 31st, both included.',
            uk: 'Не зовсім. Березень триває з 1-го по 31-ше, обидва дні включно.',
          },
        },
      },
    ],
  },

  {
    id: 'l2-lesson-like',
    title: { en: 'Patterns with LIKE', uk: 'Шаблони з LIKE' },
    beforeTask: 16,
    steps: [
      {
        title: { en: '% stands for any text', uk: '% означає будь-який текст' },
        text: {
          en: "**LIKE** compares text with a pattern. `%` stands for any text, even none. So `'%@yahoo.com'` means “ends with @yahoo.com”.",
          uk: "**LIKE** порівнює текст із шаблоном. `%` означає будь-який текст, навіть порожній. Тож `'%@yahoo.com'` означає «закінчується на @yahoo.com».",
        },
        example: {
          sql: "SELECT first_name, email\nFROM customers\nWHERE email LIKE '%@yahoo.com';",
          show: 'live',
        },
        check: {
          question: {
            en: 'Which pattern finds product names that end with “Plant”?',
            uk: 'Який шаблон знайде назви товарів, що закінчуються на «Plant»?',
          },
          options: [
            { label: "'%Plant'" },
            {
              label: "'Plant%'",
              why: {
                en: 'That means “starts with Plant”, like Plant Mister.',
                uk: 'Це означає «починається з Plant», як Plant Mister.',
              },
            },
            {
              label: "'%Plant%'",
              why: {
                en: 'That finds Plant anywhere in the name, so Plant Mister and Liquid Plant Food get in too.',
                uk: 'Так знайдеться Plant у будь-якому місці назви, тож потраплять і Plant Mister, і Liquid Plant Food.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: any text first, then Plant at the very end.',
            uk: 'Так: спершу будь-який текст, а в самому кінці Plant.',
          },
          wrong: {
            en: 'Not quite. Put % before Plant and nothing after it.',
            uk: 'Не зовсім. Поставте % перед Plant і нічого після нього.',
          },
        },
      },
      {
        title: { en: '_ stands for one character', uk: '_ означає один символ' },
        text: {
          en: "An underscore `_` stands for exactly one character. `'Terracotta Pot, _ in'` matches the 6-inch pot but not the 10-inch one, because 10 has two characters.",
          uk: "Підкреслення `_` означає рівно один символ. `'Terracotta Pot, _ in'` збігається з горщиком на 6 дюймів, але не з 10-дюймовим, бо в 10 два символи.",
        },
        example: {
          sql: "SELECT name\nFROM products\nWHERE name LIKE 'Terracotta Pot, _ in';",
          show: 'live',
        },
        check: {
          question: {
            en: "Which name matches `'Pea_e Lily'`?",
            uk: "Яка назва збігається з `'Pea_e Lily'`?",
          },
          options: [
            { label: 'Peace Lily' },
            {
              label: 'Pea Lily',
              why: {
                en: '_ needs exactly one character, and here there is none.',
                uk: '_ вимагає рівно одного символу, а тут його немає.',
              },
            },
            {
              label: 'Peaceful Lily',
              why: {
                en: '_ is one character, not several. For any text, use %.',
                uk: '_ — це один символ, а не кілька. Для будь-якого тексту є %.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: the _ stands for the c.',
            uk: 'Так: _ замінює літеру c.',
          },
          wrong: {
            en: 'Not quite. _ stands for exactly one character.',
            uk: 'Не зовсім. _ означає рівно один символ.',
          },
        },
      },
      {
        title: { en: 'Capital letters', uk: 'Великі літери' },
        text: {
          en: "In SQLite, LIKE ignores the difference between capital and small English letters, so `'%fern%'` finds the Boston Fern. `=` doesn’t ignore it. Some databases, such as PostgreSQL, treat capitals differently, so check when you move to one.",
          uk: "У SQLite LIKE не розрізняє великі й малі англійські літери, тож `'%fern%'` знаходить Boston Fern. А `=` розрізняє. Деякі бази даних, як-от PostgreSQL, поводяться з великими літерами інакше, тож перевіряйте, коли перейдете на іншу.",
        },
        example: {
          sql: "SELECT name\nFROM products\nWHERE name LIKE '%fern%';",
          show: 'live',
        },
        check: {
          question: {
            en: "Will `WHERE name LIKE 'echeveria'` find the Echeveria?",
            uk: "Чи знайде `WHERE name LIKE 'echeveria'` товар Echeveria?",
          },
          options: [
            { label: { en: 'Yes', uk: 'Так' } },
            {
              label: { en: 'No, the pattern has no %', uk: 'Ні, у шаблоні немає %' },
              why: {
                en: 'A pattern without % or _ simply has to match the whole text, and in SQLite capitals don’t matter.',
                uk: 'Шаблон без % і _ просто має збігтися з усім текстом, а в SQLite великі літери не важливі.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: the whole name matches, and capitals don’t matter for LIKE in SQLite.',
            uk: 'Так: уся назва збігається, а великі літери для LIKE у SQLite не важливі.',
          },
          wrong: {
            en: 'Not quite. Without % it must match the whole name, and it does.',
            uk: 'Не зовсім. Без % шаблон має збігтися з усією назвою, і він збігається.',
          },
        },
      },
    ],
  },

  {
    id: 'l2-lesson-null',
    title: { en: 'Empty values: NULL', uk: 'Порожні значення: NULL' },
    beforeTask: 18,
    steps: [
      {
        title: { en: 'NULL means no value', uk: 'NULL означає «значення немає»' },
        text: {
          en: 'Some customers didn’t tell us their city or how they found us. Those cells hold **NULL**: not an empty text, not zero, but no value at all. Look at Ava’s source.',
          uk: 'Деякі клієнти не сказали нам свого міста чи того, як про нас дізналися. У цих клітинках **NULL**: не порожній текст і не нуль, а відсутність значення взагалі. Подивіться на source в Ava.',
        },
        example: {
          sql: 'SELECT first_name, city, source\nFROM customers\nLIMIT 12;',
          show: 'live',
          rows: 12,
        },
        check: {
          question: {
            en: 'What does NULL in `source` tell you?',
            uk: 'Що означає NULL у колонці `source`?',
          },
          options: [
            {
              label: {
                en: 'We don’t know how they found us',
                uk: 'Ми не знаємо, як клієнт про нас дізнався',
              },
            },
            {
              label: {
                en: 'They came from a place called NULL',
                uk: 'Клієнт прийшов із місця під назвою NULL',
              },
              why: {
                en: 'NULL isn’t a value someone typed. It marks that there is no value.',
                uk: 'NULL — це не значення, яке хтось увів. Він позначає, що значення немає.',
              },
            },
            {
              label: { en: 'The source is 0', uk: 'Джерело дорівнює 0' },
              why: {
                en: 'Zero is a value. NULL means nothing was recorded.',
                uk: 'Нуль — це значення. NULL означає, що нічого не записано.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right: the value is missing.',
            uk: 'Правильно: значення бракує.',
          },
          wrong: {
            en: 'Not quite. NULL means the value is missing.',
            uk: 'Не зовсім. NULL означає, що значення бракує.',
          },
        },
      },
      {
        title: { en: 'Use IS NULL, not = NULL', uk: 'IS NULL, а не = NULL' },
        text: {
          en: 'Comparing anything with NULL, even `= NULL`, gives neither true nor false but “unknown”, and WHERE keeps only rows where the condition is true. So `= NULL` finds nobody. Write **IS NULL** instead.',
          uk: 'Порівняння будь-чого з NULL, навіть `= NULL`, дає не «так» і не «ні», а «невідомо», а WHERE залишає лише рядки, де умова справджується. Тож `= NULL` нікого не знайде. Пишіть **IS NULL**.',
        },
        example: {
          sql: 'SELECT first_name, last_name, source\nFROM customers\nWHERE source IS NULL;',
          show: 'live',
        },
        check: {
          question: {
            en: 'How many rows does `WHERE source = NULL` return?',
            uk: 'Скільки рядків поверне `WHERE source = NULL`?',
          },
          options: [{ label: '0' }, { label: '9' }, { label: '80' }],
          answer: 0,
          right: {
            en: 'Yes, none: the comparison is never true.',
            uk: 'Так, жодного: порівняння ніколи не справджується.',
          },
          wrong: {
            en: 'Not quite. `= NULL` is never true, so it returns no rows.',
            uk: 'Не зовсім. `= NULL` ніколи не справджується, тож рядків не буде.',
          },
        },
      },
      {
        title: {
          en: 'IS NOT NULL, and rows that slip away',
          uk: 'IS NOT NULL і рядки, що зникають',
        },
        text: {
          en: "**IS NOT NULL** keeps rows that have a value. Watch out for the opposite trap: `source <> 'Google'` also drops the 9 customers with no source, because comparing NULL is never true. This query returns 51 rows, not the 60 you might expect (80 customers minus 20 from Google).",
          uk: "**IS NOT NULL** залишає рядки, де значення є. Остерігайтеся протилежної пастки: `source <> 'Google'` відкидає й 9 клієнтів без джерела, бо порівняння з NULL ніколи не справджується. Цей запит повертає 51 рядок, а не 60, як можна було б очікувати (80 клієнтів мінус 20 із Google).",
        },
        example: {
          sql: "SELECT first_name, source\nFROM customers\nWHERE source <> 'Google';",
          show: 'live',
        },
        check: {
          question: {
            en: "Which customers does `WHERE source <> 'Google'` return?",
            uk: "Кого поверне `WHERE source <> 'Google'`?",
          },
          options: [
            {
              label: {
                en: 'Everyone except Google customers',
                uk: 'Усіх, крім клієнтів із Google',
              },
              why: {
                en: 'Customers with no source are lost too: for them the comparison is unknown, not true.',
                uk: 'Клієнти без джерела теж зникають: для них порівняння дає «невідомо», а не «так».',
              },
            },
            {
              label: {
                en: 'Customers with a source other than Google',
                uk: 'Клієнтів, у яких джерело є і це не Google',
              },
            },
          ],
          answer: 1,
          right: {
            en: 'Right. To keep the unknowns too, add `OR source IS NULL`.',
            uk: 'Правильно. Щоб залишити й невідомих, додайте `OR source IS NULL`.',
          },
          wrong: {
            en: 'Not quite. Rows where source is NULL are left out too.',
            uk: 'Не зовсім. Рядки, де source дорівнює NULL, теж відкидаються.',
          },
        },
      },
    ],
  },
]
