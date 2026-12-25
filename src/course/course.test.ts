import { describe, expect, it } from 'vitest'
import { checkAnswer, codeOnly } from '../engine/checker'
import { createTestEngine } from '../test/engine'
import { ALL_PARTS, BONUS, LEVELS, findLessonById, findTask, nextTask, tablesFor } from './levels'
import { BONUS_PARTS } from './tasks/bonus'
import { TABLES } from './tables'
import { hintsOf, kindOf, type Level, type TableName, type Task } from './types'

const engine = createTestEngine()
// Bonus tasks go through every check the course's own tasks do.
const allTasks = ALL_PARTS.flatMap((level) => level.tasks.map((task) => ({ level, task })))

describe('levels', () => {
  it('are numbered 0 to 8 in order', () => {
    expect(LEVELS.map((l) => l.id)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8])
  })

  it('unlock tables as the story goes: 3 before JOINs, all 7 by the end', () => {
    expect(tablesFor(LEVELS[5]!)).toEqual(['products', 'customers', 'orders'])
    expect(tablesFor(LEVELS[8]!)).toHaveLength(7)
  })

  it('find tasks by position and move on to the next one', () => {
    const first = findTask(1, 1)
    expect(first?.task.id).toBe('l1-names-prices')
    expect(nextTask(first!)?.number).toBe(2)
    expect(findTask(1, 999)).toBeNull()
    expect(findTask(42, 1)).toBeNull()
  })
})

describe('tasks', () => {
  it('have unique ids', () => {
    const ids = allTasks.map(({ task }) => task.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  const editorTasks = allTasks.flatMap(({ level, task }) =>
    task.kind === 'predict' ? [] : [[task.id, level, task] as const],
  )
  const predictTasks = allTasks.flatMap(({ level, task }) =>
    task.kind === 'predict' ? [[task.id, level, task] as const] : [],
  )
  const fixTasks = allTasks.flatMap(({ level, task }) =>
    task.kind === 'fix' ? [[task.id, level, task] as const] : [],
  )

  it.each(editorTasks)(
    '%s: the reference solution runs on its level’s tables and passes its own check',
    async (_id, level, task) => {
      const outcome = await engine.run(task.solution, tablesFor(level))
      if (outcome.kind !== 'result') throw new Error(`solution failed: ${JSON.stringify(outcome)}`)
      expect(outcome.result.rows.length).toBeGreaterThan(0)
      expect(checkAnswer(outcome.result, outcome.result, task.solution, task.check)).toEqual({
        correct: true,
      })
      const sortsWhenItMust =
        !task.check?.orderMatters || /ORDER\s+BY/.test(codeOnly(task.solution))
      expect(sortsWhenItMust).toBe(true)
      // Write and Fix tasks need hints; a Challenge has none by design.
      expect(hintsOf(task).length > 0).toBe(task.kind !== 'challenge')
    },
  )

  /** Adds random() as the last sort key, so tied rows come out in a new order each run. */
  const shuffleTies = (sql: string) => {
    const tail = /\s+ORDER\s+BY\s+([\s\S]*?)(\s+LIMIT\s+\d+)?\s*;?\s*$/i
    // A UNION can only be sorted by its result columns, so sort it from the outside.
    if (/\b(UNION|INTERSECT|EXCEPT)\b/i.test(codeOnly(sql))) {
      const match = sql.match(tail)
      if (!match) return sql
      const base = sql.slice(0, match.index)
      return `SELECT * FROM (${base}) ORDER BY ${match[1]}, random()${match[2] ?? ''};`
    }
    return sql.replace(/(ORDER\s+BY\s+[\s\S]*?)(\s+LIMIT\s+\d+)?\s*;?\s*$/i, '$1, random()$2;')
  }

  it.each(editorTasks)(
    '%s: the answer doesn’t depend on how tied rows happen to fall',
    async (_id, level, task) => {
      const code = codeOnly(task.solution)
      const sorted = /ORDER\s+BY/.test(code)
      // LIMIT without ORDER BY keeps arbitrary rows, so the answer would be a matter of luck.
      expect(!/\bLIMIT\b/.test(code) || sorted).toBe(true)
      if (!sorted) return
      const tables = tablesFor(level)
      const reference = await engine.run(task.solution, tables)
      if (reference.kind !== 'result') throw new Error('reference failed')
      const problems: string[] = []
      for (let run = 0; run < 16; run++) {
        const shuffled = await engine.run(shuffleTies(task.solution), tables)
        const verdict =
          shuffled.kind === 'result'
            ? checkAnswer(shuffled.result, reference.result, task.solution, task.check)
            : { correct: false }
        if (!verdict.correct) problems.push(`run ${run + 1}: tied rows changed the answer`)
      }
      expect(problems).toEqual([])
    },
  )

  it.each(fixTasks)('%s: the broken query really is broken', async (_id, level, task) => {
    const tables = tablesFor(level)
    const [broken, reference] = await Promise.all([
      engine.run(task.broken, tables),
      engine.run(task.solution, tables),
    ])
    if (reference.kind !== 'result') throw new Error('reference failed')
    const verdict =
      broken.kind === 'result'
        ? checkAnswer(broken.result, reference.result, task.broken, task.check)
        : { correct: false }
    expect(verdict.correct).toBe(false)
  })

  it.each(predictTasks)(
    '%s: the query runs, the answer matches its real result, and every option explains itself',
    async (_id, level, task) => {
      const outcome = await engine.run(task.query, tablesFor(level))
      if (outcome.kind !== 'result') throw new Error(`query failed: ${task.query}`)
      const label = task.options[task.answer]?.label
      const right = typeof label === 'object' ? label.en : label
      expect(task.verify ? task.verify(outcome.result) : right).toEqual(right)
      expect(task.options.length).toBeGreaterThanOrEqual(3)
      expect(task.options.length).toBeLessThanOrEqual(4)
      expect(task.options[task.answer]).toBeDefined()
      expect(task.options.every((option) => option.why.en && option.why.uk)).toBe(true)
    },
  )

  it.each(predictTasks)(
    '%s: prices shown beside options match the catalogue',
    async (_id, level, task) => {
      const priced = task.options.filter((option) => option.detail?.startsWith('$'))
      for (const option of priced) {
        const name = typeof option.label === 'string' ? option.label : option.label.en
        const outcome = await engine.run(
          `SELECT price FROM products WHERE name = '${name.replaceAll("'", "''")}'`,
          tablesFor(level),
        )
        expect(outcome.kind === 'result' && outcome.result.rows[0]?.[0]).toBe(
          Number(option.detail!.slice(1)),
        )
      }
    },
  )

  it('words that quote a query’s result stay true', async () => {
    // Without GROUP BY, SQLite shows the status of just one order. The lesson and the Fix
    // task say it looks as if all 240 were delivered, so make sure it still does.
    const level = findTask(3, 1)!.level
    const outcome = await engine.run('SELECT status, COUNT(*) FROM orders;', tablesFor(level))
    expect(outcome.kind === 'result' && outcome.result.rows).toEqual([['Delivered', 240]])

    // HAVING on a plain column checks one row per group. Level 4's Fix task says the
    // numbers come out as if cancelled orders were included.
    const having = await engine.run(
      "SELECT promo_code, COUNT(*) FROM orders GROUP BY promo_code HAVING status <> 'Cancelled';",
      tablesFor(level),
    )
    const all = await engine.run(
      'SELECT promo_code, COUNT(*) FROM orders GROUP BY promo_code;',
      tablesFor(level),
    )
    expect(having.kind === 'result' && having.result.rows).toEqual(
      all.kind === 'result' && all.result.rows,
    )
  })

  it('keep challenges at the end of a level', () => {
    for (const level of ALL_PARTS) {
      const kinds = level.tasks.map((task) => task.kind ?? 'write')
      // The final level may close with one decision, a Predict task, after its challenges.
      if (level.final && kinds.at(-1) === 'predict') kinds.pop()
      const first = kinds.indexOf('challenge')
      expect(first === -1 || kinds.slice(first).every((kind) => kind === 'challenge')).toBe(true)
    }
  })

  it('end with a season review made of challenges and Maya’s decision', () => {
    const final = LEVELS.filter((level) => level.final)
    expect(final).toHaveLength(1)
    const kinds = final[0]!.tasks.map((task) => task.kind ?? 'write')
    expect(kinds.slice(0, -1).every((kind) => kind === 'challenge')).toBe(true)
    expect(kinds.at(-1)).toBe('predict')
  })

  it('add up to the 140 tasks of the course', () => {
    expect(LEVELS.flatMap((level) => level.tasks)).toHaveLength(140)
  })
})

describe('the bonus practice', () => {
  it('has 30 tasks in six parts, and is not a tenth level', () => {
    expect(BONUS.tasks).toHaveLength(30)
    expect(BONUS_PARTS.flatMap((part) => part.tasks)).toEqual(BONUS.tasks)
    expect(BONUS_PARTS).toHaveLength(6)
    expect(LEVELS).toHaveLength(9)
    expect(LEVELS).not.toContain(BONUS)
    expect(LEVELS.some((level) => level.id === BONUS.id)).toBe(false)
  })

  it('goes back to every level that teaches something, through the lesson of each task', () => {
    const lessons = BONUS.tasks.map((task) => findLessonById(task.lesson ?? ''))
    expect(lessons.every(Boolean)).toBe(true)
    expect([...new Set(lessons.map((l) => l!.level.id))].sort()).toEqual([1, 2, 3, 4, 5, 6, 7])
  })

  it('uses every kind of task and everything on the levels’ chips', () => {
    expect(new Set(BONUS.tasks.map(kindOf))).toEqual(
      new Set(['write', 'fix', 'predict', 'challenge']),
    )
    const sql = BONUS.tasks
      .map((task) => (task.kind === 'predict' ? task.query : task.solution))
      .join('\n')
    const wanted =
      'DISTINCT|ORDER BY|LIMIT|AND|IN|BETWEEN|LIKE|IS NOT NULL|COUNT|SUM|AVG|MIN|MAX|ROUND|GROUP BY|SUBSTR|HAVING|CASE|JOIN|LEFT JOIN|CROSS JOIN|FULL JOIN|UNION ALL|INTERSECT|EXCEPT'
    expect(wanted.split('|').filter((word) => !new RegExp(`\\b${word}\\b`).test(sql))).toEqual([])
  })

  it('reminds students about cancelled orders, and about 1.0 and 100.0, in the message', () => {
    const words = (task: Task) => `${task.message.en} ${task.tip?.en ?? ''}`
    const uses = (sql: string) =>
      BONUS.tasks.filter((task) => task.kind !== 'predict' && task.solution.includes(sql))
    expect(uses("<> 'Cancelled'").filter((t) => !/cancelled/i.test(words(t)))).toEqual([])
    expect(uses('1.0 *').filter((t) => !/multiply by 1\.0/.test(words(t)))).toEqual([])
    const percentages = uses('100.0 *').filter((t) => t.kind === 'challenge')
    expect(percentages.filter((t) => !/100\.0/.test(words(t)))).toEqual([])
  })

  it('asks something new: no solution repeats one from the course', () => {
    const solutions = (level: Level) =>
      level.tasks.flatMap((task) => (task.kind === 'predict' ? [task.query] : [task.solution]))
    const course = new Set(LEVELS.flatMap(solutions))
    expect(solutions(BONUS).filter((sql) => course.has(sql))).toEqual([])
  })
})

describe('table descriptions', () => {
  it.each(Object.values(TABLES).map((t) => [t.name, t] as const))(
    '%s matches the real database',
    async (name, info) => {
      const all = Object.keys(TABLES) as TableName[]
      const columns = await engine.run(`SELECT name FROM pragma_table_info('${name}')`, all)
      const count = await engine.run(`SELECT COUNT(*) FROM ${name}`, all)
      if (columns.kind !== 'result' || count.kind !== 'result') throw new Error('query failed')
      expect(info.columns.map((c) => c.name)).toEqual(columns.result.rows.map(([c]) => c))
      expect(count.result.rows).toEqual([[info.rows]])
    },
  )
})

const allLessons = LEVELS.flatMap((level) => level.lessons.map((lesson) => ({ level, lesson })))

describe('lessons', () => {
  it('have unique ids, different from task ids', () => {
    const ids = [
      ...allLessons.map(({ lesson }) => lesson.id),
      ...allTasks.map(({ task }) => task.id),
    ]
    expect(new Set(ids).size).toBe(ids.length)
  })

  const examples = allLessons.flatMap(({ level, lesson }) =>
    lesson.steps.map((step, i) => ({ level, step, where: `${lesson.id}, step ${i + 1}` })),
  )
  const demos = examples.flatMap(({ level, step, where }) =>
    step.example?.demo ? [{ level, where, sql: step.example.sql, demo: step.example.demo }] : [],
  )
  const rowsOf = async (sql: string, level: (typeof LEVELS)[number]) => {
    const outcome = await engine.run(sql, tablesFor(level))
    if (outcome.kind !== 'result') throw new Error(`query failed: ${sql}`)
    return outcome.result.rows
  }
  const literal = (value: number | string) => (typeof value === 'number' ? value : `'${value}'`)

  it('animate real rows when they show GROUP BY', async () => {
    let checked = 0
    for (const { level, demo } of demos) {
      if (demo.kind !== 'group') continue
      const keys = demo.rows.map(([key]) => literal(key)).join(', ')
      const rows = await rowsOf(
        `SELECT ${demo.key}, ${demo.by} FROM ${demo.table} WHERE ${demo.key} IN (${keys})`,
        level,
      )
      const actual = new Map(rows.map((row) => [String(row[0]), row[1]]))
      expect(demo.rows.map(([key, value]) => [String(key), value])).toEqual(
        demo.rows.map(([key]) => [String(key), actual.get(String(key))]),
      )
      checked++
    }
    expect(checked).toBeGreaterThan(0)
  })

  it('animate real rows when they show JOIN and LEFT JOIN, and nobody is wrongly left alone', async () => {
    const kinds = new Set<string>()
    for (const { level, demo, where } of demos) {
      if (demo.kind !== 'join') continue
      kinds.add(demo.join)
      for (const { table, columns, rows } of [demo.left, demo.right]) {
        for (const row of rows) {
          const match = columns.map((c, i) => `${c} = ${literal(row[i]!)}`).join(' AND ')
          expect
            .soft(await rowsOf(`SELECT COUNT(*) FROM ${table} WHERE ${match}`, level), where)
            .toEqual([[1]])
        }
      }
      // A row shown without a partner must have none in the whole table, not just in the demo.
      for (const [side, other] of [
        [demo.left, demo.right],
        [demo.right, demo.left],
      ] as const) {
        for (const row of side.rows) {
          const value = row[side.columns.indexOf(demo.on)]!
          const shown = other.rows.filter((r) => r[other.columns.indexOf(demo.on)] === value).length
          if (shown > 0) continue
          const sql = `SELECT COUNT(*) FROM ${other.table} WHERE ${demo.on} = ${literal(value)}`
          expect.soft(await rowsOf(sql, level), where).toEqual([[0]])
        }
      }
    }
    expect([...kinds].sort()).toEqual(['inner', 'left'])
  })

  it('show the same rows in the LEFT JOIN animation and in the result below it', async () => {
    const { level, sql, demo } = demos.find(
      (d) => d.demo.kind === 'join' && d.demo.join === 'left',
    )!
    if (demo.kind !== 'join') throw new Error('not a join')
    const key = {
      left: demo.left.columns.indexOf(demo.on),
      right: demo.right.columns.indexOf(demo.on),
    }
    const joined = demo.left.rows.flatMap((l) => {
      const partners = demo.right.rows.filter((r) => r[key.right] === l[key.left])
      const orders = partners.length > 0 ? partners.map((r) => r[1 - key.right]!) : [null]
      return orders.map((order) => [l[key.left], l[1 - key.left], order])
    })
    expect(await rowsOf(sql, level)).toEqual(joined)
  })

  const unions = demos.flatMap(({ demo, ...rest }) =>
    demo.kind === 'union' ? [{ ...rest, demo }] : [],
  )

  it('show in the UNION ALL animation exactly what the query below it returns', async () => {
    const [{ level, sql, demo }] = unions.filter((u) => u.demo.repeats === 'kept') as [
      (typeof unions)[number],
    ]
    const all = [...demo.first.values, ...demo.second.values].map((value) => [value])
    expect(await rowsOf(sql, level)).toEqual(all)
  })

  it('animate real rows when they show UNION, with real repeats only', async () => {
    const [{ level, demo }] = unions.filter((u) => u.demo.repeats === 'removed') as [
      (typeof unions)[number],
    ]
    const { first, second, column } = demo
    const inTable = async (table: string, value: number | string) =>
      (await rowsOf(`SELECT 1 FROM ${table} WHERE ${column} = ${literal(value)}`, level)).length
    for (const value of new Set([...first.values, ...second.values])) {
      const shown = [first.values.includes(value), second.values.includes(value)]
      const real = [await inTable(first.table, value), await inTable(second.table, value)]
      expect.soft(real, String(value)).toEqual(shown.map(Number))
    }
  })

  it('introduce every function with how to write it, no later than its first example', () => {
    const functions = ['COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'ROUND', 'SUBSTR']
    const known = new Set<string>()
    const problems: string[] = []
    for (const { step, where } of examples) {
      const form = step.syntax?.form ?? ''
      for (const [name] of (typeof form === 'string' ? form : form.en).matchAll(
        /\b[A-Z]+(?=\()/g,
      )) {
        known.add(name)
      }
      const used = codeOnly(step.example?.sql ?? '').matchAll(/\b[A-Z]+(?=\()/g)
      for (const [name] of used) {
        if (!known.has(name)) problems.push(`${where}: ${name}() appears without an explanation`)
      }
    }
    expect(problems).toEqual([])
    expect(functions.filter((name) => !known.has(name))).toEqual([])
    // Any function the tasks need has been explained too.
    const needed = allTasks.flatMap(({ task }) =>
      [
        ...codeOnly(task.kind === 'predict' ? task.query : task.solution).matchAll(
          /\b[A-Z]+(?=\()/g,
        ),
      ].map(([name]) => name),
    )
    expect([...new Set(needed)].filter((name) => !known.has(name))).toEqual([])
  })

  it('explain every part of the syntax in both languages', () => {
    const incomplete = examples.filter(
      ({ step: { syntax } }) =>
        syntax &&
        (syntax.parts.length === 0 || syntax.parts.some(({ about }) => !about.en || !about.uk)),
    )
    expect(incomplete.map(({ where }) => where)).toEqual([])
  })

  it('tell the truth about LIKE patterns: how many names each finds, and which conditions match', async () => {
    const { level, lesson } = allLessons.find(({ lesson: l }) => l.id === 'l2-lesson-like')!
    const tables = lesson.steps.flatMap((step) =>
      step.example && step.example.show !== 'live' ? [step.example.show.rows] : [],
    )
    expect(tables).toHaveLength(2)
    for (const { cells } of tables[0]!) {
      const names = (
        await rowsOf(`SELECT name FROM products WHERE name LIKE ${cells[0]}`, level)
      ).flat()
      expect(String(names.length)).toBe(cells[2])
      expect(names).toContain(cells[3])
    }
    for (const { cells } of tables[1]!) {
      const found =
        (await rowsOf(`SELECT name FROM products WHERE ${cells[0]}`, level)).length === 1
      expect(cells[1]).toEqual({ mark: found ? 'yes' : 'no' })
    }
  })

  it('quote numbers that match the data', async () => {
    const level = LEVELS.at(-1)!
    const facts: [string, number][] = [
      ['SELECT COUNT(*) FROM orders WHERE rating IS NULL', 88],
      ['SELECT COUNT(rating) FROM orders', 152],
      ["SELECT COUNT(*) FROM customers WHERE source <> 'Google'", 51],
      ["SELECT COUNT(*) FROM customers WHERE source = 'Google'", 20],
      ['SELECT COUNT(*) FROM customers WHERE source IS NULL', 9],
      ["SELECT COUNT(*) FROM orders WHERE status = 'Shipped'", 6],
      ['SELECT COUNT(*) FROM products WHERE price = 24', 3],
      ["SELECT COUNT(*) FROM orders WHERE order_date LIKE '2026-05-%'", 65],
      [
        "SELECT COUNT(*) FROM orders WHERE order_date LIKE '2026-05-%' AND status <> 'Cancelled'",
        62,
      ],
      ['SELECT COUNT(*) FROM products CROSS JOIN gift_wraps', 90],
      ['SELECT COUNT(*) FROM orders WHERE customer_id = 1', 6],
    ]
    for (const [sql, value] of facts) expect.soft(await rowsOf(sql, level), sql).toEqual([[value]])
  })

  it.each(allLessons.map(({ level, lesson }) => [lesson.id, level, lesson] as const))(
    '%s: is placed before a real task, and every example and quick check works',
    async (_id, level, lesson) => {
      expect(lesson.beforeTask).toBeGreaterThanOrEqual(1)
      expect(lesson.beforeTask).toBeLessThanOrEqual(level.tasks.length + 1)
      expect(lesson.steps.length).toBeGreaterThan(0)
      const problems: string[] = []
      for (const [i, step] of lesson.steps.entries()) {
        const where = `step ${i + 1}`
        if (step.example) {
          const outcome = await engine.run(step.example.sql, tablesFor(level))
          if (outcome.kind !== 'result' || outcome.result.rows.length === 0) {
            problems.push(`${where}: example returns no rows`)
          }
          const show = step.example.show
          if (
            show !== 'live' &&
            show.rows.some((row) => row.cells.length !== show.columns.length)
          ) {
            problems.push(`${where}: illustration rows and columns don't line up`)
          }
        }
        const check = step.check
        if (check) {
          if (check.options.length < 2) problems.push(`${where}: a check needs two options`)
          const right = check.options[check.answer]
          if (!right) problems.push(`${where}: the answer is not one of the options`)
          if (right?.why) problems.push(`${where}: the right option explains why it is wrong`)
        }
      }
      expect(problems).toEqual([])
    },
  )
})
