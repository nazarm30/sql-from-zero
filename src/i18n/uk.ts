import type { Dictionary } from './en'

/** Ukrainian interface text. Must have exactly the same keys as en.ts. */
export const uk: Dictionary = {
  'app.name': 'SQL з нуля',
  'app.tagline': 'Ваш перший сезон у Fern & Fig',
  'app.skipToContent': 'Перейти до змісту',

  'language.label': 'Мова',

  'home.eyebrow': 'Безкоштовний курс · працює у браузері',
  // Non-breaking spaces keep "з нуля" and "в магазині" together in the big headline.
  'home.title': 'Вивчайте SQL з\u00a0нуля, працюючи в\u00a0магазині рослин',
  'home.lead':
    'Ви щойно стали першим аналітиком даних у Fern & Fig. У Маї, Лео та Прії є питання, а відповіді — у даних. З кожною відповіддю ви опановуєте ще одну частинку SQL.',
  'home.noSignUp': 'без реєстрації',
  'home.start': 'Почати курс',
  'home.continue': 'Продовжити: {where}',
  'home.where': 'Рівень {level} · Завдання {number}',
  'home.allLevels': 'Усі рівні',
  'home.allDone': 'Ви розв’язали всі завдання курсу. Вітаємо, ви — аналітик!',
  'home.example': 'Приклад завдання з курсу',
  'home.steps.title': 'Як проходить навчання',
  'home.steps.lesson.title': 'Прочитайте короткий урок',
  'home.steps.lesson.body':
    'Олена, ваша менторка, пояснює по одній темі за раз на прикладах із даних магазину.',
  'home.steps.question.title': 'Дайте відповідь на справжнє питання',
  'home.steps.question.body':
    'Мая, Лео чи Прія хочуть щось дізнатися з даних. Ви пишете запит, який дає відповідь.',
  'home.steps.check.title': 'Одразу побачте, чи все правильно',
  'home.steps.check.body':
    'Відповідь перевіряється, щойно ви її надсилаєте. Застрягли? Відкрийте підказку або пропустіть завдання й поверніться до нього пізніше.',
  'home.band.title': 'Без встановлення і без реєстрації',
  'home.band.body':
    'Кожен запит виконується у вашому браузері, і там же зберігається ваш прогрес. Закрийте вкладку, а згодом продовжуйте з того самого місця.',

  'notFound.title': 'Цю сторінку не знайдено',
  'notFound.body': 'Ми не змогли знайти те, що ви шукали.',
  'notFound.back': 'Повернутися на початок',

  'footer.madeBy': 'Автор: {author}',
  'footer.dataNote': 'Дані для практики вигадані.',
  'footer.privacy': 'Конфіденційність',

  'consent.label': 'Вибір щодо cookie',
  'consent.title': 'Допоможіть нам покращити курс',
  'consent.body':
    'Чи можемо ми використовувати файли cookie Google Analytics, щоб бачити, як відвідувачі знаходять сайт і користуються ним? Статистика курсу рахується анонімно, без файлів cookie. Детальніше — на {privacy}.',
  'consent.privacyLink': 'сторінці конфіденційності',
  'consent.allow': 'Дозволити',
  'consent.deny': 'Ні, дякую',

  'privacy.title': 'Конфіденційність',
  'privacy.ga.granted': 'Google Analytics дозволено в цьому браузері.',
  'privacy.ga.denied': 'Google Analytics не дозволено в цьому браузері.',
  'privacy.ga.unset': 'Ви ще не обрали, тому Google Analytics вимкнено.',
  'privacy.ga.allow': 'Дозволити Google Analytics',
  'privacy.ga.deny': 'Не дозволяти',
  'privacy.stats.on': 'Статистику курсу ввімкнено в цьому браузері.',
  'privacy.stats.off': 'Статистику курсу вимкнено в цьому браузері.',
  'privacy.stats.turnOff': 'Вимкнути',
  'privacy.stats.turnOn': 'Увімкнути',
  'privacy.owner': 'У цьому браузері збережено ключ панелі, тому з нього нічого не рахується.',

  'count.rows': {
    one: '{count} рядок',
    few: '{count} рядки',
    many: '{count} рядків',
    other: '{count} рядка',
  },
  'count.rowsOutOf': {
    one: '{count} рядка',
    few: '{count} рядків',
    many: '{count} рядків',
    other: '{count} рядка',
  },
  'count.columns': {
    one: '{count} колонка',
    few: '{count} колонки',
    many: '{count} колонок',
    other: '{count} колонки',
  },

  'count.levels': {
    one: '{count} рівень',
    few: '{count} рівні',
    many: '{count} рівнів',
    other: '{count} рівня',
  },
  'count.tasks': {
    one: '{count} завдання',
    few: '{count} завдання',
    many: '{count} завдань',
    other: '{count} завдання',
  },
  'progress.tasks': {
    one: '{solved} з {count} завдання',
    few: '{solved} з {count} завдань',
    many: '{solved} з {count} завдань',
    other: '{solved} з {count} завдання',
  },

  'nav.levels': 'Рівні',
  'progress.label': 'Ваш прогрес: {progress}. Переглянути всі рівні',

  'levels.title': 'Рівні',
  'levels.lead': 'Усі рівні відкриті. Номери показують порядок, який ми радимо.',
  'levels.filter.label': 'Показати',
  'levels.filter.all': 'Усі {count}',
  'levels.filter.inProgress': 'У процесі',
  'levels.filter.notStarted': 'Не розпочаті',
  'levels.filter.empty': 'Тут поки немає рівнів.',

  'level.number': 'Рівень {number}',
  'level.status.done': 'Пройдено',
  'level.status.inProgress': 'У процесі',
  'level.status.comingSoon': 'Скоро',
  'level.final': 'Фінальний проєкт',
  'level.solvedOf': '{solved} з {total}',
  'level.finalNote': '{tasks}, без підказок',
  'level.back': 'Усі рівні',
  'level.tasks': 'Уроки й завдання',
  'level.comingSoon': 'Завдання для цього рівня ще пишуться. Незабаром вони з’являться тут.',
  'level.nextUp': 'Далі',
  'level.solved': 'розв’язано',
  'level.previous': 'Попередній рівень',
  'level.next': 'Наступний рівень',
  'level.newTables': 'Нові таблиці: {tables}',

  'sidebar.done': '{solved} з {total} виконано',
  'sidebar.note': 'Усі рівні відкриті. Радимо проходити їх по порядку.',

  'action.start': 'Почати',
  'action.continue': 'Продовжити',
  'action.review': 'Повторити',

  'lesson.label': 'Урок рівня {level}',
  'lesson.step': 'Крок {number} з {total}',
  'lesson.close': 'Закрити урок',
  'lesson.back': 'Назад',
  'lesson.next': 'Далі: {title}',
  'lesson.practise': 'До практики',
  'lesson.finish': 'Повернутися до рівня',
  'lesson.check': 'Швидка перевірка',
  'lesson.example': 'Приклад',
  'demo.title': 'Подивіться, як працює GROUP BY {column}',
  'demo.stages': 'Етапи анімації',
  'demo.rows': 'Рядки',
  'demo.groups': 'Групи',
  'demo.result': 'По рядку на групу',
  'demo.play': 'Відтворити',
  'diagram.inner': 'INNER JOIN залишає лише рядки, для яких є відповідність в обох таблицях.',
  'diagram.left': 'LEFT JOIN залишає кожен рядок {left} і додає {right}, де є відповідність.',
  'diagram.right': 'RIGHT JOIN залишає кожен рядок {right} і додає {left}, де є відповідність.',
  'diagram.full': 'FULL JOIN залишає кожен рядок обох таблиць і поєднує їх, де можливо.',
  'diagram.cross': 'CROSS JOIN поєднує кожен рядок {left} з кожним рядком {right}.',
  'diagram.union': 'UNION залишає кожен рядок, що є в {left} або {right}, по одному разу.',
  'diagram.intersect': 'INTERSECT залишає лише рядки, що є і в {left}, і в {right}.',
  'diagram.except': 'EXCEPT залишає рядки {left}, яких немає в {right}.',
  'diagram.legend': 'Зафарбовано те, що залишається в результаті',
  'lesson.yes': 'Так',
  'lesson.no': 'Ні',
  'lesson.banner': 'Урок Олени:',
  'lesson.open': 'Відкрити урок',
  'lesson.row': 'Урок',
  'lesson.read': 'прочитано',
  'count.steps': {
    one: '{count} крок',
    few: '{count} кроки',
    many: '{count} кроків',
    other: '{count} кроку',
  },
  'home.whereLesson': 'Рівень {level} · Урок: {title}',
  'app.loading': 'Завантаження…',

  'kind.fix': 'Виправлення',
  'kind.predict': 'Прогноз',
  'kind.challenge': 'Виклик',
  'kind.fix.note': 'У цьому запиті є помилка. Знайдіть і виправте її.',
  'kind.predict.note': 'Цього разу без редактора: прочитайте запит і виберіть відповідь.',
  'kind.challenge.note': 'Цього разу без підказок. Розв’язок відкриється після {count} спроб.',
  'predict.query': 'Запит',
  'predict.result': 'Що він повертає насправді',
  'complete.title': 'Рівень {level} пройдено!',
  'complete.body': 'Ви розв’язали всі {tasks}, з них {firstTry} — з першої спроби.',
  'complete.nextLevel': 'Наступний рівень: {title}',
  'complete.final': 'Це був увесь сезон. Вітаємо!',

  'task.levelLink': 'Рівень {level} · {levelTitle}',
  'task.number': 'Завдання {number} з {total}',
  'task.messageFrom': 'Повідомлення від {name}',
  'task.tables': 'Доступні таблиці:',
  'task.tablesHint': 'Натисніть на таблицю, щоб побачити її колонки',
  'task.solved': 'Розв’язано',
  'task.skip': 'Пропустити завдання',
  'task.lastOne': 'Це останнє завдання курсу. Пропущені завдання чекають на сторінках рівнів.',

  'editor.title': 'Ваш запит',
  'editor.label': 'Редактор SQL',
  'editor.shortcut': '{key} + Enter — виконати',
  'editor.keys':
    'Tab додає відступ. Щоб вийти з редактора, натисніть Esc, а потім Tab. {key} + Enter виконує запит, {key} + Shift + Enter перевіряє його.',
  'editor.placeholder': 'Напишіть свій SQL тут…',
  'editor.draftSaved': 'Чернетку збережено',

  'action.run': 'Виконати',
  'action.check': 'Перевірити',
  'action.hint': 'Підказка {number} з {total}',
  'action.solution': 'Показати розв’язок',
  'action.reset': 'Почати спочатку',
  'action.next': 'Наступне завдання',
  'action.nextLesson': 'Наступний урок',
  'action.home': 'Повернутися на початок',

  'engine.loading': 'Запускаємо SQL-рушій…',
  'engine.failed': 'Не вдалося запустити SQL-рушій. Перевірте з’єднання і спробуйте ще раз.',
  'engine.retry': 'Спробувати ще раз',

  'hints.title': 'Підказки',
  'hints.item': 'Підказка {number}',
  'solution.title': 'Один із можливих розв’язків',
  'solution.note': 'Наберіть його самостійно або напишіть свій варіант, а потім перевірте.',

  'result.title': 'Результат',
  'result.firstRows': 'показано перші {count}',
  'result.moreThan': 'понад {rows}',
  'result.empty': 'Запит виконано, але жоден рядок не підійшов.',

  'feedback.correct': 'Правильно',
  'feedback.correctFirstTry': 'Правильно, з першої спроби',
  'feedback.reply': '{name}: «{reply}»',
  'feedback.empty.title': 'Редактор порожній',
  'feedback.empty.body': 'Спершу напишіть запит, наприклад `SELECT * FROM products`.',
  'feedback.error.title': 'У запиті помилка',
  'feedback.error.sqlite': 'Повідомлення SQLite: {message}',
  'feedback.noTable.title': 'Запит виконано, але він не повернув таблиці',
  'feedback.noTable.body': 'Щоб побачити дані, почніть із `SELECT ... FROM ...`.',
  'feedback.timeout.title': 'Запит виконувався занадто довго',
  'feedback.timeout.body':
    'Його зупинено через {seconds} секунд. Запити в цьому курсі виконуються за частку секунди, тож щось створює забагато рядків.',
  'feedback.broken.title': 'Із цим завданням проблема',
  'feedback.broken.body': 'Його еталонна відповідь не виконується. Будь ласка, повідомте нам.',

  'verdict.columnCount.title': 'Не та кількість колонок',
  'verdict.columnCount.body':
    'У вашому результаті {got}, а має бути {expected}. Перевірте, що ви перелічили після SELECT.',
  'verdict.tooMany.title': 'Забагато рядків',
  'verdict.tooMany.body':
    'У вас {got}, а має бути {expected}. Можливо, бракує умови WHERE, DISTINCT або LIMIT?',
  'verdict.tooFew.title': 'Замало рядків',
  'verdict.tooFew.body':
    'У вас {got}, а має бути {expected}. Можливо, умова занадто сувора або LIMIT замалий?',
  'verdict.wrongOrder.title': 'Рядки правильні, але порядок інший',
  'verdict.wrongOrder.body':
    'Перевірте ORDER BY: за якою колонкою ви сортуєте і в який бік — ASC (від меншого) чи DESC (від більшого).',
  'verdict.columnOrder.title': 'Дані правильні, але колонки в іншому порядку',
  'verdict.columnOrder.body':
    'Перелічіть колонки після SELECT у тому порядку, як просять у завданні.',
  'verdict.wrongValues.title': 'Значення не збігаються',
  'verdict.wrongValues.body':
    'Збігається {matching} з {expected}. Перевірте, які колонки ви вибрали, а також умови й обчислення.',
  'verdict.columnNames.title': 'Дані правильні, але перевірте назви колонок',
  'verdict.columnNames.body': 'Колонки мають називатися {names}.',
  'verdict.missingKeyword.title': 'Результат правильний, але…',
  'verdict.missingKeyword.body':
    'Це завдання — щоб потренувати {keywords}. Спробуйте розв’язати саме так.',

  'error.unknownTable': 'Таблиці `{name}` тут немає. Доступні таблиці перелічено над редактором.',
  'error.unknownColumn':
    "Колонки `{name}` немає. Перевірте написання або натисніть на таблицю вгорі, щоб побачити її колонки. Якщо `{name}` — це текстове значення, візьміть його в одинарні лапки: `'{name}'`.",
  'error.ambiguousColumn':
    'Колонка `{name}` є в кількох таблицях. Уточніть, з якої саме, наприклад `o.{name}`.',
  'error.unknownFunction': 'У SQLite немає функції `{name}`. Перевірте написання.',
  'error.syntax':
    'Щось не так біля `{near}`. Перевірте коми, лапки та порядок частин запиту: SELECT, FROM, WHERE, GROUP BY, ORDER BY, LIMIT.',
  'error.syntaxEnd':
    'Запит обривається занадто рано. Можливо, після останнього слова чогось бракує або не закрито дужку чи лапку?',
  'error.aggregate':
    'Агрегатну функцію на кшталт COUNT чи SUM використано не там. У WHERE їх писати не можна — для цього є HAVING.',
  'error.setColumns':
    'Запити, поєднані через UNION, INTERSECT чи EXCEPT, мають повертати однакову кількість колонок. Порахуйте колонки в кожному SELECT.',
  'error.setOrderBy':
    'ORDER BY сортує весь поєднаний результат, тож він стоїть один раз, у самому кінці, після останнього SELECT.',
  'error.token':
    "SQL не розуміє, що написано біля `{token}`. Текст беріть в одинарні лапки, наприклад `'Plants'`.",
  'error.other': 'SQLite не зміг виконати цей запит.',

  'schema.title': 'Таблиця {name}',
  'schema.close': 'Закрити',
  'schema.column': 'Колонка',
  'schema.type': 'Тип',
  'schema.about': 'Що містить',
  'schema.example': 'Приклад',
  'schema.key': 'ключ',
  'schema.nullable': 'може бути NULL',
  'schema.tip': 'Порада: натисніть на назву колонки, щоб додати її в запит.',
  'schema.preview': 'Показати перші 5 рядків',
  'schema.type.integer': 'ціле число',
  'schema.type.decimal': 'дробове число',
  'schema.type.text': 'текст',
  'schema.type.date': 'текст (дата)',
}
