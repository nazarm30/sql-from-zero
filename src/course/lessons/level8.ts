import type { Lesson } from '../types'

/** Olena's lesson for Level 8 · Season review. */
export const level8Lessons: Lesson[] = [
  {
    id: 'l8-lesson-big-questions',
    title: { en: 'Answering a big question', uk: 'Як відповісти на велике питання' },
    beforeTask: 1,
    steps: [
      {
        title: {
          en: 'A plan for any big question: think in the order the database works',
          uk: 'План для будь-якого великого питання: думайте в тому порядку, у якому працює база даних',
        },
        text: {
          en: 'Big questions feel hard because everything arrives at once. Don’t start with SELECT. Take the question apart in the order the database works: where the data is, which rows count, what to group by, which groups to keep, what to show, and in what order. Write one part at a time and run it to see if it’s right before you add the next.',
          uk: 'Великі питання здаються складними, бо все навалюється одразу. Не починайте з SELECT. Розкладіть питання в тому порядку, у якому працює база даних: де дані, які рядки рахуються, за чим групувати, які групи залишити, що показати і в якому порядку. Пишіть по одній частині й запускайте, щоб перевірити її, перш ніж додати наступну.',
        },
        example: {
          lead: {
            en: 'The questions to ask yourself, and the part of the query each one becomes:',
            uk: 'Питання, які варто собі поставити, і частина запиту, на яку перетворюється кожне:',
          },
          sql: "SELECT p.category, ROUND(SUM(oi.quantity * oi.unit_price), 2) AS revenue\nFROM order_items oi\nJOIN orders o ON o.order_id = oi.order_id\nJOIN products p ON p.product_id = oi.product_id\nWHERE o.status <> 'Cancelled'\nGROUP BY p.category\nORDER BY revenue DESC;",
          show: {
            columns: [
              { label: { en: 'Ask yourself', uk: 'Запитайте себе' } },
              { label: { en: 'Part', uk: 'Частина' }, codeCells: true },
            ],
            rows: [
              { cells: [{ en: 'Where is the data?', uk: 'Де дані?' }, 'FROM, JOIN'] },
              { cells: [{ en: 'Which rows count?', uk: 'Які рядки рахуються?' }, 'WHERE'] },
              { cells: [{ en: 'One row per what?', uk: 'По рядку на що?' }, 'GROUP BY'] },
              { cells: [{ en: 'Which groups stay?', uk: 'Які групи залишаються?' }, 'HAVING'] },
              {
                cells: [{ en: 'What do I show?', uk: 'Що я показую?' }, 'SELECT'],
                highlight: true,
              },
              {
                cells: [
                  { en: 'In what order, and how many?', uk: 'У якому порядку і скільки?' },
                  'ORDER BY, LIMIT',
                ],
              },
            ],
          },
        },
        check: {
          question: {
            en: 'Maya asks for revenue per city, not counting cancelled orders. Which part handles “not counting cancelled orders”?',
            uk: 'Мая просить виторг за містами без скасованих замовлень. Яка частина відповідає за «без скасованих замовлень»?',
          },
          options: [
            { label: 'WHERE' },
            {
              label: 'GROUP BY',
              why: {
                en: 'GROUP BY makes one row per city. Leaving rows out is WHERE’s job.',
                uk: 'GROUP BY робить по рядку на місто. Відкидати рядки — робота WHERE.',
              },
            },
            {
              label: 'HAVING',
              why: {
                en: 'HAVING filters whole groups. A cancelled order is a single row, so WHERE.',
                uk: 'HAVING фільтрує цілі групи. Скасоване замовлення — це окремий рядок, тож WHERE.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Right: which rows count is always WHERE.',
            uk: 'Правильно: які рядки рахуються — це завжди WHERE.',
          },
          wrong: {
            en: 'Not quite. Deciding which rows count is WHERE.',
            uk: 'Не зовсім. Вирішувати, які рядки рахуються, — це WHERE.',
          },
        },
      },
      {
        title: { en: 'Check before you send', uk: 'Перевірте, перш ніж надіслати' },
        text: {
          en: 'Before you hand Maya a number, check it against the traps you’ve met this season. They catch even experienced analysts.',
          uk: 'Перш ніж передати Маї число, перевірте його на пастки, які ви зустріли цього сезону. Вони ловлять навіть досвідчених аналітиків.',
        },
        example: {
          lead: {
            en: 'These traps are all from earlier levels. Come back to this list whenever a number looks strange:',
            uk: 'Усі ці пастки — з попередніх рівнів. Повертайтеся до цього списку щоразу, коли число здається дивним:',
          },
          sql: "SELECT c.source,\n       ROUND(1.0 * SUM(oi.quantity * oi.unit_price)\n             / COUNT(DISTINCT c.customer_id), 2) AS revenue_per_customer\nFROM customers c\nJOIN orders o ON o.customer_id = c.customer_id\nJOIN order_items oi ON oi.order_id = o.order_id\nWHERE o.status <> 'Cancelled'\nGROUP BY c.source;",
          show: {
            columns: [
              { label: { en: 'Check', uk: 'Перевірка' } },
              { label: { en: 'Watch out for', uk: 'На що зважати' } },
            ],
            rows: [
              {
                cells: [
                  { en: 'Cancelled orders', uk: 'Скасовані замовлення' },
                  {
                    en: "they never count: WHERE status <> 'Cancelled'",
                    uk: "вони не рахуються: WHERE status <> 'Cancelled'",
                  },
                ],
              },
              {
                cells: [
                  { en: 'Multiplied rows', uk: 'Розмножені рядки' },
                  {
                    en: 'after a join, count with COUNT(DISTINCT …)',
                    uk: 'після з’єднання рахуйте через COUNT(DISTINCT …)',
                  },
                ],
                highlight: true,
              },
              {
                cells: [
                  { en: 'Whole-number division', uk: 'Ділення цілих чисел' },
                  {
                    en: 'multiply by 1.0 or 100.0 before dividing',
                    uk: 'множте на 1.0 або 100.0 до ділення',
                  },
                ],
              },
              {
                cells: [
                  { en: 'NULLs', uk: 'NULL' },
                  {
                    en: 'empty groups and IS NULL, not = NULL',
                    uk: 'порожні групи та IS NULL, а не = NULL',
                  },
                ],
              },
            ],
          },
        },
        check: {
          question: {
            en: 'After joining customers, orders and order_items, how do you count customers?',
            uk: 'Як порахувати клієнтів після з’єднання customers, orders і order_items?',
          },
          options: [
            { label: 'COUNT(DISTINCT c.customer_id)' },
            {
              label: 'COUNT(*)',
              why: {
                en: 'That counts the joined rows, one per order line, so busy customers count many times.',
                uk: 'Так порахуються з’єднані рядки, по одному на рядок замовлення, тож активні клієнти порахуються багато разів.',
              },
            },
          ],
          answer: 0,
          right: {
            en: 'Yes: each customer once, however many lines they have.',
            uk: 'Так: кожен клієнт один раз, хоч би скільки в нього рядків.',
          },
          wrong: {
            en: 'Not quite. The join repeats customers, so count them with DISTINCT.',
            uk: 'Не зовсім. З’єднання повторює клієнтів, тож рахуйте їх із DISTINCT.',
          },
        },
      },
      {
        title: { en: 'Now it’s your turn', uk: 'Тепер ваша черга' },
        text: {
          en: 'The Season review is all Challenges: you write every query on your own, with the skills you already have. If a task needs something that’s easy to forget, Maya will remind you in her message. The last question is Maya’s decision, and your numbers make it. Good luck!',
          uk: 'Підсумки сезону — це самі лише виклики: кожен запит ви пишете самостійно, з навичками, які у вас уже є. Якщо в завданні потрібне щось, про що легко забути, Мая нагадає про це у своєму повідомленні. Останнє питання — рішення Маї, і ухвалять його ваші цифри. Успіхів!',
        },
      },
    ],
  },
]
