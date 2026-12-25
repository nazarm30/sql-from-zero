import type { Lesson } from '../types'

/** Olena's lesson for Level 0 · Welcome to Fern & Fig. */
export const level0Lessons: Lesson[] = [
  {
    id: 'l0-lesson-welcome',
    title: { en: 'Why the shop needs a database', uk: 'Навіщо магазину база даних' },
    beforeTask: 1,
    steps: [
      {
        title: {
          en: 'Welcome to Fern & Fig: from spreadsheets to a database',
          uk: 'Вітаємо у Fern & Fig: від таблиць Excel до бази даних',
        },
        text: {
          en: "Hi, I'm Olena, a senior data analyst here and your mentor this season. Maya started Fern & Fig in 2022 as a Saturday stall at a farmers market and kept everything in spreadsheets. Now the online shop ships across the US and Canada, the spreadsheets can't keep up, and all the data has moved into a database. That's why you're here.",
          uk: 'Привіт, я Олена, старша аналітикиня даних і ваша менторка на цей сезон. Мая заснувала Fern & Fig у 2022 році як суботній прилавок на фермерському ринку й вела все в таблицях Excel. Тепер онлайн-магазин доставляє по всіх США й Канаді, таблиці вже не справляються, і всі дані переїхали в базу даних. Саме тому ви тут.',
        },
        check: {
          question: {
            en: 'Why did Fern & Fig move its data into a database?',
            uk: 'Чому Fern & Fig переніс свої дані в базу даних?',
          },
          options: [
            {
              label: {
                en: 'The shop outgrew its spreadsheets',
                uk: 'Магазин переріс свої таблиці',
              },
            },
            {
              label: {
                en: 'Maya stopped selling at the market',
                uk: 'Мая перестала торгувати на ринку',
              },
              why: {
                en: 'Not at all: the stall still runs every Saturday. The online shop is what made the data grow.',
                uk: 'Зовсім ні: прилавок і далі працює щосуботи. Даних стало більше через онлайн-магазин.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Exactly. More orders, more customers, more data: a database handles that easily.',
            uk: 'Саме так. Більше замовлень, більше клієнтів, більше даних — база даних із цим легко впорається.',
          },
          wrong: {
            en: 'Not quite. The shop grew, and the spreadsheets couldn’t keep up.',
            uk: 'Не зовсім. Магазин виріс, і таблиці перестали справлятися.',
          },
        },
      },
      {
        title: { en: 'A database is a set of tables', uk: 'База даних — це набір таблиць' },
        text: {
          en: 'A database keeps its data in **tables**, and each table is about one kind of thing. You start with one: `products`. It has a **row** for each product and a **column** for each fact about it, like its name, category and price.\n\nHere are its first rows. Read a row from left to right, and you learn everything we know about one product. Customers, orders and more will arrive as the season goes on.',
          uk: 'База даних зберігає дані в **таблицях**, і кожна таблиця — про щось одне. Ви почнете з однієї: `products`. У ній по **рядку** на кожен товар і по **колонці** на кожен факт про нього: назву, категорію, ціну тощо.\n\nОсь її перші рядки. Прочитайте рядок зліва направо — і дізнаєтеся все, що ми знаємо про один товар. Клієнти, замовлення та інше з’являться пізніше в сезоні.',
        },
        example: { sql: 'SELECT *\nFROM products;', show: 'live', rows: 4 },
        check: {
          question: {
            en: 'In the `products` table, what is one row?',
            uk: 'Що таке один рядок у таблиці `products`?',
          },
          options: [
            { label: { en: 'One product', uk: 'Один товар' } },
            {
              label: { en: 'One fact, like a price', uk: 'Один факт, наприклад ціна' },
              why: {
                en: 'That’s a column: each column holds one kind of fact for every product.',
                uk: 'Це колонка: кожна колонка містить один вид фактів для всіх товарів.',
              },
            },
            {
              label: { en: 'One category', uk: 'Одна категорія' },
              why: {
                en: 'Not quite: several rows share the same category. Each row is a single product.',
                uk: 'Не зовсім: у кількох рядків може бути одна категорія. Кожен рядок — це окремий товар.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: one row per product, one column per fact about it.',
            uk: 'Так: по рядку на кожен товар, по колонці на кожен факт про нього.',
          },
          wrong: {
            en: 'Not quite. Each row is one product.',
            uk: 'Не зовсім. Кожен рядок — це один товар.',
          },
        },
      },
      {
        title: { en: 'SQL is how you ask', uk: 'SQL — це мова запитань' },
        text: {
          en: 'SQL is the language for asking a database questions. You write a **query**, and the database answers with a table. Queries read almost like English. Take `SELECT * FROM products` in two parts: `SELECT *` says “show every column”, and `FROM products` says “from the products table”. Right after SELECT, the star `*` always means every column.',
          uk: 'SQL — це мова, якою ставлять запитання базі даних. Ви пишете **запит**, а база даних відповідає таблицею. Запити читаються майже як англійські речення. Розберімо `SELECT * FROM products` на дві частини: `SELECT *` каже «покажи всі колонки», а `FROM products` — «з таблиці products». Одразу після SELECT зірочка `*` завжди означає всі колонки.',
        },
        check: {
          question: {
            en: 'What does `*` mean in `SELECT * FROM products`?',
            uk: 'Що означає `*` у запиті `SELECT * FROM products`?',
          },
          options: [
            { label: { en: 'Every column', uk: 'Усі колонки' } },
            {
              label: { en: 'Multiply', uk: 'Помножити' },
              why: {
                en: 'In a calculation it does multiply, like `price * 2`. Right after SELECT, it means every column.',
                uk: 'В обчисленнях вона справді множить, як у `price * 2`. Але одразу після SELECT вона означає всі колонки.',
              },
            },
            {
              label: { en: 'Only the important rows', uk: 'Лише важливі рядки' },
              why: {
                en: 'The star picks columns, not rows. You’ll learn to pick rows with WHERE in Level 2.',
                uk: 'Зірочка вибирає колонки, а не рядки. Вибирати рядки за допомогою WHERE ви навчитеся на рівні 2.',
              },
            },
          ],
          answer: 0,
          right: { en: 'Right: every column.', uk: 'Правильно: усі колонки.' },
          wrong: {
            en: 'Not quite. Right after SELECT, `*` means every column.',
            uk: 'Не зовсім. Одразу після SELECT `*` означає всі колонки.',
          },
        },
      },
      {
        title: { en: 'How tasks work', uk: 'Як працюють завдання' },
        text: {
          en: 'Each task starts with a message from someone at Fern & Fig. Write a query in the editor, press **Run** to see what it returns, and press **Check answer** when you think it’s right. Stuck? There are hints, and you can open a lesson like this one any time. All levels are open, but going in order works best.',
          uk: 'Кожне завдання починається з повідомлення від когось із Fern & Fig. Напишіть запит у редакторі, натисніть **Виконати**, щоб побачити результат, і **Перевірити**, коли вважаєте, що відповідь правильна. Застрягли? Є підказки, а урок на зразок цього можна відкрити будь-коли. Усі рівні відкриті, але найкраще проходити їх по порядку.',
        },
      },
    ],
  },
]
