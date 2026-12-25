import { describe, expect, it } from 'vitest'
import { tablesFor } from '../course/levels'
import { createTestEngine } from '../test/engine'
import { EXAMPLE, EXAMPLE_MESSAGE, EXAMPLE_RESULT } from './exampleTask'

describe('the landing page’s example task', () => {
  it('shows the query’s real columns, row count and first rows', async () => {
    const outcome = await createTestEngine().run(EXAMPLE.task.solution, tablesFor(EXAMPLE.level))
    if (outcome.kind !== 'result') throw new Error(`query failed: ${JSON.stringify(outcome)}`)
    const { columns, rows } = outcome.result
    expect(columns).toEqual(EXAMPLE_RESULT.columns)
    expect(rows).toHaveLength(EXAMPLE_RESULT.rowCount)
    expect(rows.slice(0, EXAMPLE_RESULT.firstRows.length)).toEqual(EXAMPLE_RESULT.firstRows)
  })

  it('asks the question in the task’s own words, in both languages', () => {
    expect(EXAMPLE.task.message.en).toContain(EXAMPLE_MESSAGE.en)
    expect(EXAMPLE.task.message.uk).toContain(EXAMPLE_MESSAGE.uk)
  })
})
