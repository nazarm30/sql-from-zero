import type { Lesson } from '../types'

const yes = { mark: 'yes' } as const
const no = { mark: 'no' } as const

/** Olena's lessons for Level 1 · First day: the catalogue. */
export const level1Lessons: Lesson[] = [
  {
    id: 'l1-lesson-select',
    title: { en: 'Choosing columns with SELECT', uk: 'Вибираємо колонки за допомогою SELECT' },
    beforeTask: 1,
    steps: [
      {
        title: { en: 'A table is rows and columns', uk: 'Таблиця — це рядки й колонки' },
        text: {
          en: "Welcome to your first real day. Maya's questions today are all about the `products` table: one **row** for each product and one **column** for each fact about it, like its name, category and price. Here are its first rows again; let's take the query apart.",
          uk: 'Ласкаво просимо у ваш перший справжній робочий день. Сьогодні всі питання Маї стосуються таблиці `products`: по одному **рядку** на кожен товар і по одній **колонці** на кожен факт про нього, як-от назву, категорію й ціну. Ось знову її перші рядки — розберімо запит на частини.',
        },
        example: { sql: 'SELECT *\nFROM products;', show: 'live', rows: 5 },
        check: {
          question: {
            en: 'How many columns does `products` have?',
            uk: 'Скільки колонок у таблиці `products`?',
          },
          options: [{ label: '6' }, { label: '7' }, { label: '8' }, { label: '9' }],
          answer: 2,
          right: {
            en: 'Yes, 8: from `product_id` to `pet_safe`.',
            uk: 'Так, 8: від `product_id` до `pet_safe`.',
          },
          wrong: {
            en: 'Not quite. Count the column names along the top of the result.',
            uk: 'Не зовсім. Порахуйте назви колонок у верхньому рядку результату.',
          },
        },
      },
      {
        title: { en: 'SELECT says what, FROM says where', uk: 'SELECT каже «що», FROM — «звідки»' },
        text: {
          en: 'A query starts with **what** you want and **where** it lives. After SELECT, list the columns you want, separated by commas. After FROM, name the table. The result shows only those columns, in the order you listed them.',
          uk: 'Запит починається з того, **що** вам потрібно і **звідки** це взяти. Після SELECT перелічіть потрібні колонки через кому. Після FROM вкажіть таблицю. У результаті будуть лише ці колонки, у тому порядку, в якому ви їх перелічили.',
        },
        example: { sql: 'SELECT name, price\nFROM products;', show: 'live', rows: 5 },
        check: {
          question: {
            en: 'In `SELECT name, price FROM products`, which part names the table?',
            uk: 'Яка частина запиту `SELECT name, price FROM products` вказує таблицю?',
          },
          options: [{ label: 'SELECT' }, { label: 'name, price' }, { label: 'FROM products' }],
          answer: 2,
          right: {
            en: 'Right: FROM says which table to read.',
            uk: 'Саме так: FROM каже, яку таблицю читати.',
          },
          wrong: {
            en: 'Not this one. The table’s name comes right after FROM.',
            uk: 'Не ця. Назва таблиці стоїть одразу після FROM.',
          },
        },
      },
      {
        title: { en: 'The star means every column', uk: 'Зірочка означає всі колонки' },
        text: {
          en: "`*` is a shortcut for every column, in the table's own order. It's handy for a first look at a table. To answer a question, list only the columns it needs: the result is easier to read.",
          uk: '`*` — це скорочення для всіх колонок у тому порядку, як вони йдуть у таблиці. Це зручно, щоб уперше роздивитися таблицю. А щоб відповісти на питання, перелічуйте лише ті колонки, які для нього потрібні: так результат легше читати.',
        },
        check: {
          question: {
            en: 'Maya wants each product’s name and stock. Which query fits best?',
            uk: 'Мая хоче бачити назву та запас кожного товару. Який запит підходить найкраще?',
          },
          options: [
            {
              label: 'SELECT * FROM products',
              why: {
                en: 'It works, but it shows all 8 columns. Maya asked for two.',
                uk: 'Він спрацює, але покаже всі 8 колонок, а Мая просила дві.',
              },
            },
            { label: 'SELECT name, stock FROM products' },
            {
              label: 'SELECT name stock FROM products',
              why: {
                en: "Close, but without the comma SQL reads `stock` as a new name for `name`. You'd get one column, called stock.",
                uk: 'Майже, але без коми SQL сприйме `stock` як нову назву для `name`. Ви отримаєте одну колонку з назвою stock.',
              },
            },
          ],
          answer: 1,
          right: {
            en: 'Yes: exactly the two columns Maya needs.',
            uk: 'Так: саме ті дві колонки, які потрібні Маї.',
          },
          wrong: {
            en: 'Not quite. Look for the query that lists exactly the two columns, with a comma between them.',
            uk: 'Не зовсім. Шукайте запит, у якому перелічено саме дві колонки, з комою між ними.',
          },
        },
      },
      {
        title: {
          en: 'Capitals, lines and semicolons',
          uk: 'Великі літери, рядки й крапка з комою',
        },
        text: {
          en: "SQL doesn't mind capital letters or line breaks: `select name from products` works too. We write keywords in CAPITALS and start each part on a new line because it's easier to read. A semicolon `;` marks the end of a query. Here it's optional, but it's a good habit.",
          uk: 'SQL байдуже до великих літер і переносів рядків: `select name from products` теж спрацює. Ми пишемо ключові слова ВЕЛИКИМИ літерами й починаємо кожну частину з нового рядка, бо так легше читати. Крапка з комою `;` позначає кінець запиту. Тут вона необов’язкова, але це корисна звичка.',
        },
        check: {
          question: {
            en: 'Will this query work? `select NAME, price from PRODUCTS`',
            uk: 'Чи спрацює такий запит? `select NAME, price from PRODUCTS`',
          },
          options: [
            { label: { en: 'Yes', uk: 'Так' } },
            {
              label: { en: 'No', uk: 'Ні' },
              why: {
                en: 'It does work. SQL ignores capital letters in keywords and in table and column names.',
                uk: 'Спрацює. SQL не зважає на великі літери в ключових словах і в назвах таблиць та колонок.',
              },
            },
          ],
          answer: 0,
          right: {
            en: "Yes. Keywords and names aren't case-sensitive. Text values inside quotes are a different story; you'll see that soon.",
            uk: 'Так. Для ключових слів і назв регістр не важливий. З текстовими значеннями в лапках інша історія, але про це згодом.',
          },
          wrong: {
            en: 'It does work. SQL ignores capital letters in keywords and in table and column names.',
            uk: 'Спрацює. SQL не зважає на великі літери в ключових словах і в назвах таблиць та колонок.',
          },
        },
      },
    ],
  },

  {
    id: 'l1-lesson-as',
    title: { en: 'Renaming and calculating', uk: 'Перейменовуємо й обчислюємо' },
    beforeTask: 4,
    steps: [
      {
        title: { en: 'AS gives a column a new name', uk: 'AS дає колонці нову назву' },
        text: {
          en: "AS renames a column **in the result**; the table itself doesn't change. Use it when a column's name would confuse the reader, or when someone asks for specific names.",
          uk: 'AS перейменовує колонку **в результаті**, а сама таблиця не змінюється. Використовуйте його, коли назва колонки може заплутати читача або коли хтось просить конкретні назви.',
        },
        example: {
          sql: 'SELECT name AS product, price AS price_usd\nFROM products;',
          show: 'live',
          rows: 4,
        },
        check: {
          question: {
            en: 'After running this query, what is the column called in the `products` table itself?',
            uk: 'Як після цього запиту називається колонка в самій таблиці `products`?',
          },
          options: [{ label: 'price' }, { label: 'price_usd' }],
          answer: 0,
          right: {
            en: 'Right. AS only renames the column in the result. The table still says `price`.',
            uk: 'Саме так. AS змінює назву лише в результаті. У таблиці колонка й далі називається `price`.',
          },
          wrong: {
            en: 'Not quite. AS only renames the column in the result; the table still says `price`.',
            uk: 'Не зовсім. AS змінює назву лише в результаті, а в таблиці колонка й далі називається `price`.',
          },
        },
      },
      {
        title: { en: 'Maths right in SELECT', uk: 'Рахуємо прямо в SELECT' },
        text: {
          en: "You can calculate with columns using `+`, `-`, `*` and `/`, and SQL works it out for every row. Look at the last column's name: SQL names it after the formula, which isn't very friendly.",
          uk: 'З колонками можна рахувати за допомогою `+`, `-`, `*` і `/`, і SQL обчислить результат для кожного рядка. Подивіться на назву останньої колонки: SQL називає її за формулою, а це не дуже зручно.',
        },
        example: {
          sql: 'SELECT name, price, cost, price - cost\nFROM products;',
          show: 'live',
          rows: 5,
        },
        check: {
          question: {
            en: 'The Monstera sells for 34.0 and costs us 14.0. What does `price - cost` show in its row?',
            uk: 'Монстера продається за 34.0, а нам обходиться в 14.0. Що покаже `price - cost` у її рядку?',
          },
          options: [{ label: '14.0' }, { label: '20.0' }, { label: '34.0' }, { label: '48.0' }],
          answer: 1,
          right: { en: 'Yes: 34.0 − 14.0 = 20.0.', uk: 'Так: 34.0 − 14.0 = 20.0.' },
          wrong: {
            en: 'Not quite. Take the cost away from the price.',
            uk: 'Не зовсім. Відніміть собівартість від ціни.',
          },
        },
      },
      {
        title: { en: 'Name your calculations', uk: 'Давайте обчисленням назви' },
        text: {
          en: 'Add AS after a calculation to give it a proper name. Now the result explains itself.',
          uk: 'Додайте AS після обчислення, щоб дати йому нормальну назву. Тепер результат говорить сам за себе.',
        },
        example: {
          sql: 'SELECT name, price - cost AS margin\nFROM products;',
          show: 'live',
          rows: 5,
        },
        check: {
          question: {
            en: 'Leo wants each product’s price with 10% off. Which column fits?',
            uk: 'Лео хоче бачити ціну кожного товару зі знижкою 10%. Яка колонка підходить?',
          },
          options: [
            { label: 'price * 0.9 AS sale_price' },
            {
              label: 'price - 10 AS sale_price',
              why: {
                en: 'That takes $10 off every product, not 10%. A $6 Echeveria would cost −$4.',
                uk: 'Так ви знімете $10 з кожного товару, а не 10%. Ехеверія за $6 коштувала б −$4.',
              },
            },
            {
              label: 'price * 10 AS sale_price',
              why: {
                en: 'That makes everything ten times more expensive. 10% off means paying 90% of the price.',
                uk: 'Так усе подорожчає вдесятеро. Знижка 10% означає, що ви платите 90% ціни.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: paying 90% of the price is the same as 10% off.',
            uk: 'Так: заплатити 90% ціни — це те саме, що отримати знижку 10%.',
          },
          wrong: {
            en: 'Not quite. 10% off means paying 90% of the price.',
            uk: 'Не зовсім. Знижка 10% означає, що ви платите 90% ціни.',
          },
        },
      },
    ],
  },

  {
    id: 'l1-lesson-distinct',
    title: { en: 'Removing repeats with DISTINCT', uk: 'Прибираємо повтори за допомогою DISTINCT' },
    beforeTask: 9,
    steps: [
      {
        title: { en: 'Values repeat', uk: 'Значення повторюються' },
        text: {
          en: '`SELECT category FROM products` shows the category of every product. We have 30 products, so that’s 30 rows, and most of them say the same thing.',
          uk: '`SELECT category FROM products` показує категорію кожного товару. У нас 30 товарів, тож це 30 рядків, і більшість із них однакові.',
        },
        example: { sql: 'SELECT category\nFROM products;', show: 'live', rows: 6 },
        check: {
          question: {
            en: 'Why does this query return 30 rows?',
            uk: 'Чому цей запит повертає 30 рядків?',
          },
          options: [
            {
              label: { en: 'There are 30 categories', uk: 'Існує 30 категорій' },
              why: {
                en: 'Not quite: there are only four different categories. Look how often Plants repeats.',
                uk: 'Не зовсім: різних категорій лише чотири. Подивіться, як часто повторюється Plants.',
              },
            },
            { label: { en: 'There is one row per product', uk: 'Є по рядку на кожен товар' } },
          ],
          answer: 1,
          right: {
            en: 'Yes. Without anything else, SQL returns one row for every row in the table.',
            uk: 'Так. Без додаткових умов SQL повертає по рядку на кожен рядок таблиці.',
          },
          wrong: {
            en: 'Not quite. Without anything else, SQL returns one row for every row in the table.',
            uk: 'Не зовсім. Без додаткових умов SQL повертає по рядку на кожен рядок таблиці.',
          },
        },
      },
      {
        title: {
          en: 'DISTINCT shows each value once',
          uk: 'DISTINCT показує кожне значення один раз',
        },
        text: {
          en: "Put DISTINCT right after SELECT, and the repeats disappear. Going down the column, SQL keeps a value only when it hasn't seen it yet.",
          uk: 'Поставте DISTINCT одразу після SELECT, і повтори зникнуть. Ідучи колонкою вниз, SQL залишає значення, лише якщо ще його не бачив.',
        },
        example: {
          sql: 'SELECT DISTINCT category\nFROM products;',
          show: {
            columns: [
              { label: 'category', code: true },
              { label: { en: 'New value?', uk: 'Нове значення?' } },
              { label: { en: 'Shown?', uk: 'Показуємо?' } },
            ],
            rows: [
              { cells: ['Plants', yes, yes], highlight: true },
              { cells: ['Plants', no, no] },
              { cells: ['Plants', no, no] },
              { cells: ['Pots', yes, yes], highlight: true },
              { cells: ['Pots', no, no] },
              { cells: ['Care', yes, yes], highlight: true },
              { cells: ['Accessories', yes, yes], highlight: true },
            ],
          },
        },
        check: {
          question: {
            en: 'How many rows does `SELECT DISTINCT category FROM products` return?',
            uk: 'Скільки рядків поверне `SELECT DISTINCT category FROM products`?',
          },
          options: [{ label: '1' }, { label: '4' }, { label: '30' }],
          answer: 1,
          right: {
            en: 'Yes, 4: Plants, Pots, Care and Accessories.',
            uk: 'Так, 4: Plants, Pots, Care і Accessories.',
          },
          wrong: {
            en: 'Not quite. Count the different categories, not the products.',
            uk: 'Не зовсім. Рахуйте різні категорії, а не товари.',
          },
        },
      },
      {
        title: { en: 'DISTINCT with several columns', uk: 'DISTINCT із кількома колонками' },
        text: {
          en: 'With more than one column, DISTINCT removes a row only when **all** its values repeat together. Here every pair of category and light appears once. Empty values show as NULL; more about them in Level 2.',
          uk: 'Якщо колонок кілька, DISTINCT прибирає рядок лише тоді, коли повторюються **всі** його значення разом. Тут кожна пара категорії й освітлення трапляється один раз. Порожні значення показано як NULL — про них поговоримо на рівні 2.',
        },
        example: { sql: 'SELECT DISTINCT category, light\nFROM products;', show: 'live', rows: 8 },
        check: {
          question: {
            en: 'Why are there several rows for Plants?',
            uk: 'Чому для Plants кілька рядків?',
          },
          options: [
            {
              label: {
                en: 'Plants need different amounts of light',
                uk: 'Рослинам потрібне різне освітлення',
              },
            },
            {
              label: { en: 'DISTINCT doesn’t work on text', uk: 'DISTINCT не працює з текстом' },
              why: {
                en: 'It does: the other categories each appear once. Look at the light column instead.',
                uk: 'Працює: інші категорії трапляються по одному разу. Подивіться краще на колонку light.',
              },
            },
            { label: { en: 'The query has a mistake', uk: 'У запиті помилка' } },
          ],
          answer: 0,
          right: {
            en: 'Exactly. Each different pair of category and light appears once.',
            uk: 'Саме так. Кожна різна пара категорії й освітлення трапляється один раз.',
          },
          wrong: {
            en: 'Not quite. Look at the light column: each Plants row has a different value there.',
            uk: 'Не зовсім. Подивіться на колонку light: у кожному рядку Plants там інше значення.',
          },
        },
      },
    ],
  },
  {
    id: 'l1-lesson-order',
    title: { en: 'Sorting with ORDER BY', uk: 'Сортуємо за допомогою ORDER BY' },
    beforeTask: 11,
    steps: [
      {
        title: { en: 'Choosing the order', uk: 'Обираємо порядок' },
        text: {
          en: 'Without instructions, the database returns rows in whatever order suits it. It often looks like the order they were added, but nothing guarantees it. When order matters, say so with **ORDER BY** at the end of the query.',
          uk: 'Без вказівок база даних повертає рядки в тому порядку, який зручний їй. Часто це схоже на порядок, у якому їх додавали, але ніхто цього не гарантує. Якщо порядок важливий, скажіть про це за допомогою **ORDER BY** у кінці запиту.',
        },
        example: {
          sql: 'SELECT name, price\nFROM products\nORDER BY price;',
          show: 'live',
          rows: 6,
        },
        check: {
          question: { en: 'Where does ORDER BY go?', uk: 'Де пишуть ORDER BY?' },
          options: [
            {
              label: { en: 'Right after SELECT', uk: 'Одразу після SELECT' },
              why: {
                en: 'After SELECT come the columns. ORDER BY waits until the table has been named.',
                uk: 'Після SELECT ідуть колонки. ORDER BY чекає, поки не буде вказано таблицю.',
              },
            },
            { label: { en: 'After FROM, at the end', uk: 'Після FROM, у кінці' } },
          ],
          answer: 1,
          right: {
            en: 'Yes: first say what and where, then in what order.',
            uk: 'Так: спершу що й звідки, а тоді в якому порядку.',
          },
          wrong: {
            en: 'Not quite. ORDER BY comes after FROM, at the end of the query.',
            uk: 'Не зовсім. ORDER BY іде після FROM, у кінці запиту.',
          },
        },
      },
      {
        title: { en: 'Smallest first, or largest first', uk: 'Від меншого чи від більшого' },
        text: {
          en: 'ORDER BY sorts from smallest to largest by default: cheapest first, A to Z, earliest date first. Add **DESC** after the column to flip it, largest first. ASC is the default, so you rarely need to write it.',
          uk: 'ORDER BY за замовчуванням сортує від меншого до більшого: спершу найдешевше, від A до Z, від найранішої дати. Додайте **DESC** після колонки, щоб перевернути порядок: спершу найбільше. ASC — це порядок за замовчуванням, тож його рідко пишуть.',
        },
        example: {
          sql: 'SELECT name, price\nFROM products\nORDER BY price DESC;',
          show: 'live',
          rows: 5,
        },
        check: {
          question: {
            en: 'Maya wants the products we have most of at the top. Which ORDER BY does that?',
            uk: 'Мая хоче бачити вгорі товари, яких у нас найбільше. Який ORDER BY це зробить?',
          },
          options: [
            {
              label: 'ORDER BY stock',
              why: {
                en: 'That puts the smallest stock first: the out-of-stock products would be at the top.',
                uk: 'Так угорі буде найменший запас: першими стануть товари, яких немає на складі.',
              },
            },
            { label: 'ORDER BY stock DESC' },
            {
              label: 'ORDER BY DESC stock',
              why: {
                en: 'Close, but DESC goes after the column name.',
                uk: 'Майже, але DESC пишуть після назви колонки.',
              },
            },
          ],
          answer: 1,
          right: {
            en: 'Right: DESC after the column puts the largest values first.',
            uk: 'Правильно: DESC після колонки ставить найбільші значення першими.',
          },
          wrong: {
            en: 'Not quite. Add DESC after the column to put the largest first.',
            uk: 'Не зовсім. Додайте DESC після колонки, щоб найбільші були першими.',
          },
        },
      },
      {
        title: { en: 'Text sorts alphabetically', uk: 'Текст сортується за абеткою' },
        text: {
          en: 'Text columns sort from A to Z, and DESC turns that into Z to A. Here are the names in reverse order.',
          uk: 'Текстові колонки сортуються від A до Z, а DESC перетворює це на від Z до A. Ось назви у зворотному порядку.',
        },
        example: { sql: 'SELECT name\nFROM products\nORDER BY name DESC;', show: 'live', rows: 4 },
        check: {
          question: {
            en: 'And without DESC, which product comes first with `ORDER BY name`?',
            uk: 'А без DESC: який товар буде першим з `ORDER BY name`?',
          },
          options: [
            { label: 'Bird of Paradise' },
            {
              label: 'Boston Fern',
              why: {
                en: 'Close: both start with B, but “Bi” comes before “Bo”.',
                uk: 'Майже: обидві назви починаються з B, але «Bi» йде раніше за «Bo».',
              },
            },
            {
              label: 'ZZ Plant',
              why: {
                en: 'That’s first with DESC. Without it, A to Z puts the Z last.',
                uk: 'Він перший із DESC. Без нього, від A до Z, Z буде в кінці.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: “Bi” comes before “Bo”, so Bird of Paradise leads.',
            uk: 'Так: «Bi» йде раніше за «Bo», тож першою буде Bird of Paradise.',
          },
          wrong: {
            en: 'Not quite. Compare the names letter by letter, from A to Z.',
            uk: 'Не зовсім. Порівнюйте назви літера за літерою, від A до Z.',
          },
        },
      },
      {
        title: {
          en: 'Breaking ties with a second column',
          uk: 'Друга колонка для однакових значень',
        },
        text: {
          en: 'When rows tie, add a second column to decide between them: `ORDER BY category, price` sorts by category, then by price inside each category. Each column can have its own direction: `ORDER BY category, price DESC`.',
          uk: 'Коли значення однакові, додайте другу колонку, щоб розставити рядки: `ORDER BY category, price` сортує за категорією, а всередині кожної категорії — за ціною. Кожна колонка може мати власний напрямок: `ORDER BY category, price DESC`.',
        },
        example: {
          sql: 'SELECT category, name, price\nFROM products\nORDER BY category, price;',
          show: 'live',
          rows: 8,
        },
        check: {
          question: {
            en: 'Three products cost 24.0. With `ORDER BY price, name`, how are those three arranged?',
            uk: 'Три товари коштують 24.0. Як їх буде розставлено з `ORDER BY price, name`?',
          },
          options: [
            { label: { en: 'Alphabetically', uk: 'За абеткою' } },
            {
              label: { en: 'In any order', uk: 'У довільному порядку' },
              why: {
                en: 'That’s what happens with `ORDER BY price` alone. The second column decides ties.',
                uk: 'Так буде лише з `ORDER BY price`. Друга колонка вирішує, як розставити однакові.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: the second column decides whenever the first one ties.',
            uk: 'Так: друга колонка вирішує щоразу, коли перша однакова.',
          },
          wrong: {
            en: 'Not quite. The second column, name, decides the order of the tied rows.',
            uk: 'Не зовсім. Друга колонка, name, визначає порядок однакових рядків.',
          },
        },
      },
      {
        title: { en: 'Sort by what you calculate', uk: 'Сортування за обчисленням' },
        text: {
          en: 'You can sort by a calculated column too, using the name you gave it with AS. This shows our best earners per sale at the top.',
          uk: 'Сортувати можна й за обчисленою колонкою, використовуючи назву, яку ви дали їй через AS. Так угорі опиняться товари, що приносять найбільше з кожного продажу.',
        },
        example: {
          sql: 'SELECT name, price - cost AS margin\nFROM products\nORDER BY margin DESC;',
          show: 'live',
          rows: 5,
        },
      },
    ],
  },
  {
    id: 'l1-lesson-limit',
    title: { en: 'Top lists with LIMIT', uk: 'Топ-списки з LIMIT' },
    beforeTask: 14,
    steps: [
      {
        title: { en: 'LIMIT keeps the first rows', uk: 'LIMIT залишає перші рядки' },
        text: {
          en: '**LIMIT** goes at the very end and keeps only the first rows of the result. `LIMIT 3` means at most three rows.',
          uk: '**LIMIT** пишуть у самому кінці, і він залишає лише перші рядки результату. `LIMIT 3` означає щонайбільше три рядки.',
        },
        example: { sql: 'SELECT name, price\nFROM products\nLIMIT 3;', show: 'live' },
        check: {
          question: {
            en: 'How many rows can `LIMIT 5` return?',
            uk: 'Скільки рядків може повернути `LIMIT 5`?',
          },
          options: [
            {
              label: { en: 'Always exactly 5', uk: 'Завжди рівно 5' },
              why: {
                en: 'Not always: if fewer rows are there, you get fewer. LIMIT is a maximum.',
                uk: 'Не завжди: якщо рядків менше, ви отримаєте менше. LIMIT — це максимум.',
              },
            },
            { label: { en: 'At most 5', uk: 'Щонайбільше 5' } },
          ],
          answer: 1,
          right: {
            en: 'Yes: LIMIT is a maximum, never a minimum.',
            uk: 'Так: LIMIT — це максимум, а не мінімум.',
          },
          wrong: {
            en: 'Not quite. LIMIT is a maximum.',
            uk: 'Не зовсім. LIMIT — це максимум.',
          },
        },
      },
      {
        title: { en: 'Sort first, then limit', uk: 'Спершу сортуємо, тоді обмежуємо' },
        text: {
          en: 'On its own, LIMIT keeps whichever rows happen to come first, which isn’t a meaningful choice. Sort first, then limit, and you get a real top list: the three most expensive products, the five cheapest, and so on.',
          uk: 'Сам по собі LIMIT залишає ті рядки, які випадково йдуть першими, а це не має сенсу. Спершу відсортуйте, тоді обмежте — і вийде справжній топ-список: три найдорожчі товари, п’ять найдешевших тощо.',
        },
        example: {
          sql: 'SELECT name, price\nFROM products\nORDER BY price DESC\nLIMIT 3;',
          show: 'live',
        },
        check: {
          question: {
            en: 'Maya wants the 5 products with the lowest stock. Which query?',
            uk: 'Мая хоче бачити 5 товарів із найменшим запасом. Який запит?',
          },
          options: [
            {
              label: 'SELECT name, stock FROM products LIMIT 5',
              why: {
                en: 'That takes five products in no particular order. Sort by stock first.',
                uk: 'Так ви отримаєте п’ять товарів у довільному порядку. Спершу відсортуйте за запасом.',
              },
            },
            { label: 'SELECT name, stock FROM products ORDER BY stock LIMIT 5' },
            {
              label: 'SELECT name, stock FROM products ORDER BY stock DESC LIMIT 5',
              why: {
                en: 'DESC puts the largest stock first, so you’d get the five best-stocked products.',
                uk: 'DESC ставить першим найбільший запас, тож ви отримаєте п’ять товарів, яких найбільше.',
              },
            },
          ],
          answer: 1,
          right: {
            en: 'Right: sort from lowest stock, then keep five.',
            uk: 'Правильно: сортуємо від найменшого запасу й залишаємо п’ять.',
          },
          wrong: {
            en: 'Not quite. Sort from the lowest stock, then keep five.',
            uk: 'Не зовсім. Відсортуйте від найменшого запасу, а тоді залиште п’ять.',
          },
        },
      },
      {
        title: { en: 'The parts of a query, in order', uk: 'Частини запиту по порядку' },
        text: {
          en: 'The parts of a query always go in the same order. You’ll add WHERE in Level 2 and GROUP BY in Level 3, each in its own place.',
          uk: 'Частини запиту завжди йдуть в одному й тому самому порядку. На рівні 2 ви додасте WHERE, а на рівні 3 — GROUP BY, кожен на своє місце.',
        },
        example: {
          sql: 'SELECT name, price\nFROM products\nORDER BY price DESC\nLIMIT 3;',
          show: {
            columns: [
              { label: { en: 'Part', uk: 'Частина' }, codeCells: true },
              { label: { en: 'What it says', uk: 'Що вона каже' } },
            ],
            rows: [
              { cells: ['SELECT', { en: 'which columns', uk: 'які колонки' }] },
              { cells: ['FROM', { en: 'from which table', uk: 'з якої таблиці' }] },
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
              label: 'SELECT name FROM products LIMIT 3 ORDER BY name',
              why: {
                en: 'LIMIT always comes last, after ORDER BY.',
                uk: 'LIMIT завжди йде останнім, після ORDER BY.',
              },
            },
            { label: 'SELECT name FROM products ORDER BY name LIMIT 3' },
            {
              label: 'SELECT name ORDER BY name FROM products LIMIT 3',
              why: {
                en: 'FROM comes right after the columns, before ORDER BY.',
                uk: 'FROM іде одразу після колонок, перед ORDER BY.',
              },
            },
          ],
          answer: 1,
          right: {
            en: 'Yes: SELECT, FROM, ORDER BY, LIMIT.',
            uk: 'Так: SELECT, FROM, ORDER BY, LIMIT.',
          },
          wrong: {
            en: 'Not quite. The order is SELECT, FROM, ORDER BY, LIMIT.',
            uk: 'Не зовсім. Порядок такий: SELECT, FROM, ORDER BY, LIMIT.',
          },
        },
      },
    ],
  },
]
