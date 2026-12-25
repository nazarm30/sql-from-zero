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
        title: {
          en: 'How data is stored: a table is rows and columns',
          uk: 'Як зберігаються дані: таблиця — це рядки й колонки',
        },
        text: {
          en: "Welcome to your first real day. Maya's questions today are all about the `products` table: one **row** for each product and one **column** for each fact about it. Every value sits where a row and a column meet: the Monstera’s price is in the Monstera’s row, in the `price` column. Here are the table’s first rows again; let's take the query apart.",
          uk: 'Ласкаво просимо у ваш перший справжній робочий день. Сьогодні всі питання Маї стосуються таблиці `products`: по одному **рядку** на кожен товар і по одній **колонці** на кожен факт про нього. Кожне значення стоїть на перетині рядка й колонки: ціна Monstera — у рядку Monstera, у колонці `price`. Ось знову перші рядки таблиці — розберімо запит на частини.',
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
          en: 'Every query answers two questions: **what** you want to see and **where** it is stored. SELECT says what: the columns you want. FROM says where: the table they are in. The result shows only the columns you listed, in the order you listed them.',
          uk: 'Кожен запит відповідає на два питання: **що** ви хочете побачити і **де** воно зберігається. SELECT каже, що саме: потрібні колонки. FROM каже, де: у якій вони таблиці. У результаті будуть лише перелічені колонки, у тому порядку, в якому ви їх перелічили.',
        },
        syntax: {
          form: {
            en: 'SELECT column, another_column\nFROM table_name;',
            uk: 'SELECT колонка, інша_колонка\nFROM таблиця;',
          },
          parts: [
            {
              name: { en: 'column', uk: 'колонка' },
              about: { en: 'The column you want to see.', uk: 'Колонка, яку ви хочете побачити.' },
            },
            {
              name: { en: 'another_column', uk: 'інша_колонка' },
              about: {
                en: 'More columns, as many as you like, with a comma between them. No comma after the last one.',
                uk: 'Ще колонки, скільки завгодно, через кому. Після останньої коми немає.',
              },
              optional: true,
            },
            {
              name: { en: 'FROM table_name', uk: 'FROM таблиця' },
              about: { en: 'The table those columns are in.', uk: 'Таблиця, у якій ці колонки.' },
            },
          ],
        },
        example: {
          lead: {
            en: 'We want two columns, `name` and `price`, and both are in the `products` table:',
            uk: 'Нам потрібні дві колонки, `name` і `price`, і обидві — у таблиці `products`:',
          },
          sql: 'SELECT name, price\nFROM products;',
          show: 'live',
          rows: 5,
        },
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
          en: "`*` is a shortcut for every column, in the table's own order. It's handy for a first look at a table you don’t know yet. But to answer a question, list only the columns it needs: the result is easier to read, and nobody has to search for the answer among eight columns.",
          uk: '`*` — це скорочення для всіх колонок у тому порядку, як вони йдуть у таблиці. Це зручно, щоб уперше роздивитися незнайому таблицю. А щоб відповісти на питання, перелічуйте лише ті колонки, які для нього потрібні: так результат легше читати, і нікому не доведеться шукати відповідь серед восьми колонок.',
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
          en: "SQL doesn't mind capital letters or line breaks: `select name from products` works just as well. We write SQL’s own words, like SELECT and FROM, in CAPITALS and start each part on a new line, because it's easier to read. These words are called **keywords**. A semicolon `;` marks the end of a query. Here it's optional, but it's a good habit.",
          uk: 'SQL байдуже до великих літер і переносів рядків: `select name from products` теж спрацює. Власні слова SQL, як-от SELECT і FROM, ми пишемо ВЕЛИКИМИ літерами й починаємо кожну частину з нового рядка, бо так легше читати. Такі слова називають **ключовими**. Крапка з комою `;` позначає кінець запиту. Тут вона необов’язкова, але це корисна звичка.',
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
        title: {
          en: 'Making results easier to read: AS renames a column',
          uk: 'Щоб результат було легше читати: AS перейменовує колонку',
        },
        text: {
          en: "Column names are chosen for the database, not for the reader. `price` is clear to us, but someone reading a price list may wonder: price in what? **AS** gives a column a new name **in the result**. The table itself doesn't change. Use it when a name could confuse the reader, or when someone asks for specific names.",
          uk: 'Назви колонок вибирають для бази даних, а не для читача. Нам `price` зрозуміло, але людина, що читає прайс-лист, може спитати: ціна в чому? **AS** дає колонці нову назву **в результаті**. Сама таблиця не змінюється. Використовуйте його, коли назва може заплутати читача або коли хтось просить конкретні назви.',
        },
        syntax: {
          form: {
            en: 'SELECT column AS new_name\nFROM table_name;',
            uk: 'SELECT колонка AS нова_назва\nFROM таблиця;',
          },
          parts: [
            {
              name: { en: 'column', uk: 'колонка' },
              about: { en: 'The column to rename.', uk: 'Колонка, яку перейменовуємо.' },
            },
            {
              name: { en: 'AS new_name', uk: 'AS нова_назва' },
              about: {
                en: 'What to call it in the result. Use an underscore instead of a space: `price_usd`.',
                uk: 'Як назвати її в результаті. Замість пробілу ставте підкреслення: `price_usd`.',
              },
            },
          ],
        },
        example: {
          lead: {
            en: 'Here `name` becomes `product`, and `price` becomes `price_usd`:',
            uk: 'Тут `name` стає `product`, а `price` — `price_usd`:',
          },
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
          en: 'You can calculate right in SELECT: `+` adds, `-` subtracts, `*` multiplies and `/` divides. SQL works out the answer for every row, using that row’s own values.\n\nThe star has two jobs, and its place tells them apart: right after SELECT it means every column, and between two values it means “multiply”.',
          uk: 'Рахувати можна прямо в SELECT: `+` додає, `-` віднімає, `*` множить, а `/` ділить. SQL обчислює відповідь для кожного рядка, беручи значення саме цього рядка.\n\nУ зірочки дві ролі, і їх видно з місця: одразу після SELECT вона означає всі колонки, а між двома значеннями — «помножити».',
        },
        example: {
          lead: {
            en: 'The price minus the cost is what we keep from each sale. Look at the last column’s name: SQL names it after the formula, which isn’t very friendly.',
            uk: 'Ціна мінус собівартість — це те, що залишається нам із кожного продажу. Подивіться на назву останньої колонки: SQL називає її за формулою, а це не дуже зручно.',
          },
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
          en: 'AS works for calculations too. Write it right after the formula, and the column gets a proper name, so the result explains itself. The money left after costs is usually called the **margin**, so that’s a good name here.',
          uk: 'AS працює і з обчисленнями. Напишіть його одразу після формули — і колонка отримає нормальну назву, а результат говоритиме сам за себе. Гроші, що залишаються після витрат, зазвичай називають **маржею** (margin), тож ця назва тут доречна.',
        },
        syntax: {
          form: { en: 'formula AS new_name', uk: 'формула AS нова_назва' },
          parts: [
            {
              name: { en: 'formula', uk: 'формула' },
              about: {
                en: 'Any calculation with columns and numbers, like `price - cost`.',
                uk: 'Будь-яке обчислення з колонками й числами, наприклад `price - cost`.',
              },
            },
            {
              name: { en: 'AS new_name', uk: 'AS нова_назва' },
              about: {
                en: 'The column’s name in the result. Without it, the formula itself becomes the name.',
                uk: 'Назва колонки в результаті. Без неї назвою стане сама формула.',
              },
              optional: true,
            },
          ],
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
        title: {
          en: 'Why results have repeats: there’s one row per product',
          uk: 'Звідки беруться повтори: по рядку на кожен товар',
        },
        text: {
          en: 'Ask for the category of our products, and you might expect a short list: Plants, Pots, Care, Accessories. But `SELECT category FROM products` shows the category of **every** product. We have 30 products, so you get 30 rows, and most of them say the same thing.',
          uk: 'Якщо спитати про категорії наших товарів, можна очікувати на короткий список: Plants, Pots, Care, Accessories. Але `SELECT category FROM products` показує категорію **кожного** товару. У нас 30 товарів, тож ви отримаєте 30 рядків, і більшість із них однакові.',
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
          en: "**DISTINCT** removes the repeats, so each value is shown once. It goes right after SELECT. Going down the column, SQL keeps a value only when it hasn't seen it yet.",
          uk: '**DISTINCT** прибирає повтори, тож кожне значення показано один раз. Його пишуть одразу після SELECT. Ідучи колонкою вниз, SQL залишає значення, лише якщо ще його не бачив.',
        },
        syntax: {
          form: {
            en: 'SELECT DISTINCT column\nFROM table_name;',
            uk: 'SELECT DISTINCT колонка\nFROM таблиця;',
          },
          parts: [
            {
              name: 'DISTINCT',
              about: {
                en: 'Written once, right after SELECT.',
                uk: 'Пишеться один раз, одразу після SELECT.',
              },
            },
            {
              name: { en: 'column', uk: 'колонка' },
              about: {
                en: 'The column whose different values you want to see.',
                uk: 'Колонка, різні значення якої ви хочете побачити.',
              },
            },
          ],
        },
        example: {
          lead: {
            en: 'Follow SQL down the first rows, and see which ones it shows:',
            uk: 'Пройдіться разом із SQL першими рядками й подивіться, які з них він показує:',
          },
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
          en: 'DISTINCT can look at more than one column. Then it removes a row only when **all** its values repeat together. Plants with bright light and Plants with low light are two different pairs, so both stay.',
          uk: 'DISTINCT може дивитися на кілька колонок. Тоді він прибирає рядок лише тоді, коли повторюються **всі** його значення разом. Plants із яскравим світлом і Plants зі слабким — це дві різні пари, тож залишаються обидві.',
        },
        example: {
          lead: {
            en: 'Every pair of category and light appears once. Empty values show as NULL; more about them in Level 2.',
            uk: 'Кожна пара категорії й освітлення трапляється один раз. Порожні значення показано як NULL — про них поговоримо на рівні 2.',
          },
          sql: 'SELECT DISTINCT category, light\nFROM products;',
          show: 'live',
          rows: 8,
        },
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
        title: {
          en: 'Putting rows in order: ORDER BY sorts the result',
          uk: 'Упорядковуємо рядки: ORDER BY сортує результат',
        },
        text: {
          en: 'Without instructions, the database returns rows in whatever order suits it. It often looks like the order they were added, but nothing guarantees it. When order matters, for example in a price list, say so with **ORDER BY** at the end of the query.',
          uk: 'Без вказівок база даних повертає рядки в тому порядку, який зручний їй. Часто це схоже на порядок, у якому їх додавали, але ніхто цього не гарантує. Якщо порядок важливий, наприклад у прайс-листі, скажіть про це за допомогою **ORDER BY** у кінці запиту.',
        },
        syntax: {
          form: {
            en: 'SELECT column\nFROM table_name\nORDER BY column;',
            uk: 'SELECT колонка\nFROM таблиця\nORDER BY колонка;',
          },
          parts: [
            {
              name: { en: 'ORDER BY column', uk: 'ORDER BY колонка' },
              about: {
                en: 'The column to sort by. It doesn’t have to be one you show.',
                uk: 'Колонка, за якою сортувати. Її не обов’язково показувати в результаті.',
              },
            },
          ],
        },
        example: {
          lead: {
            en: 'The products again, this time sorted by price:',
            uk: 'Знову товари, цього разу відсортовані за ціною:',
          },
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
          en: 'ORDER BY goes from smallest to largest unless you say otherwise: cheapest first, A to Z, earliest date first. Add **DESC**, short for “descending”, after the column to turn it around: largest first, Z to A, latest date first.',
          uk: 'ORDER BY сортує від меншого до більшого, якщо не сказати інакше: спершу найдешевше, від A до Z, від найранішої дати. Додайте після колонки **DESC** (скорочення від descending, «за спаданням»), щоб перевернути порядок: спершу найбільше, від Z до A, від найпізнішої дати.',
        },
        syntax: {
          form: { en: 'ORDER BY column DESC', uk: 'ORDER BY колонка DESC' },
          parts: [
            {
              name: { en: 'column', uk: 'колонка' },
              about: { en: 'The column to sort by.', uk: 'Колонка, за якою сортувати.' },
            },
            {
              name: 'DESC',
              about: {
                en: 'Largest first. Leave it out, and you get smallest first. (ASC says “smallest first” out loud, but it’s the default, so people rarely write it.)',
                uk: 'Спершу найбільше. Без нього — спершу найменше. (ASC прямо каже «спершу найменше», але це й так порядок за замовчуванням, тож його рідко пишуть.)',
              },
              optional: true,
            },
          ],
        },
        example: {
          lead: {
            en: 'Now the most expensive product comes first:',
            uk: 'Тепер першим іде найдорожчий товар:',
          },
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
          en: 'ORDER BY works on text too. Text columns sort from A to Z, and DESC turns that into Z to A. Use it for lists where people look things up by name.',
          uk: 'ORDER BY працює і з текстом. Текстові колонки сортуються від A до Z, а DESC перетворює це на від Z до A. Це зручно для списків, у яких шукають за назвою.',
        },
        example: {
          lead: {
            en: 'Here are the names in reverse order:',
            uk: 'Ось назви у зворотному порядку:',
          },
          sql: 'SELECT name\nFROM products\nORDER BY name DESC;',
          show: 'live',
          rows: 4,
        },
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
          en: 'Sometimes several rows have the same value, for example three products that cost $24. Which of them comes first? Add a second column to decide. `ORDER BY category, price` sorts by category, and only inside each category by price. Each column can have its own direction: `ORDER BY category, price DESC`.',
          uk: 'Буває, що кілька рядків мають однакове значення, наприклад три товари по $24. Який із них буде першим? Щоб вирішити це, додайте другу колонку. `ORDER BY category, price` сортує за категорією, а вже всередині кожної категорії — за ціною. Кожна колонка може мати власний напрямок: `ORDER BY category, price DESC`.',
        },
        syntax: {
          form: {
            en: 'ORDER BY first_column, second_column',
            uk: 'ORDER BY перша_колонка, друга_колонка',
          },
          parts: [
            {
              name: { en: 'first_column', uk: 'перша_колонка' },
              about: { en: 'Sorted by this first.', uk: 'Спершу сортуємо за нею.' },
            },
            {
              name: { en: 'second_column', uk: 'друга_колонка' },
              about: {
                en: 'Decides only between rows where the first column is the same.',
                uk: 'Вирішує лише між рядками, де перша колонка однакова.',
              },
              optional: true,
            },
          ],
        },
        example: {
          lead: {
            en: 'Accessories come first, from the cheapest to the most expensive, then Care, and so on:',
            uk: 'Спершу йдуть Accessories від найдешевшого до найдорожчого, потім Care і так далі:',
          },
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
          en: 'You can also sort by something that isn’t in the table: a column you calculate. Give it a name with AS, then use that name in ORDER BY.',
          uk: 'Сортувати можна й за тим, чого в таблиці немає, — за обчисленою колонкою. Дайте їй назву через AS, а потім використайте цю назву в ORDER BY.',
        },
        example: {
          lead: {
            en: 'The products that earn us most per sale, at the top:',
            uk: 'Угорі — товари, що приносять найбільше з кожного продажу:',
          },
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
        title: {
          en: 'Showing only the top of a result: LIMIT keeps the first rows',
          uk: 'Лише початок результату: LIMIT залишає перші рядки',
        },
        text: {
          en: 'Often you don’t need the whole list, just its first few rows. **LIMIT** cuts the result off after the number of rows you ask for. It goes at the very end of the query.',
          uk: 'Часто потрібен не весь список, а лише кілька перших рядків. **LIMIT** обрізає результат після вказаної кількості рядків. Його пишуть у самому кінці запиту.',
        },
        syntax: {
          form: {
            en: 'SELECT column\nFROM table_name\nLIMIT number;',
            uk: 'SELECT колонка\nFROM таблиця\nLIMIT число;',
          },
          parts: [
            {
              name: { en: 'LIMIT number', uk: 'LIMIT число' },
              about: {
                en: 'The most rows to show. If the result is shorter than that, you simply get all of it.',
                uk: 'Скільки рядків показати щонайбільше. Якщо результат коротший, ви просто отримаєте його весь.',
              },
            },
          ],
        },
        example: {
          lead: { en: 'At most three rows:', uk: 'Щонайбільше три рядки:' },
          sql: 'SELECT name, price\nFROM products\nLIMIT 3;',
          show: 'live',
        },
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
          en: 'On its own, LIMIT keeps whichever rows happen to come first, which isn’t a meaningful choice. Sort first, then limit, and you get a real top list: the three most expensive products, the five cheapest, and so on. The direction decides which end you get: DESC gives the largest, and no DESC gives the smallest.',
          uk: 'Сам по собі LIMIT залишає ті рядки, які випадково йдуть першими, а це не має сенсу. Спершу відсортуйте, тоді обмежте — і вийде справжній топ-список: три найдорожчі товари, п’ять найдешевших тощо. Напрямок вирішує, який край ви отримаєте: із DESC — найбільші значення, без нього — найменші.',
        },
        example: {
          lead: {
            en: 'Sort by price, most expensive first, then keep three rows:',
            uk: 'Сортуємо за ціною від найдорожчого, а потім залишаємо три рядки:',
          },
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
          en: 'SQL is strict about one thing: the parts of a query always go in the same order. Mix them up, and you get an error. You don’t need every part each time, but the ones you use must keep this order. You’ll add WHERE in Level 2 and GROUP BY in Level 3, each in its own place.',
          uk: 'В одному SQL суворий: частини запиту завжди йдуть в одному й тому самому порядку. Переплутаєте — отримаєте помилку. Не всі частини потрібні щоразу, але ті, що є, мають зберігати цей порядок. На рівні 2 ви додасте WHERE, а на рівні 3 — GROUP BY, кожен на своє місце.',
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
