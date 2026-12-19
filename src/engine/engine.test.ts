import { describe, expect, it } from 'vitest'
import { createTestEngine, databases } from '../test/engine'
import { runOn } from './runner'
import type { ResultSet, RunOutcome } from './types'

const engine = createTestEngine()
const ALL = [
  'products',
  'customers',
  'orders',
  'order_items',
  'gift_wraps',
  'market_sales',
  'newsletter_subscribers',
]

function resultOf(outcome: RunOutcome): ResultSet {
  if (outcome.kind !== 'result')
    throw new Error(`expected a result, got ${JSON.stringify(outcome)}`)
  return outcome.result
}

describe('database factory', () => {
  it('builds all seven tables', async () => {
    expect([...(await databases()).tables].sort()).toEqual([...ALL].sort())
  })

  it('only shows the tables a level has unlocked', async () => {
    const outcome = await engine.run('SELECT COUNT(*) FROM customers', ['products'])
    expect(outcome).toEqual({ kind: 'error', message: 'no such table: customers' })
    expect(resultOf(await engine.run('SELECT COUNT(*) FROM products', ['products'])).rows).toEqual([
      [30],
    ])
  })

  it('gives every run fresh data, so a DELETE changes nothing for the next one', async () => {
    await engine.run('DELETE FROM products', ['products'])
    expect(resultOf(await engine.run('SELECT COUNT(*) FROM products', ['products'])).rows).toEqual([
      [30],
    ])
  })
})

describe('runOn', () => {
  it('tells INTEGER from REAL', async () => {
    const result = resultOf(
      await engine.run(
        'SELECT product_id, price, name, light FROM products WHERE product_id = 16',
        ALL,
      ),
    )
    expect(result.columns).toEqual(['product_id', 'price', 'name', 'light'])
    expect(result.columnTypes).toEqual(['integer', 'real', 'text', 'null'])
    expect(result.rows).toEqual([[16, 9.5, 'Terracotta Pot, 6 in', null]])
  })

  it('returns the last statement that produces a table', async () => {
    const result = resultOf(
      await engine.run('SELECT 1; SELECT 2 AS two; DELETE FROM products;', ALL),
    )
    expect(result.rows).toEqual([[2]])
  })

  it('keeps column names when no rows match', async () => {
    const result = resultOf(await engine.run('SELECT name FROM products WHERE price > 1000', ALL))
    expect(result).toMatchObject({ columns: ['name'], rows: [], truncated: false })
  })

  it('reports SQL that returns no table', async () => {
    expect(await engine.run('-- just a comment', ALL)).toEqual({ kind: 'no-result' })
  })

  it('reports SQLite errors', async () => {
    expect(await engine.run('SELEC name FROM products', ALL)).toEqual({
      kind: 'error',
      message: 'near "SELEC": syntax error',
    })
  })

  it('stops collecting rows at the limit', async () => {
    const db = (await databases()).open(ALL)
    try {
      const result = resultOf(runOn(db, 'SELECT * FROM order_items', 100))
      expect(result.rows).toHaveLength(100)
      expect(result.truncated).toBe(true)
    } finally {
      db.close()
    }
  })
})
