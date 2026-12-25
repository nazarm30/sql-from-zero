import type { Lesson } from '../types'

/** Olena's lessons for Level 3 · Counting the orders. */
export const level3Lessons: Lesson[] = [
  {
    id: 'l3-lesson-count',
    title: { en: 'Counting rows with COUNT', uk: 'Рахуємо рядки за допомогою COUNT' },
    beforeTask: 1,
    steps: [
      {
        title: {
          en: 'What we’ll be counting: the new orders table',
          uk: 'Що ми рахуватимемо: нова таблиця orders',
        },
        text: {
          en: 'The orders have arrived: 240 online orders from January to June 2026. Each row is one order: who placed it (`customer_id`), when, its status, a promo code if one was used, the shipping cost and the delivery rating. Order numbers start at 1001, so you won’t mix them up with customer numbers.',
          uk: 'Надійшли замовлення: 240 онлайн-замовлень із січня по червень 2026 року. Кожен рядок — одне замовлення: хто його зробив (`customer_id`), коли, його статус, промокод, якщо його використали, вартість доставки й оцінка доставки. Номери замовлень починаються з 1001, тож ви не сплутаєте їх із номерами клієнтів.',
        },
        example: { sql: 'SELECT *\nFROM orders;', show: 'live', rows: 4 },
        check: {
          question: {
            en: 'Which column tells you who placed an order?',
            uk: 'Яка колонка показує, хто зробив замовлення?',
          },
          options: [
            { label: 'customer_id' },
            {
              label: 'order_id',
              why: {
                en: 'That’s the order’s own number. The customer’s number is in `customer_id`.',
                uk: 'Це власний номер замовлення. Номер клієнта — у `customer_id`.',
              },
            },
            {
              label: 'status',
              why: {
                en: 'Status says what happened to the order: delivered, shipped, returned or cancelled.',
                uk: 'Статус показує, що сталося із замовленням: доставлене, відправлене, повернене чи скасоване.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: `customer_id` points to a row in the customers table.',
            uk: 'Так: `customer_id` вказує на рядок у таблиці customers.',
          },
          wrong: {
            en: 'Not quite. Look for the column with “customer” in its name.',
            uk: 'Не зовсім. Шукайте колонку зі словом «customer» у назві.',
          },
        },
      },
      {
        title: { en: 'COUNT(*) counts rows', uk: 'COUNT(*) рахує рядки' },
        text: {
          en: 'Until now, your queries made **lists**: one row in the result for every product or customer. But “How many orders do we have?” needs just one number, not a list of 240 orders to count by hand. `COUNT(*)` does the counting for you: it looks at all the rows and gives back a single number, how many there are.',
          uk: 'Досі ваші запити створювали **списки**: у результаті був рядок на кожен товар чи клієнта. Але на питання «Скільки у нас замовлень?» потрібне лише одне число, а не список із 240 замовлень, які треба рахувати вручну. `COUNT(*)` рахує за вас: переглядає всі рядки й повертає одне число — скільки їх.',
        },
        syntax: {
          form: { en: 'SELECT COUNT(*)\nFROM table_name;', uk: 'SELECT COUNT(*)\nFROM таблиця;' },
          parts: [
            {
              name: '*',
              about: {
                en: 'Here the star means “rows”: count every one of them, whatever is inside.',
                uk: 'Тут зірочка означає «рядки»: порахувати кожен, хоч би що в ньому було.',
              },
            },
          ],
        },
        example: {
          lead: { en: 'How many orders do we have?', uk: 'Скільки у нас замовлень?' },
          sql: 'SELECT COUNT(*)\nFROM orders;',
          show: 'live',
        },
        check: {
          question: {
            en: 'How many rows does a query with just `COUNT(*)` return?',
            uk: 'Скільки рядків повертає запит, у якому є лише `COUNT(*)`?',
          },
          options: [{ label: '1' }, { label: '240' }],
          answer: 0,
          right: {
            en: 'Yes: one row, holding the number 240.',
            uk: 'Так: один рядок, у якому число 240.',
          },
          wrong: {
            en: 'Not quite. 240 is the number inside; the result itself is one row.',
            uk: 'Не зовсім. 240 — це число всередині, а сам результат — один рядок.',
          },
        },
      },
      {
        title: { en: 'Count only some rows', uk: 'Рахуємо лише частину рядків' },
        text: {
          en: 'COUNT works together with everything you already know. Add WHERE, and `COUNT(*)` counts only the rows that are left. And since a column called “COUNT(*)” doesn’t say much, use AS to give the number a clear name.',
          uk: 'COUNT працює разом з усім, що ви вже знаєте. Додайте WHERE — і `COUNT(*)` порахує лише ті рядки, що залишилися. А оскільки назва колонки «COUNT(*)» мало що пояснює, дайте числу зрозумілу назву через AS.',
        },
        example: {
          lead: {
            en: 'How many of our orders were delivered?',
            uk: 'Скільки наших замовлень доставлено?',
          },
          sql: "SELECT COUNT(*) AS delivered\nFROM orders\nWHERE status = 'Delivered';",
          show: 'live',
        },
        check: {
          question: {
            en: 'In what order does the database work here?',
            uk: 'У якому порядку тут працює база даних?',
          },
          options: [
            {
              label: {
                en: 'It picks the delivered orders, then counts them',
                uk: 'Вибирає доставлені замовлення, а потім рахує їх',
              },
            },
            {
              label: {
                en: 'It counts all the orders, then picks the delivered ones',
                uk: 'Рахує всі замовлення, а потім вибирає доставлені',
              },
              why: {
                en: 'After counting there’s just one number left, nothing to pick from. WHERE comes first.',
                uk: 'Після підрахунку лишається одне число, вибирати вже нема з чого. WHERE іде першим.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right: WHERE filters the rows, then COUNT counts what’s left.',
            uk: 'Правильно: WHERE фільтрує рядки, а COUNT рахує те, що лишилося.',
          },
          wrong: {
            en: 'Not quite. WHERE filters first, then COUNT counts.',
            uk: 'Не зовсім. Спершу WHERE фільтрує, а потім COUNT рахує.',
          },
        },
      },
    ],
  },

  {
    id: 'l3-lesson-count-values',
    title: {
      en: 'Counting values: COUNT(column) and DISTINCT',
      uk: 'Рахуємо значення: COUNT(колонка) і DISTINCT',
    },
    beforeTask: 4,
    steps: [
      {
        title: {
          en: 'Counting only the filled-in values: COUNT(column) skips NULL',
          uk: 'Рахуємо лише заповнені значення: COUNT(колонка) пропускає NULL',
        },
        text: {
          en: '`COUNT(*)` counts rows. Put a column in the brackets instead of the star, and COUNT looks inside that column: it counts only the rows that **have a value** there and skips the ones with NULL. It’s the quickest way to ask “how many of them did it?”: rated an order, used a promo code, told us their city.',
          uk: '`COUNT(*)` рахує рядки. Поставте в дужки замість зірочки колонку — і COUNT зазирне в неї: порахує лише рядки, де там **є значення**, і пропустить ті, де NULL. Це найшвидший спосіб спитати «скільки людей це зробили?»: оцінили замовлення, використали промокод, сказали своє місто.',
        },
        syntax: {
          form: { en: 'COUNT(column)', uk: 'COUNT(колонка)' },
          parts: [
            {
              name: { en: 'column', uk: 'колонка' },
              about: {
                en: 'The column whose values you want to count. NULLs are left out.',
                uk: 'Колонка, значення якої рахуємо. NULL не враховуються.',
              },
            },
          ],
        },
        example: {
          lead: {
            en: '88 of our 240 orders were never rated, so the two counts differ:',
            uk: '88 із 240 наших замовлень так і не оцінили, тож два підрахунки різні:',
          },
          sql: 'SELECT COUNT(*) AS all_orders, COUNT(rating) AS rated\nFROM orders;',
          show: 'live',
        },
        check: {
          question: {
            en: 'What does `COUNT(promo_code)` count?',
            uk: 'Що рахує `COUNT(promo_code)`?',
          },
          options: [
            {
              label: {
                en: 'The orders that used a promo code',
                uk: 'Замовлення, у яких використали промокод',
              },
            },
            {
              label: { en: 'All the orders', uk: 'Усі замовлення' },
              why: {
                en: 'That’s COUNT(*). With a column inside, empty values are skipped.',
                uk: 'Це COUNT(*). Якщо всередині колонка, порожні значення пропускаються.',
              },
            },
            {
              label: { en: 'The different promo codes', uk: 'Різні промокоди' },
              why: {
                en: 'That would be COUNT(DISTINCT promo_code). It’s coming up next.',
                uk: 'Це був би COUNT(DISTINCT promo_code). Про нього — далі.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: every order that has something in `promo_code`.',
            uk: 'Так: кожне замовлення, у якого щось є в `promo_code`.',
          },
          wrong: {
            en: 'Not quite. It counts the rows where `promo_code` isn’t NULL.',
            uk: 'Не зовсім. Він рахує рядки, де `promo_code` не NULL.',
          },
        },
      },
      {
        title: {
          en: 'COUNT(DISTINCT …) counts different values',
          uk: 'COUNT(DISTINCT …) рахує різні значення',
        },
        text: {
          en: 'Many customers order more than once, so counting the `customer_id` values counts some people several times. You know DISTINCT from Level 1: it removes repeats. Put it inside the brackets, and COUNT counts each different value **once**.',
          uk: 'Багато клієнтів замовляють не раз, тож якщо рахувати значення `customer_id`, деяких людей буде враховано кілька разів. DISTINCT ви знаєте з рівня 1: він прибирає повтори. Поставте його всередину дужок — і COUNT порахує кожне значення **один раз**.',
        },
        syntax: {
          form: { en: 'COUNT(DISTINCT column)', uk: 'COUNT(DISTINCT колонка)' },
          parts: [
            {
              name: 'DISTINCT',
              about: {
                en: 'Counts each different value once. Leave it out, and repeats are counted too.',
                uk: 'Рахує кожне значення один раз. Без нього повтори теж рахуються.',
              },
              optional: true,
            },
            {
              name: { en: 'column', uk: 'колонка' },
              about: {
                en: 'The column whose different values you want to count.',
                uk: 'Колонка, різні значення якої рахуємо.',
              },
            },
          ],
        },
        example: {
          lead: {
            en: 'How many different people placed our 240 orders?',
            uk: 'Скільки різних людей зробили наші 240 замовлень?',
          },
          sql: 'SELECT COUNT(DISTINCT customer_id) AS customers\nFROM orders;',
          show: 'live',
        },
        check: {
          question: {
            en: 'A customer places 3 orders. How much do they add to `COUNT(DISTINCT customer_id)`?',
            uk: 'Клієнт зробив 3 замовлення. Скільки він додає до `COUNT(DISTINCT customer_id)`?',
          },
          options: [{ label: '1' }, { label: '3' }],
          answer: 0,
          right: {
            en: 'Yes: one customer, counted once.',
            uk: 'Так: один клієнт, порахований один раз.',
          },
          wrong: {
            en: 'Not quite. DISTINCT counts each customer once. COUNT(customer_id) would give 3.',
            uk: 'Не зовсім. DISTINCT рахує кожного клієнта один раз. COUNT(customer_id) дав би 3.',
          },
        },
      },
    ],
  },

  {
    id: 'l3-lesson-sum-avg',
    title: { en: 'Adding up: SUM, AVG, MIN, MAX', uk: 'Підсумовуємо: SUM, AVG, MIN, MAX' },
    beforeTask: 8,
    steps: [
      {
        title: {
          en: 'Totals, averages and extremes: four more functions',
          uk: 'Суми, середні та крайні значення: ще чотири функції',
        },
        text: {
          en: 'COUNT has four relatives: **SUM** adds values up, **AVG** finds their average, and **MIN** and **MAX** find the smallest and the largest. Like COUNT, each one takes many rows and gives back one value. Functions that do this are called **aggregates**.',
          uk: 'У COUNT є чотири родичі: **SUM** підсумовує значення, **AVG** знаходить середнє, а **MIN** і **MAX** — найменше й найбільше. Як і COUNT, кожна з цих функцій бере багато рядків і повертає одне значення. Такі функції називають **агрегатними**.',
        },
        syntax: {
          form: {
            en: 'SUM(column)\nAVG(column)\nMIN(column)\nMAX(column)',
            uk: 'SUM(колонка)\nAVG(колонка)\nMIN(колонка)\nMAX(колонка)',
          },
          parts: [
            {
              name: { en: 'column', uk: 'колонка' },
              about: {
                en: 'The column to work with. For SUM and AVG it must hold numbers; MIN and MAX work on text and dates too. It can also be a calculation, like `price * stock`.',
                uk: 'Колонка, з якою працюємо. Для SUM і AVG у ній мають бути числа; MIN і MAX працюють також із текстом і датами. Це може бути й обчислення, наприклад `price * stock`.',
              },
            },
          ],
        },
        example: {
          lead: {
            en: 'All four on the products table, side by side:',
            uk: 'Усі чотири на таблиці products, поруч:',
          },
          sql: 'SELECT SUM(stock), AVG(price), MIN(price), MAX(price)\nFROM products;',
          show: {
            columns: [
              { label: { en: 'Function', uk: 'Функція' }, codeCells: true },
              { label: { en: 'Gives', uk: 'Дає' } },
              { label: { en: 'Here', uk: 'Тут' } },
            ],
            rows: [
              { cells: ['SUM(stock)', { en: 'the total', uk: 'суму' }, '964'] },
              { cells: ['AVG(price)', { en: 'the average', uk: 'середнє' }, '24.08'] },
              {
                cells: ['MIN(price)', { en: 'the smallest value', uk: 'найменше значення' }, '6.0'],
              },
              {
                cells: [
                  'MAX(price)',
                  { en: 'the largest value', uk: 'найбільше значення' },
                  '89.0',
                ],
              },
            ],
          },
        },
        check: {
          question: {
            en: 'Which gives the total shipping we have charged?',
            uk: 'Що дасть загальну суму, яку ми взяли за доставку?',
          },
          options: [
            { label: 'SUM(shipping_cost)' },
            {
              label: 'MAX(shipping_cost)',
              why: {
                en: 'That’s the highest shipping cost on a single order, not the total.',
                uk: 'Це найбільша вартість доставки в одному замовленні, а не сума.',
              },
            },
            {
              label: 'COUNT(shipping_cost)',
              why: {
                en: 'That counts how many orders have a shipping cost. It doesn’t add the money up.',
                uk: 'Це кількість замовлень, у яких є вартість доставки. Гроші він не додає.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: SUM adds the values up.',
            uk: 'Так: SUM додає значення.',
          },
          wrong: {
            en: 'Not quite. A total is SUM.',
            uk: 'Не зовсім. Сума — це SUM.',
          },
        },
      },
      {
        title: { en: 'AVG skips NULL too', uk: 'AVG теж пропускає NULL' },
        text: {
          en: 'AVG adds up the values and divides by how many there are. Like `COUNT(column)`, it looks only at rows that **have** a value. Orders without a rating are simply left out, so they don’t count as zeros and don’t drag the average down. SUM, MIN and MAX skip NULL in the same way.',
          uk: 'AVG додає значення й ділить на їхню кількість. Як і `COUNT(колонка)`, вона дивиться лише на рядки, де значення **є**. Замовлення без оцінки просто не враховуються, тож не рахуються як нулі й не тягнуть середнє вниз. SUM, MIN і MAX пропускають NULL так само.',
        },
        example: {
          lead: {
            en: 'The average of the 152 ratings we have:',
            uk: 'Середнє зі 152 оцінок, які у нас є:',
          },
          sql: 'SELECT AVG(rating) AS avg_rating\nFROM orders;',
          show: 'live',
        },
        check: {
          question: {
            en: 'Three orders are rated 5, 3 and NULL. What is `AVG(rating)`?',
            uk: 'Три замовлення мають оцінки 5, 3 і NULL. Чому дорівнює `AVG(rating)`?',
          },
          options: [
            { label: '4' },
            {
              label: '2.67',
              why: {
                en: 'That treats NULL as 0. AVG leaves it out: (5 + 3) / 2.',
                uk: 'Так NULL рахується як 0. AVG його пропускає: (5 + 3) / 2.',
              },
            },
            {
              label: '8',
              why: {
                en: 'That’s the sum. AVG divides it by the number of values.',
                uk: 'Це сума. AVG ділить її на кількість значень.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: (5 + 3) / 2 = 4. The NULL isn’t counted.',
            uk: 'Так: (5 + 3) / 2 = 4. NULL не враховується.',
          },
          wrong: {
            en: 'Not quite. AVG leaves NULL out: (5 + 3) / 2 = 4.',
            uk: 'Не зовсім. AVG пропускає NULL: (5 + 3) / 2 = 4.',
          },
        },
      },
      {
        title: { en: 'Rounding with ROUND', uk: 'Округлюємо за допомогою ROUND' },
        text: {
          en: 'Long decimals like 4.144736842105263 are hard to read, and nobody needs that much detail. The **ROUND** function rounds a number to as many decimal places as you like: `ROUND(value, 1)` keeps one decimal place, `ROUND(value, 2)` keeps two, and `ROUND(value)` keeps none.',
          uk: 'Довгі дробові числа на зразок 4.144736842105263 важко читати, та й така точність нікому не потрібна. Функція **ROUND** округлює число до потрібної кількості знаків після коми: `ROUND(значення, 1)` залишає один знак, `ROUND(значення, 2)` — два, а `ROUND(значення)` — жодного.',
        },
        syntax: {
          form: { en: 'ROUND(value, digits)', uk: 'ROUND(значення, знаки)' },
          parts: [
            {
              name: { en: 'value', uk: 'значення' },
              about: {
                en: 'The number to round: a column or a calculation.',
                uk: 'Число, яке округлюємо: колонка або обчислення.',
              },
            },
            {
              name: { en: 'digits', uk: 'знаки' },
              about: {
                en: 'How many decimal places to keep. Leave it out, and you get a whole number, which SQLite shows as 4.0.',
                uk: 'Скільки знаків після коми залишити. Без цього параметра вийде ціле число, яке SQLite показує як 4.0.',
              },
              optional: true,
            },
          ],
        },
        example: {
          lead: {
            en: 'Leo wants to offer paying in 3 parts. A third of a price can be a very long number, so we round it to 2 decimal places, that is, to cents:',
            uk: 'Лео хоче запропонувати оплату трьома частинами. Третина ціни буває дуже довгим числом, тож округлюємо її до 2 знаків після коми, тобто до центів:',
          },
          sql: 'SELECT name, price / 3 AS exact, ROUND(price / 3, 2) AS rounded\nFROM products;',
          show: 'live',
        },
        check: {
          question: {
            en: 'What does `ROUND(4.144, 2)` give?',
            uk: 'Що дасть `ROUND(4.144, 2)`?',
          },
          options: [{ label: '4.14' }, { label: '4.1' }, { label: '4' }],
          answer: 0,
          right: {
            en: 'Yes: two decimal places.',
            uk: 'Так: два знаки після коми.',
          },
          wrong: {
            en: 'Not quite. The 2 means two decimal places: 4.14.',
            uk: 'Не зовсім. 2 означає два знаки після коми: 4.14.',
          },
        },
      },
      {
        title: { en: 'Functions inside functions', uk: 'Функції всередині функцій' },
        text: {
          en: 'You can put one function **inside** another. SQL works from the inside out: the inner function goes first, and its result becomes the value for the outer one.\n\nIn `ROUND(AVG(rating), 1)`, `AVG(rating)` finds the average, 4.1447…, and then ROUND turns it into 4.1. Watch the brackets: each function has its own pair, and the 1 belongs to ROUND, so it comes after AVG’s closing bracket.',
          uk: 'Одну функцію можна поставити **всередину** іншої. SQL працює зсередини назовні: спершу внутрішня функція, а її результат стає значенням для зовнішньої.\n\nУ `ROUND(AVG(rating), 1)` спершу `AVG(rating)` знаходить середнє, 4.1447…, а потім ROUND перетворює його на 4.1. Стежте за дужками: у кожної функції своя пара, а 1 належить ROUND, тож стоїть після закривальної дужки AVG.',
        },
        syntax: {
          form: { en: 'ROUND(AVG(column), digits)', uk: 'ROUND(AVG(колонка), знаки)' },
          parts: [
            {
              name: { en: 'AVG(column)', uk: 'AVG(колонка)' },
              about: {
                en: 'The inner function, in the place where ROUND expects its value. SUM, MIN or MAX fit there too.',
                uk: 'Внутрішня функція — на місці, де ROUND чекає на своє значення. Сюди підійдуть і SUM, MIN чи MAX.',
              },
            },
            {
              name: { en: 'digits', uk: 'знаки' },
              about: {
                en: 'How many decimal places ROUND should keep.',
                uk: 'Скільки знаків після коми має залишити ROUND.',
              },
              optional: true,
            },
          ],
        },
        example: {
          lead: {
            en: 'The average rating on its own, and with ROUND around it:',
            uk: 'Середня оцінка сама по собі та всередині ROUND:',
          },
          sql: 'SELECT AVG(rating) AS exact,\n       ROUND(AVG(rating), 1) AS rounded\nFROM orders;',
          show: 'live',
        },
        check: {
          question: {
            en: 'Which one gives the average price, rounded to 2 decimal places?',
            uk: 'Що дасть середню ціну, округлену до 2 знаків після коми?',
          },
          options: [
            {
              label: 'ROUND(AVG(price, 2))',
              why: {
                en: 'The 2 is inside AVG’s brackets, but it belongs to ROUND.',
                uk: 'Число 2 стоїть у дужках AVG, а належить воно ROUND.',
              },
            },
            { label: 'ROUND(AVG(price), 2)' },
            {
              label: 'AVG(ROUND(price, 2))',
              why: {
                en: 'This rounds every price first and then finds the average, so the answer itself isn’t rounded.',
                uk: 'Так спершу округлиться кожна ціна, а потім знайдеться середнє, тож сама відповідь не буде округлена.',
              },
            },
          ],
          answer: 1,
          right: {
            en: 'Yes: first the average, then the rounding.',
            uk: 'Так: спершу середнє, потім округлення.',
          },
          wrong: {
            en: 'Not quite. AVG goes inside, and the 2 comes after its closing bracket.',
            uk: 'Не зовсім. AVG — усередині, а 2 стоїть після її закривальної дужки.',
          },
        },
      },
    ],
  },

  {
    id: 'l3-lesson-group-by',
    title: { en: 'Groups with GROUP BY', uk: 'Групи за допомогою GROUP BY' },
    beforeTask: 12,
    steps: [
      {
        title: {
          en: 'Counting each group separately: GROUP BY makes one row per group',
          uk: 'Рахуємо кожну групу окремо: GROUP BY дає по рядку на групу',
        },
        text: {
          en: '`COUNT(*)` on its own gives one number for the whole table. But what if Maya wants the number for each status: delivered, returned, cancelled? **GROUP BY** first sorts the rows into groups that share a value, then shrinks each group into one row. The count is worked out for each group separately.',
          uk: '`COUNT(*)` сам по собі дає одне число на всю таблицю. А якщо Маї потрібна кількість для кожного статусу: доставлені, повернені, скасовані? **GROUP BY** спершу розкладає рядки на групи з однаковим значенням, а потім стискає кожну групу в один рядок. Кількість рахується для кожної групи окремо.',
        },
        syntax: {
          form: {
            en: 'SELECT column, COUNT(*)\nFROM table_name\nGROUP BY column;',
            uk: 'SELECT колонка, COUNT(*)\nFROM таблиця\nGROUP BY колонка;',
          },
          parts: [
            {
              name: { en: 'GROUP BY column', uk: 'GROUP BY колонка' },
              about: {
                en: 'Rows with the same value in this column go into the same group.',
                uk: 'Рядки з однаковим значенням у цій колонці потрапляють в одну групу.',
              },
            },
            {
              name: { en: 'column', uk: 'колонка' },
              about: {
                en: 'The same column in SELECT, so you can see which group each row is about.',
                uk: 'Та сама колонка в SELECT, щоб було видно, про яку групу кожен рядок.',
              },
              optional: true,
            },
            {
              name: 'COUNT(*)',
              about: {
                en: 'What to work out for each group: COUNT, SUM, AVG, MIN or MAX.',
                uk: 'Що обчислити для кожної групи: COUNT, SUM, AVG, MIN чи MAX.',
              },
            },
          ],
        },
        example: {
          lead: {
            en: 'Press **Play** to watch it happen with nine of our orders. The result for all 240 is below.',
            uk: 'Натисніть **Відтворити**, щоб побачити, як це відбувається з дев’ятьма нашими замовленнями. Нижче — результат для всіх 240.',
          },
          sql: 'SELECT status, COUNT(*) AS orders\nFROM orders\nGROUP BY status;',
          show: 'live',
          demo: {
            kind: 'group',
            table: 'orders',
            key: 'order_id',
            by: 'status',
            rows: [
              [1001, 'Delivered'],
              [1050, 'Cancelled'],
              [1060, 'Returned'],
              [1002, 'Delivered'],
              [1234, 'Shipped'],
              [1003, 'Delivered'],
              [1086, 'Returned'],
              [1235, 'Shipped'],
              [1004, 'Delivered'],
            ],
            captions: [
              {
                en: 'Nine orders, one row each, in no particular order.',
                uk: 'Дев’ять замовлень, по рядку на кожне, у довільному порядку.',
              },
              {
                en: 'GROUP BY puts the orders with the same `status` together: one pile per status.',
                uk: 'GROUP BY збирає замовлення з однаковим `status` разом: одна купка на кожен статус.',
              },
              {
                en: 'Each pile shrinks into one row, and `COUNT(*)` says how many rows were in it.',
                uk: 'Кожна купка стискається в один рядок, а `COUNT(*)` показує, скільки рядків у ній було.',
              },
            ],
          },
        },
        check: {
          question: {
            en: 'Why does this query return 4 rows?',
            uk: 'Чому цей запит повертає 4 рядки?',
          },
          options: [
            {
              label: {
                en: 'There are 4 different statuses',
                uk: 'Існує 4 різні статуси',
              },
            },
            {
              label: { en: 'Only 4 orders have a status', uk: 'Лише 4 замовлення мають статус' },
              why: {
                en: 'Every order has a status: the counts add up to 240. Each row is a group.',
                uk: 'Статус є в кожного замовлення: разом кількості дають 240. Кожен рядок — це група.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right: one row for each different status.',
            uk: 'Правильно: по рядку на кожен різний статус.',
          },
          wrong: {
            en: 'Not quite. GROUP BY gives one row per different value.',
            uk: 'Не зовсім. GROUP BY дає по рядку на кожне різне значення.',
          },
        },
      },
      {
        title: { en: 'Forget GROUP BY, get one row', uk: 'Без GROUP BY — один рядок' },
        text: {
          en: 'What happens without GROUP BY? The query still runs in SQLite, but everything is squeezed into one row, with a status taken from just one of the orders. It looks as if all 240 were delivered, and that’s wrong!\n\nSo remember the rule: every column in SELECT is either in GROUP BY or inside COUNT, SUM, AVG, MIN or MAX.',
          uk: 'Що буде без GROUP BY? У SQLite запит усе одно виконається, але стисне все в один рядок і покаже статус лише одного із замовлень. Виглядає так, ніби всі 240 доставлені, а це неправда!\n\nТож запам’ятайте правило: кожна колонка в SELECT або стоїть у GROUP BY, або всередині COUNT, SUM, AVG, MIN чи MAX.',
        },
        example: {
          lead: {
            en: 'The same query without its last line:',
            uk: 'Той самий запит без останнього рядка:',
          },
          sql: 'SELECT status, COUNT(*) AS orders\nFROM orders;',
          show: 'live',
        },
        check: {
          question: {
            en: 'In `SELECT category, AVG(price) FROM products`, which column must go in GROUP BY?',
            uk: 'Яку колонку з `SELECT category, AVG(price) FROM products` треба поставити в GROUP BY?',
          },
          options: [
            { label: 'category' },
            {
              label: 'price',
              why: {
                en: '`price` is already inside AVG, so it’s fine as it is.',
                uk: '`price` уже всередині AVG, тож із нею все гаразд.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: `GROUP BY category` gives the average price per category.',
            uk: 'Так: `GROUP BY category` дає середню ціну для кожної категорії.',
          },
          wrong: {
            en: 'Not quite. The column that isn’t inside an aggregate goes in GROUP BY.',
            uk: 'Не зовсім. У GROUP BY іде колонка, що не стоїть усередині агрегатної функції.',
          },
        },
      },
      {
        title: { en: 'Exact values make groups', uk: 'Групи утворюють точні значення' },
        text: {
          en: "GROUP BY puts rows together only when their values are **exactly** the same. `'New York'` and `'new york'` look like one city to us, but to SQL they are two different texts, so they become two groups. The customers with no city share a group of their own, NULL.",
          uk: "GROUP BY об’єднує рядки, лише якщо їхні значення **точно** однакові. Для нас `'New York'` і `'new york'` — одне місто, але для SQL це два різні тексти, тож вони стають двома групами. Клієнти без міста потрапляють в окрему групу NULL.",
        },
        example: {
          lead: {
            en: 'Look for New York in this result:',
            uk: 'Знайдіть New York у цьому результаті:',
          },
          sql: 'SELECT city, COUNT(*) AS customers\nFROM customers\nGROUP BY city;',
          show: 'live',
          rows: 16,
        },
        check: {
          question: {
            en: 'Why does New York appear twice?',
            uk: 'Чому New York трапляється двічі?',
          },
          options: [
            {
              label: {
                en: 'It was typed in two ways, with and without capitals',
                uk: 'Його записали двома способами: з великих літер і з малих',
              },
            },
            {
              label: {
                en: 'There are two cities called New York',
                uk: 'Є два міста з назвою New York',
              },
              why: {
                en: 'Look closely at the letters: one is written in small letters only.',
                uk: 'Придивіться до літер: одне записане лише малими.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right. Real data is messy, and GROUP BY shows it.',
            uk: 'Правильно. Реальні дані бувають неохайними, і GROUP BY це показує.',
          },
          wrong: {
            en: 'Not quite. The two values differ only in capital letters.',
            uk: 'Не зовсім. Ці два значення відрізняються лише великими літерами.',
          },
        },
      },
      {
        title: { en: 'Where GROUP BY goes', uk: 'Де стоїть GROUP BY' },
        text: {
          en: 'GROUP BY comes after WHERE: rows are filtered first, and only the ones that are left get grouped. ORDER BY and LIMIT come after GROUP BY, so they work on the finished groups. That means you can sort by a count and keep only the largest groups.',
          uk: 'GROUP BY стоїть після WHERE: спершу рядки фільтруються, і групуються лише ті, що залишилися. ORDER BY і LIMIT ідуть після GROUP BY, тож працюють із готовими групами. Отже, можна сортувати за кількістю і залишати тільки найбільші групи.',
        },
        example: {
          lead: {
            en: 'This query counts the orders of each status since April, biggest group first:',
            uk: 'Цей запит рахує замовлення кожного статусу з квітня, від найбільшої групи:',
          },
          sql: "SELECT status, COUNT(*) AS orders\nFROM orders\nWHERE order_date >= '2026-04-01'\nGROUP BY status\nORDER BY orders DESC;",
          show: {
            columns: [
              { label: { en: 'Part', uk: 'Частина' }, codeCells: true },
              { label: { en: 'What it says', uk: 'Що вона означає' } },
            ],
            rows: [
              { cells: ['SELECT', { en: 'which columns', uk: 'які колонки' }] },
              { cells: ['FROM', { en: 'from which table', uk: 'з якої таблиці' }] },
              { cells: ['WHERE', { en: 'which rows', uk: 'які рядки' }] },
              {
                cells: ['GROUP BY', { en: 'which groups', uk: 'які групи' }],
                highlight: true,
              },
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
              label: "SELECT city, COUNT(*) FROM customers GROUP BY city WHERE country = 'USA'",
              why: {
                en: 'WHERE must come before GROUP BY: rows are filtered before they’re grouped.',
                uk: 'WHERE має стояти перед GROUP BY: рядки фільтруються до групування.',
              },
            },
            { label: "SELECT city, COUNT(*) FROM customers WHERE country = 'USA' GROUP BY city" },
          ],
          answer: 1,
          right: {
            en: 'Right: SELECT, FROM, WHERE, GROUP BY.',
            uk: 'Правильно: SELECT, FROM, WHERE, GROUP BY.',
          },
          wrong: {
            en: 'Not quite. WHERE comes before GROUP BY.',
            uk: 'Не зовсім. WHERE іде перед GROUP BY.',
          },
        },
      },
    ],
  },

  {
    id: 'l3-lesson-months',
    title: { en: 'Grouping by month', uk: 'Групуємо за місяцями' },
    beforeTask: 18,
    steps: [
      {
        title: {
          en: 'Getting the month out of a date: SUBSTR takes part of a text',
          uk: 'Дістаємо місяць із дати: SUBSTR бере частину тексту',
        },
        text: {
          en: 'We’d like to count orders per month, but the table has no month column, only full dates like `2026-01-03`. Dates are stored as text, though, and the first 7 characters are the year and the month. **SUBSTR**, short for “substring”, cuts a piece out of a text: you say where to start and how many characters to take.',
          uk: 'Ми хочемо порахувати замовлення за місяцями, але колонки з місяцем у таблиці немає — лише повні дати на зразок `2026-01-03`. Проте дати зберігаються як текст, і перші 7 символів — це рік і місяць. **SUBSTR** (від substring, «частина рядка») вирізає шматок тексту: ви кажете, звідки почати і скільки символів узяти.',
        },
        syntax: {
          form: { en: 'SUBSTR(text, start, length)', uk: 'SUBSTR(текст, початок, довжина)' },
          parts: [
            {
              name: { en: 'text', uk: 'текст' },
              about: {
                en: 'The text to cut: usually a column.',
                uk: 'Текст, від якого відрізаємо: зазвичай колонка.',
              },
            },
            {
              name: { en: 'start', uk: 'початок' },
              about: {
                en: 'The number of the first character to take. Counting starts at 1.',
                uk: 'Номер першого символу, який беремо. Лічба починається з 1.',
              },
            },
            {
              name: { en: 'length', uk: 'довжина' },
              about: {
                en: 'How many characters to take. Leave it out, and you get everything up to the end.',
                uk: 'Скільки символів узяти. Без цього параметра отримаєте все до кінця тексту.',
              },
              optional: true,
            },
          ],
        },
        example: {
          lead: {
            en: '`SUBSTR(order_date, 1, 7)` starts at the 1st character and takes 7 of them:',
            uk: '`SUBSTR(order_date, 1, 7)` починає з 1-го символу й бере 7:',
          },
          sql: 'SELECT order_date, SUBSTR(order_date, 1, 7) AS month\nFROM orders;',
          show: 'live',
          rows: 4,
        },
        check: {
          question: {
            en: "What does `SUBSTR('2026-04-15', 1, 4)` give?",
            uk: "Що дасть `SUBSTR('2026-04-15', 1, 4)`?",
          },
          options: [
            { label: '2026' },
            {
              label: '2026-04',
              why: {
                en: 'That’s 7 characters. With 4 you get only the year.',
                uk: 'Це 7 символів. Із 4 ви отримаєте лише рік.',
              },
            },
            {
              label: '04',
              why: {
                en: 'The second number says where to start: 1 is the very first character.',
                uk: 'Друге число каже, звідки починати: 1 — це найперший символ.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: 4 characters from the start, the year.',
            uk: 'Так: 4 символи від початку — рік.',
          },
          wrong: {
            en: 'Not quite. Start at character 1 and take 4: 2026.',
            uk: 'Не зовсім. Почніть із 1-го символу й візьміть 4: 2026.',
          },
        },
      },
      {
        title: { en: 'Group by the month', uk: 'Групуємо за місяцем' },
        text: {
          en: 'Now put the two ideas together: work out the month with SUBSTR, name it with AS, and group by it. All the January dates become the same text, `2026-01`, so they land in one group. In SQLite, GROUP BY can use the name you gave with AS; writing the whole SUBSTR again works too.',
          uk: 'Тепер поєднайте дві ідеї: обчисліть місяць через SUBSTR, назвіть його через AS і згрупуйте за ним. Усі січневі дати стають однаковим текстом, `2026-01`, тож потрапляють в одну групу. У SQLite у GROUP BY можна використати назву з AS; написати SUBSTR повністю ще раз теж можна.',
        },
        example: {
          lead: {
            en: 'The shipping we charged each month, rounded to cents:',
            uk: 'Скільки ми взяли за доставку щомісяця, з округленням до центів:',
          },
          sql: 'SELECT SUBSTR(order_date, 1, 7) AS month,\n       ROUND(SUM(shipping_cost), 2) AS shipping\nFROM orders\nGROUP BY month;',
          show: 'live',
        },
        check: {
          question: {
            en: 'Which GROUP BY gives one row per month?',
            uk: 'Який GROUP BY дасть по рядку на місяць?',
          },
          options: [
            {
              label: 'GROUP BY order_date',
              why: {
                en: 'That makes a group for every day with orders, not every month.',
                uk: 'Так буде група на кожен день із замовленнями, а не на кожен місяць.',
              },
            },
            { label: 'GROUP BY SUBSTR(order_date, 1, 7)' },
          ],
          answer: 1,
          right: {
            en: 'Yes: all the days of a month share the same first 7 characters.',
            uk: 'Так: у всіх днів одного місяця перші 7 символів однакові.',
          },
          wrong: {
            en: 'Not quite. Group by the month part of the date.',
            uk: 'Не зовсім. Групуйте за частиною дати з місяцем.',
          },
        },
      },
    ],
  },
]
