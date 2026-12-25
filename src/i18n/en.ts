/**
 * English interface text. This is the source dictionary: every other
 * language must provide exactly the same keys (TypeScript enforces it).
 *
 * - {name} placeholders are filled in at runtime.
 * - `code` in backticks is shown as code by <RichText>.
 * - Entries that depend on a number are objects with one form per plural category
 *   (English: one, other; Ukrainian: one, few, many, other).
 */
export const en = {
  'app.name': 'SQL from Zero',
  'app.tagline': 'Your first season at Fern & Fig',
  'app.skipToContent': 'Skip to content',

  'language.label': 'Language',

  'home.eyebrow': 'Free course · works in your browser',
  'home.title': 'Learn SQL from zero by working at a plant shop',
  'home.lead':
    "You've just joined Fern & Fig as its first data analyst. Maya, Leo and Priya have questions, and the answers are in the data. Every question you answer teaches you a piece of SQL.",
  'home.noSignUp': 'no sign-up',
  'home.start': 'Start the course',
  'home.continue': 'Continue: {where}',
  'home.where': 'Level {level} · Task {number}',
  'home.allLevels': 'See all levels',
  'home.allDone': 'You’ve solved every task in the course. Congratulations, analyst!',
  'home.example': 'An example task from the course',
  'home.steps.title': 'How each step works',
  'home.steps.lesson.title': 'Read a short lesson',
  'home.steps.lesson.body':
    "Olena, your mentor, explains one idea at a time, with examples from the shop's own data.",
  'home.steps.question.title': 'Answer a real question',
  'home.steps.question.body':
    'Maya, Leo or Priya needs something from the data. You write the query that answers it.',
  'home.steps.check.title': "See right away if it's right",
  'home.steps.check.body':
    'Your answer is checked as soon as you send it. Stuck? Open a hint, or skip and come back later.',
  'home.band.title': 'Nothing to install, no account',
  'home.band.body':
    'Every query runs here in your browser, and your progress is saved in it. Close the tab and pick up where you left off.',

  'notFound.title': 'This page has wandered off',
  'notFound.body': "We couldn't find what you were looking for.",
  'notFound.back': 'Back to the start',

  'footer.madeBy': 'Made by {author}',
  'footer.copyright': '© 2026 {author}. All rights reserved.',
  'footer.dataNote': 'Practice data is fictional.',
  'footer.privacy': 'Privacy',

  'consent.label': 'Cookie choice',
  'consent.title': 'Help us improve the course',
  'consent.body':
    'May we use Google Analytics cookies to see how visitors find and use the site? Course statistics are counted anonymously, without cookies. More on the {privacy}.',
  'consent.privacyLink': 'privacy page',
  'consent.allow': 'Allow',
  'consent.deny': 'No thanks',

  'privacy.title': 'Privacy',
  'privacy.ga.granted': 'Google Analytics is allowed in this browser.',
  'privacy.ga.denied': 'Google Analytics is not allowed in this browser.',
  'privacy.ga.unset': "You haven't chosen yet, so Google Analytics is off.",
  'privacy.ga.allow': 'Allow Google Analytics',
  'privacy.ga.deny': "Don't allow",
  'privacy.stats.on': 'Course statistics are on in this browser.',
  'privacy.stats.off': 'Course statistics are off in this browser.',
  'privacy.stats.turnOff': 'Switch off',
  'privacy.stats.turnOn': 'Switch on',
  'privacy.owner': 'This browser holds the dashboard key, so nothing from it is counted.',

  'count.rows': { one: '{count} row', other: '{count} rows' },
  'count.rowsOutOf': { one: '{count} row', other: '{count} rows' },
  'count.columns': { one: '{count} column', other: '{count} columns' },

  'count.levels': { one: '{count} level', other: '{count} levels' },
  'count.tasks': { one: '{count} task', other: '{count} tasks' },
  'progress.tasks': { one: '{solved} of {count} task', other: '{solved} of {count} tasks' },

  'nav.levels': 'Levels',
  'progress.label': 'Your progress: {progress}. See all levels',

  'levels.title': 'Levels',
  'levels.lead': 'Every level is open. Numbers show the order we suggest.',
  'levels.filter.label': 'Show',
  'levels.filter.all': 'All {count}',
  'levels.filter.inProgress': 'In progress',
  'levels.filter.notStarted': 'Not started',
  'levels.filter.empty': 'No levels to show here yet.',

  'level.number': 'Level {number}',
  'level.status.done': 'Done',
  'level.status.inProgress': 'In progress',
  'level.status.comingSoon': 'Coming soon',
  'level.final': 'Final project',
  'level.solvedOf': '{solved} of {total}',
  'level.finalNote': '{tasks} to close the season',
  'level.back': 'All levels',
  'level.tasks': 'Lessons and tasks',
  'level.comingSoon': 'Tasks for this level are being written. They’ll appear here soon.',
  'level.nextUp': 'Next up',
  'level.solved': 'solved',
  'level.previous': 'Previous level',
  'level.next': 'Next level',
  'level.newTables': 'New tables: {tables}',

  'sidebar.done': '{solved} of {total} done',
  'sidebar.note': 'Every level is open. We suggest going in order.',

  'action.start': 'Start',
  'action.continue': 'Continue',
  'action.review': 'Review',

  'lesson.label': 'Level {level} lesson',
  'lesson.step': 'Step {number} of {total}',
  'lesson.close': 'Close lesson',
  'lesson.back': 'Back',
  'lesson.next': 'Next: {title}',
  'lesson.practise': 'Start practising',
  'lesson.finish': 'Back to the level',
  'lesson.backToTask': 'Back to the task',
  'lesson.check': 'Quick check',
  'lesson.example': 'Example',
  'lesson.table': 'Explanation table',
  'syntax.title': 'How to write it',
  'syntax.required': 'required',
  'syntax.optional': 'optional',
  'demo.title': 'See how {sql} works',
  'demo.stages': 'Stages of the animation',
  'demo.rows': 'Rows',
  'demo.groups': 'Groups',
  'demo.result': 'One row each',
  'demo.tables': 'Tables',
  'demo.match': 'Match',
  'demo.joined': 'Joined',
  'demo.results': 'Apart',
  'demo.stacked': 'Stacked',
  'demo.unique': 'No repeats',
  'demo.play': 'Play',
  'diagram.inner': 'INNER JOIN keeps only the rows that have a match in both tables.',
  'diagram.left': 'LEFT JOIN keeps every row of {left}, and adds {right} where there’s a match.',
  'diagram.right': 'RIGHT JOIN keeps every row of {right}, and adds {left} where there’s a match.',
  'diagram.full': 'FULL JOIN keeps every row of both tables, matched up where possible.',
  'diagram.cross': 'CROSS JOIN pairs every row of {left} with every row of {right}.',
  'diagram.union': 'UNION keeps every row found in {left} or {right}, each one once.',
  'diagram.intersect': 'INTERSECT keeps only the rows found in both {left} and {right}.',
  'diagram.except': 'EXCEPT keeps the rows of {left} that are not in {right}.',
  'diagram.legend': 'Shaded: what the result keeps',
  'lesson.yes': 'Yes',
  'lesson.no': 'No',
  'lesson.banner': 'Olena’s lesson:',
  'lesson.open': 'Open lesson',
  'lesson.row': 'Lesson',
  'lesson.read': 'read',
  'count.steps': { one: '{count} step', other: '{count} steps' },
  'home.whereLesson': 'Level {level} · Lesson: {title}',
  'app.loading': 'Loading…',

  'kind.fix': 'Fix',
  'kind.predict': 'Predict',
  'kind.challenge': 'Challenge',
  'kind.fix.note': 'This query has a mistake. Find it and fix it.',
  'kind.predict.note': 'No editor this time: read the query and choose an answer.',
  'kind.predict.noteNoQuery': 'No editor this time: weigh the numbers and choose an answer.',
  'kind.challenge.note': 'No hints this time.',
  'predict.query': 'The query',
  'predict.result': 'What it really returns',
  'complete.title': 'Level {level} complete!',
  'complete.body': 'You’ve solved all {tasks}, {firstTry} of them on the first try.',
  'complete.nextLevel': 'Next level: {title}',
  'complete.final': 'That was the whole season. Congratulations!',

  'bonus.label': '{tasks} · optional',
  'bonus.note': 'Open to everyone, and not part of the course: you finish the course with Level 8.',
  'bonus.try': 'Try the bonus tasks',
  'bonus.all': 'All bonus tasks',
  'bonus.lastOne': 'That’s the last bonus task. Any you skipped are waiting on the bonus page.',
  'bonus.complete.title': 'Bonus complete!',
  'bonus.complete.final':
    'You’ve practised everything we teach. Now it’s time for data of your own!',

  'task.levelLink': 'Level {level} · {levelTitle}',
  'task.number': 'Task {number} of {total}',
  'task.messageFrom': 'Message from {name}',
  'task.tables': 'Tables you can use:',
  'task.tablesHint': 'Click a table to see its columns',
  'task.solved': 'Solved',
  'task.previous': 'Previous task',
  'task.previousLabel': 'Previous task',
  'task.skip': 'Skip task',
  'task.tip': 'Hint:',
  'task.lastOne':
    "That's the last task of the course. Any tasks you skipped are waiting on the level pages.",

  'editor.title': 'Your query',
  'editor.label': 'SQL editor',
  'editor.shortcut': '{key} + Enter to run',
  'editor.keys':
    'Tab indents. To leave the editor, press Esc, then Tab. {key} + Enter runs the query; {key} + Shift + Enter checks it.',
  'editor.placeholder': 'Write your SQL here…',
  'editor.draftSaved': 'Draft saved',

  'action.run': 'Run',
  'action.check': 'Check answer',
  'action.hint': 'Hint {number} of {total}',
  'action.solution': 'Show solution',
  'action.reset': 'Start over',
  'action.next': 'Next task',
  'action.nextLesson': 'Next lesson',
  'action.home': 'Back to the start',

  'engine.loading': 'Starting the SQL engine…',
  'engine.failed': "The SQL engine couldn't start. Check your connection and try again.",
  'engine.retry': 'Try again',

  'hints.title': 'Hints',
  'hints.item': 'Hint {number}',
  'solution.title': 'One possible solution',
  'solution.note': 'Type it in yourself, or write your own version, then check it.',

  'result.title': 'Result',
  'result.firstRows': 'showing the first {count}',
  'result.moreThan': 'more than {rows}',
  'result.empty': 'The query ran, but no rows matched.',

  'feedback.correct': 'Correct',
  'feedback.correctFirstTry': 'Correct, first try',
  'feedback.reply': '{name}: “{reply}”',
  'feedback.empty.title': 'The editor is empty',
  'feedback.empty.body': 'Write a query first, for example `SELECT * FROM products`.',
  'feedback.error.title': "There's an error in the query",
  'feedback.error.sqlite': 'SQLite says: {message}',
  'feedback.noTable.title': 'The query ran, but returned no table',
  'feedback.noTable.body': 'To see data, start with `SELECT ... FROM ...`.',
  'feedback.timeout.title': 'The query took too long',
  'feedback.timeout.body':
    'It was stopped after {seconds} seconds. Queries in this course take a fraction of a second, so something is creating far too many rows.',
  'feedback.broken.title': 'This task has a problem',
  'feedback.broken.body': "Its reference answer doesn't run. Please let us know.",

  'verdict.columnCount.title': 'Wrong number of columns',
  'verdict.columnCount.body':
    'Your result has {got}, but it should have {expected}. Check what you listed after SELECT.',
  'verdict.tooMany.title': 'Too many rows',
  'verdict.tooMany.body':
    'You have {got}, but there should be {expected}. Maybe a WHERE condition, DISTINCT or LIMIT is missing?',
  'verdict.tooFew.title': 'Too few rows',
  'verdict.tooFew.body':
    'You have {got}, but there should be {expected}. Maybe a condition is too strict, or LIMIT is too small?',
  'verdict.wrongOrder.title': 'Right rows, wrong order',
  'verdict.wrongOrder.body':
    'Check ORDER BY: which column you sort by, and the direction, ASC (smallest first) or DESC (largest first).',
  'verdict.columnOrder.title': 'Right data, but the columns are in a different order',
  'verdict.columnOrder.body': 'List the columns after SELECT in the order the task asks for.',
  'verdict.wrongValues.title': "The values don't match",
  'verdict.wrongValues.body':
    '{matching} of {expected} match. Check which columns you chose, and any conditions or calculations.',
  'verdict.columnNames.title': 'Right data, but check the column names',
  'verdict.columnNames.body': 'The columns should be called {names}.',
  'verdict.missingKeyword.title': 'Right result, but…',
  'verdict.missingKeyword.body': 'This task is practice for {keywords}. Try solving it that way.',

  'error.unknownTable':
    "There's no table called `{name}` here. The tables you can use are listed above the editor.",
  'error.unknownColumn':
    "There's no column called `{name}`. Check the spelling, or click a table above to see its columns. If `{name}` is a text value, put it in single quotes: `'{name}'`.",
  'error.ambiguousColumn':
    'Column `{name}` is in more than one table. Say which one you mean, for example `o.{name}`.',
  'error.unknownFunction': "SQLite doesn't have a function called `{name}`. Check the spelling.",
  'error.syntax':
    'Something is off near `{near}`. Check commas, quotes and the order of the parts: SELECT, FROM, WHERE, GROUP BY, ORDER BY, LIMIT.',
  'error.syntaxEnd':
    'The query ends too early. Maybe something is missing after the last word, or a bracket or quote is not closed?',
  'error.aggregate':
    "An aggregate like COUNT or SUM is in the wrong place. WHERE can't use them; that's what HAVING is for.",
  'error.arguments':
    '`{name}` got the wrong number of values. Check its brackets: one may close too early or too late.',
  'error.setColumns':
    'The queries joined by UNION, INTERSECT or EXCEPT must return the same number of columns. Count the columns in each SELECT.',
  'error.setOrderBy':
    'ORDER BY sorts the whole combined result, so it goes once, at the very end, after the last SELECT.',
  'error.token':
    "There's something SQL doesn't understand near `{token}`. Text goes in single quotes, like `'Plants'`.",
  'error.other': 'SQLite could not run this query.',

  'schema.title': 'Table {name}',
  'schema.close': 'Close',
  'schema.column': 'Column',
  'schema.type': 'Type',
  'schema.about': 'What it holds',
  'schema.example': 'Example',
  'schema.key': 'key',
  'schema.nullable': 'can be NULL',
  'schema.tip': 'Tip: click a column name to add it to your query.',
  'schema.preview': 'Preview first 5 rows',
  'schema.type.integer': 'integer',
  'schema.type.decimal': 'decimal',
  'schema.type.text': 'text',
  'schema.type.date': 'text (date)',
} as const

type Source = typeof en

/** Forms of a message that depends on a number, keyed by Intl.PluralRules category. */
export interface PluralForms {
  one: string
  other: string
  two?: string
  few?: string
  many?: string
  zero?: string
}

export type MessageKey = { [K in keyof Source]: Source[K] extends string ? K : never }[keyof Source]
export type PluralKey = Exclude<keyof Source, MessageKey>
export type Dictionary = { [K in keyof Source]: Source[K] extends string ? string : PluralForms }
