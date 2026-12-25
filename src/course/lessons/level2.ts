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
        title: {
          en: 'Meet the people who buy from us: the new customers table',
          uk: 'Знайомтеся з нашими покупцями: нова таблиця customers',
        },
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
          en: 'So far, every query returned every row of the table. Usually you need only some of them: customers from one country, or products of one kind. **WHERE** adds a condition after FROM. SQL checks it for each row, and only the rows where it’s true stay in the result.',
          uk: 'Досі кожен запит повертав усі рядки таблиці. Зазвичай потрібна лише частина: клієнти з однієї країни чи товари одного виду. **WHERE** додає умову після FROM. SQL перевіряє її для кожного рядка, і в результаті залишаються лише рядки, для яких вона справджується.',
        },
        syntax: {
          form: {
            en: 'SELECT column\nFROM table_name\nWHERE condition;',
            uk: 'SELECT колонка\nFROM таблиця\nWHERE умова;',
          },
          parts: [
            {
              name: { en: 'WHERE condition', uk: 'WHERE умова' },
              about: {
                en: 'A check that is true or false for each row. The simplest one is `column = value`.',
                uk: 'Перевірка, яка для кожного рядка або справджується, або ні. Найпростіша — `колонка = значення`.',
              },
            },
          ],
        },
        example: {
          lead: {
            en: 'Only the rows with Canada in `country` are left:',
            uk: 'Залишилися лише рядки, де в `country` стоїть Canada:',
          },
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
          en: "How you write a value depends on its kind. Text goes in single quotes, like `'Canada'`, so SQL knows it’s a value and not the name of a column. It must match exactly, capital letters included: `'canada'` finds nobody. Numbers need no quotes.",
          uk: "Те, як записати значення, залежить від його типу. Текст пишемо в одинарних лапках, як `'Canada'`, щоб SQL знав, що це значення, а не назва колонки. Він має збігатися точно, з великими літерами включно: `'canada'` нікого не знайде. Числам лапки не потрібні.",
        },
        example: {
          lead: {
            en: 'A number, so no quotes. These products have nothing left in stock:',
            uk: 'Тут число, тож лапок немає. Цих товарів зовсім не лишилося на складі:',
          },
          sql: 'SELECT name, stock\nFROM products\nWHERE stock = 0;',
          show: 'live',
        },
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
          en: 'WHERE has its own place in the order you learned in Level 1: right after FROM, and before ORDER BY and LIMIT. It makes sense if you think about the work: the database first picks the rows, then puts them in order, and only then cuts the list.',
          uk: 'WHERE має власне місце в порядку, який ви вивчили на рівні 1: одразу після FROM і перед ORDER BY та LIMIT. Це логічно, якщо подумати про саму роботу: база даних спершу вибирає рядки, потім упорядковує їх і лише тоді обрізає список.',
        },
        example: {
          lead: {
            en: 'The first three Seattle customers by last name. Each part has its place:',
            uk: 'Перші три клієнти із Сіетла за прізвищем. Кожна частина на своєму місці:',
          },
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
              label:
                "SELECT first_name FROM customers ORDER BY first_name WHERE city = 'Boston' LIMIT 3",
              why: {
                en: 'WHERE must come before ORDER BY: rows are picked first, then sorted.',
                uk: 'WHERE має стояти перед ORDER BY: спершу вибираємо рядки, потім сортуємо.',
              },
            },
            {
              label:
                "SELECT first_name FROM customers WHERE city = 'Boston' ORDER BY first_name LIMIT 3",
            },
            {
              label:
                "SELECT first_name FROM customers WHERE city = 'Boston' LIMIT 3 ORDER BY first_name",
              why: {
                en: 'LIMIT always comes last: first sort all the rows, then cut the list.',
                uk: 'LIMIT завжди останній: спершу відсортуйте всі рядки, а потім обріжте список.',
              },
            },
          ],
          answer: 1,
          right: {
            en: 'Right: SELECT, FROM, WHERE, ORDER BY, LIMIT.',
            uk: 'Правильно: SELECT, FROM, WHERE, ORDER BY, LIMIT.',
          },
          wrong: {
            en: 'Not quite. The order is SELECT, FROM, WHERE, ORDER BY, LIMIT.',
            uk: 'Не зовсім. Порядок такий: SELECT, FROM, WHERE, ORDER BY, LIMIT.',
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
        title: {
          en: 'Comparing values in WHERE: less than, greater than and more',
          uk: 'Порівнюємо значення у WHERE: менше, більше та інші',
        },
        text: {
          en: 'The equals sign finds exact matches. But many questions are about more or less: cheaper than $10, at least 5 in stock, signed up after June. For those, WHERE understands the usual comparison signs. They go between the column and the value, and work on numbers, text and dates.',
          uk: 'Знак «дорівнює» знаходить точні збіги. Але багато питань — про «більше» чи «менше»: дешевше за $10, щонайменше 5 на складі, зареєструвалися після червня. Для них WHERE розуміє звичні знаки порівняння. Їх ставлять між колонкою і значенням, і вони працюють із числами, текстом і датами.',
        },
        syntax: {
          form: { en: 'column sign value', uk: 'колонка знак значення' },
          parts: [
            {
              name: { en: 'column', uk: 'колонка' },
              about: { en: 'The column to check.', uk: 'Колонка, яку перевіряємо.' },
            },
            {
              name: { en: 'sign', uk: 'знак' },
              about: {
                en: 'One of the six signs in the table below.',
                uk: 'Один із шести знаків із таблиці нижче.',
              },
            },
            {
              name: { en: 'value', uk: 'значення' },
              about: {
                en: 'What to compare it with: a number, or a text or date in single quotes.',
                uk: 'З чим порівнюємо: число або текст чи дата в одинарних лапках.',
              },
            },
          ],
        },
        example: {
          lead: {
            en: 'This query keeps the products that cost $30 or more:',
            uk: 'Цей запит залишає товари, що коштують $30 або більше:',
          },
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
          en: 'Watch the edge of a range: should the value itself be in or out? `<` and `>` leave it out; `<=` and `>=` keep it. The words of a question tell you which one you need. “More than $34” leaves $34 out, while “$34 or more” and “at least $34” keep it.',
          uk: 'Зважайте на межу діапазону: саме значення входить чи ні? `<` і `>` його не включають, а `<=` і `>=` включають. Який знак потрібен, підкажуть слова в питанні. «Дорожче за $34» не включає $34, а «$34 або більше» і «щонайменше $34» — включає.',
        },
        example: {
          lead: {
            en: '`>=` keeps the Monstera Deliciosa, which costs exactly $34:',
            uk: '`>=` залишає Monstera Deliciosa, яка коштує рівно $34:',
          },
          sql: 'SELECT name, price\nFROM products\nWHERE price >= 34;',
          show: 'live',
        },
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
          en: 'Dates are stored as text like `2026-01-08`: year, month, day. Written this way, earlier dates come before later ones, so comparisons just work: “before” is `<`, and “since” is `>=`. Keep the single quotes and the YYYY-MM-DD form.',
          uk: 'Дати зберігаються як текст, наприклад `2026-01-08`: рік, місяць, день. У такому записі ранні дати йдуть перед пізнішими, тож порівняння просто працюють: «до» — це `<`, а «починаючи з» — `>=`. Не забувайте одинарні лапки і формат РРРР-ММ-ДД.',
        },
        example: {
          lead: {
            en: 'These customers signed up in June 2026 or later:',
            uk: 'Ці клієнти зареєструвалися в червні 2026 року або пізніше:',
          },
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
        title: {
          en: 'Several conditions at once: AND needs both to be true',
          uk: 'Кілька умов одночасно: з AND мають справджуватися обидві',
        },
        text: {
          en: 'Real questions often have two parts: plants that are pet-safe **and** happy in low light. Join two conditions with **AND**, and a row stays only if both are true. You can chain more of them with another AND.',
          uk: 'Справжні питання часто мають дві частини: рослини, які безпечні для тварин **і** добре ростуть при слабкому світлі. Поєднайте дві умови через **AND**, і рядок залишиться, лише якщо справджуються обидві. Ще одну умову можна додати через ще один AND.',
        },
        syntax: {
          form: { en: 'WHERE condition AND another_condition', uk: 'WHERE умова AND інша_умова' },
          parts: [
            {
              name: { en: 'condition', uk: 'умова' },
              about: {
                en: 'A complete check of its own, with a column, a sign and a value.',
                uk: 'Повноцінна перевірка: колонка, знак і значення.',
              },
            },
            {
              name: { en: 'another_condition', uk: 'інша_умова' },
              about: {
                en: 'Another complete check. Write the column again, even if it’s the same one.',
                uk: 'Ще одна повноцінна перевірка. Колонку треба написати знову, навіть якщо вона та сама.',
              },
            },
          ],
        },
        example: {
          lead: {
            en: 'These plants are pet-safe and happy in low light:',
            uk: 'Ці рослини безпечні для тварин і добре ростуть при слабкому світлі:',
          },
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
          en: 'With **OR**, a row stays if at least one of the conditions is true.\n\nBe careful with everyday language. We say “customers in Portland **and** Seattle”, but no single customer lives in both. SQL checks one row at a time, so what you need is: the city is Portland **or** the city is Seattle.',
          uk: 'З **OR** рядок залишається, якщо справджується хоча б одна з умов.\n\nОбережно з повсякденною мовою. Ми кажемо «клієнти з Портленда **і** Сіетла», але жоден клієнт не живе в обох містах. SQL перевіряє по одному рядку, тож потрібно: місто — Портленд **або** місто — Сіетл.',
        },
        syntax: {
          form: { en: 'WHERE condition OR another_condition', uk: 'WHERE умова OR інша_умова' },
          parts: [
            {
              name: { en: 'condition', uk: 'умова' },
              about: {
                en: "A complete check, like `city = 'Portland'`.",
                uk: "Повноцінна перевірка, наприклад `city = 'Portland'`.",
              },
            },
            {
              name: { en: 'another_condition', uk: 'інша_умова' },
              about: {
                en: "Another complete check. `city = 'Portland' OR 'Seattle'` doesn’t work: repeat the column.",
                uk: "Ще одна повноцінна перевірка. `city = 'Portland' OR 'Seattle'` не спрацює: повторіть колонку.",
              },
            },
          ],
        },
        example: {
          lead: { en: 'Everyone from either city:', uk: 'Усі з обох міст:' },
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
          en: "Sometimes it’s easier to say what you **don’t** want. Put **NOT** in front of a condition to keep the rows where it’s false. `NOT category = 'Plants'` means the same as `category <> 'Plants'`: everything except plants.",
          uk: "Іноді простіше сказати, чого ви **не** хочете. Поставте **NOT** перед умовою, щоб залишити рядки, для яких вона не справджується. `NOT category = 'Plants'` означає те саме, що й `category <> 'Plants'`: усе, крім рослин.",
        },
        syntax: {
          form: { en: 'WHERE NOT condition', uk: 'WHERE NOT умова' },
          parts: [
            {
              name: 'NOT',
              about: {
                en: 'Turns the condition around: true becomes false, and false becomes true.',
                uk: 'Перевертає умову: «справджується» стає «не справджується», і навпаки.',
              },
            },
            {
              name: { en: 'condition', uk: 'умова' },
              about: {
                en: 'The check to turn around. NOT goes before all of it.',
                uk: 'Перевірка, яку перевертаємо. NOT стоїть перед нею всією.',
              },
            },
          ],
        },
        example: {
          lead: {
            en: 'Everything we sell except plants:',
            uk: 'Усе, що ми продаємо, крім рослин:',
          },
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
          en: "When AND and OR meet in one query, AND is worked out first, like × before + in maths. So `country = 'Canada' AND source = 'Instagram' OR source = 'Google'` means “(from Canada and Instagram), or from Google”, and Google customers from the USA get in too. Put **brackets** around the part that should go first. When in doubt, add them: they never hurt.",
          uk: "Коли AND і OR трапляються в одному запиті, спершу виконується AND, як множення перед додаванням у математиці. Тож `country = 'Canada' AND source = 'Instagram' OR source = 'Google'` означає «(з Канади та Instagram) або з Google», і до результату потрапляють ще й клієнти з Google зі США. Візьміть у **дужки** ту частину, яка має виконатися першою. Якщо сумніваєтеся, додайте їх: зайвими вони не будуть.",
        },
        example: {
          lead: {
            en: 'We want Canadian customers from either source, so OR goes in brackets. The table compares both versions:',
            uk: 'Нам потрібні канадські клієнти з будь-якого з двох джерел, тож OR — у дужках. Таблиця порівнює обидва варіанти:',
          },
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
        title: {
          en: 'A shorter way to check many values: IN and a list',
          uk: 'Як коротко перевірити багато значень: IN і список',
        },
        text: {
          en: 'To find customers from three cities, you could write three conditions with OR between them. **IN** says the same thing in one: list the values in brackets, and a row stays if the column matches any of them.',
          uk: 'Щоб знайти клієнтів із трьох міст, можна написати три умови через OR. **IN** каже те саме однією: перелічіть значення в дужках, і рядок залишиться, якщо колонка збігається з будь-яким із них.',
        },
        syntax: {
          form: {
            en: 'column IN (value, another_value)',
            uk: 'колонка IN (значення, інше_значення)',
          },
          parts: [
            {
              name: { en: 'column', uk: 'колонка' },
              about: { en: 'The column to check.', uk: 'Колонка, яку перевіряємо.' },
            },
            {
              name: { en: 'value', uk: 'значення' },
              about: {
                en: 'One allowed value. Text goes in single quotes.',
                uk: 'Одне дозволене значення. Текст — в одинарних лапках.',
              },
            },
            {
              name: { en: 'another_value', uk: 'інше_значення' },
              about: {
                en: 'More allowed values, as many as you like, with a comma between them.',
                uk: 'Ще дозволені значення, скільки завгодно, через кому.',
              },
              optional: true,
            },
          ],
        },
        example: {
          lead: {
            en: 'Customers from any of three cities:',
            uk: 'Клієнти з будь-якого з трьох міст:',
          },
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
          en: '**BETWEEN** keeps the values in a range, from a low one to a high one, and **both edges count**. `price BETWEEN 9 AND 12` is the same as `price >= 9 AND price <= 12`. The AND here belongs to BETWEEN: it stands between the two edges.',
          uk: '**BETWEEN** залишає значення в діапазоні від нижньої межі до верхньої, і **обидві межі входять**. `price BETWEEN 9 AND 12` — те саме, що `price >= 9 AND price <= 12`. Тут AND належить до BETWEEN: він стоїть між двома межами.',
        },
        syntax: {
          form: {
            en: 'column BETWEEN low AND high',
            uk: 'колонка BETWEEN нижня_межа AND верхня_межа',
          },
          parts: [
            {
              name: { en: 'column', uk: 'колонка' },
              about: { en: 'The column to check.', uk: 'Колонка, яку перевіряємо.' },
            },
            {
              name: { en: 'low', uk: 'нижня_межа' },
              about: {
                en: 'The smallest value to keep. Always write it first: the other way round, you get nothing.',
                uk: 'Найменше значення, яке залишаємо. Його завжди пишуть першим: навпаки ви не отримаєте нічого.',
              },
            },
            {
              name: { en: 'high', uk: 'верхня_межа' },
              about: { en: 'The largest value to keep.', uk: 'Найбільше значення, яке залишаємо.' },
            },
          ],
        },
        example: {
          lead: {
            en: 'The $12 Potting Mix is in, because the edges count:',
            uk: 'Potting Mix за $12 потрапляє в результат, бо межі входять:',
          },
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
          en: 'BETWEEN works on dates too, and it’s perfect for “in April” or “in the first quarter”: give it the first and the last day. Both shortcuts can be turned around with NOT: `NOT IN (…)` keeps everything outside the list, and `NOT BETWEEN … AND …` everything outside the range.',
          uk: 'BETWEEN працює і з датами та чудово підходить для «у квітні» чи «у першому кварталі»: вкажіть перший і останній день. Обидва скорочення можна перевернути через NOT: `NOT IN (…)` залишає все поза списком, а `NOT BETWEEN … AND …` — усе поза діапазоном.',
        },
        example: {
          lead: {
            en: 'Everyone who signed up in April 2026:',
            uk: 'Усі, хто зареєструвався у квітні 2026 року:',
          },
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
        title: {
          en: 'Advanced text filtering with LIKE: % stands for any text',
          uk: 'Розширений пошук у тексті з LIKE: % означає будь-який текст',
        },
        text: {
          en: 'So far, you could only find a text if you knew all of it: `=` needs an exact match. **LIKE** is more flexible. It compares a text with a **pattern**: you write the part you know and put a percent sign `%` where anything may stand. `%` means any text of any length, even none at all.',
          uk: 'Досі ви могли знайти текст, лише якщо знали його повністю: `=` потребує точного збігу. **LIKE** гнучкіший. Він порівнює текст із **шаблоном**: ви пишете ту частину, яку знаєте, а там, де може стояти будь-що, ставите знак відсотка `%`. `%` означає будь-який текст будь-якої довжини, навіть порожній.',
        },
        syntax: {
          form: { en: "column LIKE 'pattern'", uk: "колонка LIKE 'шаблон'" },
          parts: [
            {
              name: { en: 'column', uk: 'колонка' },
              about: {
                en: 'The text column to search in.',
                uk: 'Текстова колонка, у якій шукаємо.',
              },
            },
            {
              name: { en: "'pattern'", uk: "'шаблон'" },
              about: {
                en: 'The part you know, with `%` in place of any text, all in single quotes.',
                uk: 'Частина, яку ви знаєте, з `%` замість будь-якого тексту, усе в одинарних лапках.',
              },
            },
          ],
        },
        example: {
          lead: {
            en: "`'%@yahoo.com'` means “anything, and then @yahoo.com”, so we get everyone with a Yahoo address:",
            uk: "`'%@yahoo.com'` означає «будь-що, а потім @yahoo.com», тож отримуємо всіх з адресою Yahoo:",
          },
          sql: "SELECT first_name, email\nFROM customers\nWHERE email LIKE '%@yahoo.com';",
          show: 'live',
        },
        check: {
          question: {
            en: "What does `%` stand for in `'%@yahoo.com'`?",
            uk: "Що означає `%` у `'%@yahoo.com'`?",
          },
          options: [
            { label: { en: 'Any text before @yahoo.com', uk: 'Будь-який текст перед @yahoo.com' } },
            {
              label: { en: 'Exactly one letter', uk: 'Рівно одну літеру' },
              why: {
                en: 'It can be any number of letters, or none. The next steps show a sign for exactly one.',
                uk: 'Це може бути скільки завгодно літер або жодної. Знак для рівно однієї буде далі.',
              },
            },
            {
              label: { en: 'A percentage', uk: 'Відсоток' },
              why: {
                en: 'Not here: inside a LIKE pattern, % is a stand-in for text.',
                uk: 'Не тут: у шаблоні LIKE знак % заміняє текст.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: whatever stands before @yahoo.com, the address matches.',
            uk: 'Так: хоч би що стояло перед @yahoo.com, адреса підходить.',
          },
          wrong: {
            en: 'Not quite. % stands for any text.',
            uk: 'Не зовсім. % означає будь-який текст.',
          },
        },
      },
      {
        title: {
          en: 'Where to put %: in front, at the end, or both',
          uk: 'Де ставити %: на початку, в кінці чи з обох боків',
        },
        text: {
          en: "The place of `%` decides where your text must be. Read the pattern from left to right:\n\n**In front**, `'%Plant'`: anything may come before, but nothing after. The name must **end** with Plant.\n\n**At the end**, `'Plant%'`: nothing before, but anything may come after. The name must **start** with Plant.\n\n**On both sides**, `'%Plant%'`: anything may come before and after, so Plant can be **anywhere** in the name.",
          uk: "Від місця `%` залежить, де має стояти ваш текст. Читайте шаблон зліва направо:\n\n**На початку**, `'%Plant'`: перед словом може бути що завгодно, а після нього — нічого. Назва має **закінчуватися** на Plant.\n\n**У кінці**, `'Plant%'`: перед словом — нічого, а після нього — що завгодно. Назва має **починатися** з Plant.\n\n**З обох боків**, `'%Plant%'`: що завгодно і перед словом, і після нього, тож Plant може бути **будь-де** в назві.",
        },
        example: {
          lead: {
            en: 'The same word with % in three places. See how the results change:',
            uk: 'Те саме слово, а % — у трьох різних місцях. Подивіться, як змінюється результат:',
          },
          sql: "SELECT name\nFROM products\nWHERE name LIKE '%Plant%';",
          show: {
            columns: [
              { label: { en: 'Pattern', uk: 'Шаблон' }, codeCells: true },
              { label: { en: 'The name…', uk: 'Назва…' } },
              { label: { en: 'Products found', uk: 'Знайдено товарів' } },
              { label: { en: 'For example', uk: 'Наприклад' } },
            ],
            rows: [
              {
                cells: [
                  "'%Plant'",
                  { en: 'ends with Plant', uk: 'закінчується на Plant' },
                  '6',
                  'Snake Plant',
                ],
              },
              {
                cells: [
                  "'Plant%'",
                  { en: 'starts with Plant', uk: 'починається з Plant' },
                  '2',
                  'Plant Mister',
                ],
              },
              {
                cells: [
                  "'%Plant%'",
                  { en: 'has Plant anywhere', uk: 'містить Plant будь-де' },
                  '10',
                  'Liquid Plant Food',
                ],
                highlight: true,
              },
            ],
          },
        },
        check: {
          question: {
            en: 'Which pattern finds customers whose first name starts with “Em”?',
            uk: 'Який шаблон знайде клієнтів, чиє ім’я починається з «Em»?',
          },
          options: [
            {
              label: "'%Em'",
              why: {
                en: 'With % in front, the name would have to end with “em”.',
                uk: 'Якщо % на початку, ім’я мало б закінчуватися на «em».',
              },
            },
            { label: "'Em%'" },
            {
              label: "'%Em%'",
              why: {
                en: 'That finds “em” anywhere in the name, not only at the start.',
                uk: 'Так знайдеться «em» у будь-якому місці імені, а не лише на початку.',
              },
            },
          ],
          answer: 1,
          right: {
            en: 'Yes: Em first, then anything. It finds Emma and Emily.',
            uk: 'Так: спершу Em, потім будь-що. Знайдуться Emma та Emily.',
          },
          wrong: {
            en: 'Not quite. Put Em first and % after it.',
            uk: 'Не зовсім. Спершу Em, а % після нього.',
          },
        },
      },
      {
        title: { en: '_ stands for exactly one character', uk: '_ означає рівно один символ' },
        text: {
          en: 'There’s a second sign for patterns. While `%` stands for any text of any length, an underscore `_` stands for **exactly one** character, whatever it is. Two underscores stand for two characters, and so on. It’s useful when you know how long the missing part is.',
          uk: 'Для шаблонів є ще один знак. Якщо `%` означає будь-який текст будь-якої довжини, то підкреслення `_` — **рівно один** символ, хоч би який він був. Два підкреслення — два символи, і так далі. Це зручно, коли ви знаєте довжину частини, якої бракує.',
        },
        example: {
          lead: {
            en: 'One underscore, one character: this finds the 6-inch pot but not the 10-inch one, because 10 has two.',
            uk: 'Одне підкреслення — один символ: запит знаходить горщик на 6 дюймів, але не на 10, бо в числі 10 два символи.',
          },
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
        title: { en: 'Capital letters, and LIKE without %', uk: 'Великі літери і LIKE без %' },
        text: {
          en: "In SQLite, LIKE treats capital and small English letters as the same, so `'%fern%'` finds the Boston Fern. The equals sign doesn’t.\n\nAnd if a pattern has no `%` or `_`, nothing in it is flexible: the whole text must match. So `LIKE 'echeveria'` works just like `=`, only without caring about capital letters. (Some databases, such as PostgreSQL, do tell them apart in LIKE, so check when you move to one.)",
          uk: "У SQLite LIKE вважає великі й малі англійські літери однаковими, тож `'%fern%'` знаходить Boston Fern. Знак «дорівнює» — ні.\n\nА якщо в шаблоні немає ні `%`, ні `_`, то нічого гнучкого в ньому не лишається: має збігтися весь текст. Тож `LIKE 'echeveria'` працює так само, як `=`, лише не зважає на великі літери. (Деякі бази даних, як-от PostgreSQL, розрізняють їх і в LIKE, тож перевіряйте, коли перейдете на іншу.)",
        },
        example: {
          lead: {
            en: 'Our plant is called Echeveria, with a capital E. Which conditions find it?',
            uk: 'Наша рослина називається Echeveria, з великої літери. Які умови її знайдуть?',
          },
          sql: "SELECT name\nFROM products\nWHERE name LIKE 'echeveria';",
          show: {
            columns: [
              { label: { en: 'Condition', uk: 'Умова' }, codeCells: true },
              { label: { en: 'Finds it?', uk: 'Знаходить?' } },
              { label: { en: 'Why', uk: 'Чому' } },
            ],
            rows: [
              {
                cells: [
                  "name = 'Echeveria'",
                  { mark: 'yes' },
                  { en: 'an exact match', uk: 'точний збіг' },
                ],
              },
              {
                cells: [
                  "name = 'echeveria'",
                  { mark: 'no' },
                  { en: '= cares about capitals', uk: '= зважає на великі літери' },
                ],
              },
              {
                cells: [
                  "name LIKE 'echeveria'",
                  { mark: 'yes' },
                  { en: 'LIKE ignores capitals', uk: 'LIKE на них не зважає' },
                ],
                highlight: true,
              },
              {
                cells: [
                  "name LIKE 'echev'",
                  { mark: 'no' },
                  { en: 'no %, so all of it must match', uk: 'без % має збігтися весь текст' },
                ],
              },
            ],
          },
        },
        check: {
          question: {
            en: 'Which condition finds the Boston Fern?',
            uk: 'Яка умова знайде Boston Fern?',
          },
          options: [
            {
              label: "name = 'boston fern'",
              why: {
                en: 'The equals sign cares about capital letters, so this finds nothing.',
                uk: 'Знак «дорівнює» зважає на великі літери, тож нічого не знайдеться.',
              },
            },
            { label: "name LIKE 'boston fern'" },
            {
              label: "name LIKE 'fern'",
              why: {
                en: "Without %, the whole name would have to be “fern”. `'%fern%'` would work.",
                uk: "Без % уся назва мала б бути «fern». `'%fern%'` спрацював би.",
              },
            },
          ],
          answer: 1,
          right: {
            en: 'Yes: no %, so it works like =, but capital letters don’t matter.',
            uk: 'Так: без % він працює як =, але великі літери не мають значення.',
          },
          wrong: {
            en: 'Not quite. Look for the one that ignores capitals and matches the whole name.',
            uk: 'Не зовсім. Шукайте умову, яка не зважає на великі літери й збігається з усією назвою.',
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
        title: {
          en: 'When information is missing: NULL means no value',
          uk: 'Коли даних бракує: NULL означає «значення немає»',
        },
        text: {
          en: 'Some customers didn’t tell us their city or how they found us. Those cells hold **NULL**. It isn’t an empty text, and it isn’t zero: it means there’s no value at all, we simply don’t know. Real data is full of such gaps, so it pays to notice them.',
          uk: 'Деякі клієнти не сказали нам свого міста чи того, як про нас дізналися. У цих клітинках — **NULL**. Це не порожній текст і не нуль, а відсутність значення взагалі: ми просто не знаємо. У справжніх даних таких прогалин багато, тож корисно їх помічати.',
        },
        example: {
          lead: { en: 'Look at Ava’s `source`:', uk: 'Подивіться на `source` в Ava:' },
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
          en: 'You can’t find NULL with an equals sign. Is an unknown value equal to something? SQL can’t say yes or no, so the answer is “unknown”, and WHERE keeps only the rows where the condition is true. That’s why `= NULL` finds nobody. Use **IS NULL** instead: it asks whether the value is missing.',
          uk: 'Знайти NULL через знак «дорівнює» не можна. Чи дорівнює невідоме значення чомусь? SQL не може сказати ні «так», ні «ні», тож відповідь — «невідомо», а WHERE залишає лише рядки, де умова справджується. Тому `= NULL` нікого не знайде. Натомість пишіть **IS NULL**: це питання «чи бракує тут значення?».',
        },
        syntax: {
          form: { en: 'WHERE column IS NOT NULL', uk: 'WHERE колонка IS NOT NULL' },
          parts: [
            {
              name: { en: 'column', uk: 'колонка' },
              about: {
                en: 'The column to check for missing values.',
                uk: 'Колонка, у якій шукаємо прогалини.',
              },
            },
            {
              name: 'IS NULL',
              about: {
                en: 'Keeps the rows where the value is missing.',
                uk: 'Залишає рядки, де значення немає.',
              },
            },
            {
              name: 'NOT',
              about: {
                en: 'Turns it around: `IS NOT NULL` keeps the rows that do have a value.',
                uk: 'Перевертає умову: `IS NOT NULL` залишає рядки, де значення є.',
              },
              optional: true,
            },
          ],
        },
        example: {
          lead: {
            en: 'The customers who didn’t tell us how they found us:',
            uk: 'Клієнти, які не сказали, як про нас дізналися:',
          },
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
        title: { en: 'Rows with NULL can slip away', uk: 'Рядки з NULL можуть непомітно зникнути' },
        text: {
          en: "There’s an opposite trap too. `source <> 'Google'` sounds like “everyone except Google customers”, but it also drops the 9 customers with no source: comparing with NULL never gives “true”. If you want them, ask for them: `source <> 'Google' OR source IS NULL`.",
          uk: "Є і протилежна пастка. `source <> 'Google'` звучить як «усі, крім клієнтів із Google», але відкидає ще й 9 клієнтів без джерела: порівняння з NULL ніколи не справджується. Якщо вони вам потрібні, попросіть про них: `source <> 'Google' OR source IS NULL`.",
        },
        example: {
          lead: {
            en: 'We have 80 customers, and 20 came from Google. You might expect 60 rows, but there are only 51:',
            uk: 'У нас 80 клієнтів, і 20 прийшли з Google. Можна очікувати 60 рядків, але їх лише 51:',
          },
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
