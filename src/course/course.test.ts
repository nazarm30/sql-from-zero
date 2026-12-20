import { describe, expect, it } from 'vitest'
import { checkAnswer, codeOnly } from '../engine/checker'
import { createTestEngine } from '../test/engine'
import { LEVELS, findTask, nextTask, tablesFor } from './levels'
import { TABLES } from './tables'
import { hintsOf, type TableName } from './types'

const engine = createTestEngine()
const allTasks = LEVELS.flatMap((level) => level.tasks.map((task) => ({ level, task })))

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
    for (const level of LEVELS) {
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
    expect(allTasks).toHaveLength(140)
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

  it('animate real rows: every demo row has the value it shows', async () => {
    const demos = allLessons.flatMap(({ level, lesson }) =>
      lesson.steps.flatMap((step) =>
        step.example?.demo ? [{ level, demo: step.example.demo }] : [],
      ),
    )
    expect(demos.length).toBeGreaterThan(0)
    for (const { level, demo } of demos) {
      const keys = demo.rows.map(([key]) => (typeof key === 'number' ? key : `'${key}'`))
      const outcome = await engine.run(
        `SELECT ${demo.key}, ${demo.by} FROM ${demo.table} WHERE ${demo.key} IN (${keys.join(', ')})`,
        tablesFor(level),
      )
      if (outcome.kind !== 'result') throw new Error('demo query failed')
      const actual = new Map(outcome.result.rows.map((row) => [String(row[0]), row[1]]))
      expect(demo.rows.map(([key, value]) => [String(key), value])).toEqual(
        demo.rows.map(([key]) => [String(key), actual.get(String(key))]),
      )
    }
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
