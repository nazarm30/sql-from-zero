import { describe, expect, it } from 'vitest'
import { checkAnswer, codeOnly } from '../engine/checker'
import { createTestEngine } from '../test/engine'
import { LEVELS, findTask, nextTask, tablesFor } from './levels'
import { TABLES } from './tables'
import type { TableName } from './types'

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

  it.each(allTasks.map(({ level, task }) => [task.id, level, task] as const))(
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
      expect(task.hints.length).toBeGreaterThan(0)
    },
  )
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
