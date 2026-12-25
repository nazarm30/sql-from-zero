import { describe, expect, it } from 'vitest'
import { checkAnswer, codeOnly } from './checker'
import { explainError } from './errors'
import { formatCell, formatReal } from './format'
import type { Cell, ResultSet } from './types'

const set = (columns: string[], rows: Cell[][], truncated = false): ResultSet => ({
  columns,
  columnTypes: columns.map(() => 'mixed'),
  rows,
  truncated,
})

const expected = set(
  ['name', 'price'],
  [
    ['Prayer Plant', 16],
    ['Parlor Palm', 19],
    ['Cast Iron Plant', 27],
  ],
)

describe('checkAnswer', () => {
  it('accepts the same rows in any order by default', () => {
    const got = set(['n', 'p'], [...expected.rows].reverse())
    expect(checkAnswer(got, expected, 'SELECT ...')).toEqual({ correct: true })
  })

  it('compares numbers after rounding, and numeric text as numbers', () => {
    const got = set(
      ['name', 'price'],
      [
        ['Prayer Plant', '16.0'],
        ['Parlor Palm', 19.0000001],
        ['Cast Iron Plant', 27],
      ],
    )
    expect(checkAnswer(got, expected, '')).toEqual({ correct: true })
  })

  it('keeps text case-sensitive', () => {
    const got = set(
      ['name', 'price'],
      [
        ['prayer plant', 16],
        ['Parlor Palm', 19],
        ['Cast Iron Plant', 27],
      ],
    )
    expect(checkAnswer(got, expected, '')).toEqual({
      correct: false,
      reason: 'wrong-values',
      matching: 2,
      expected: 3,
    })
  })

  it('needs a table', () => {
    expect(checkAnswer(null, expected, '')).toEqual({ correct: false, reason: 'no-result' })
  })

  it('counts columns first', () => {
    const got = set(['name'], [['Prayer Plant'], ['Parlor Palm'], ['Cast Iron Plant']])
    expect(checkAnswer(got, expected, '')).toEqual({
      correct: false,
      reason: 'column-count',
      got: 1,
      expected: 2,
    })
  })

  it('says when there are too many or too few rows', () => {
    const more = set(expected.columns, [...expected.rows, ['ZZ Plant', 26]])
    expect(checkAnswer(more, expected, '')).toMatchObject({ reason: 'too-many-rows', got: 4 })
    const fewer = set(expected.columns, expected.rows.slice(0, 1))
    expect(checkAnswer(fewer, expected, '')).toMatchObject({ reason: 'too-few-rows', got: 1 })
  })

  it('treats a truncated result as too many rows', () => {
    const huge = set(expected.columns, expected.rows, true)
    expect(checkAnswer(huge, expected, '')).toMatchObject({
      reason: 'too-many-rows',
      atLeast: true,
    })
  })

  it('spots columns in a different order', () => {
    const swapped = set(
      ['price', 'name'],
      expected.rows.map(([a, b]) => [b ?? null, a ?? null]),
    )
    expect(checkAnswer(swapped, expected, '')).toEqual({ correct: false, reason: 'column-order' })
  })

  it('checks row order only when it matters', () => {
    const reversed = set(expected.columns, [...expected.rows].reverse())
    expect(checkAnswer(reversed, expected, '', { orderMatters: true })).toEqual({
      correct: false,
      reason: 'wrong-order',
    })
    expect(checkAnswer(expected, expected, '', { orderMatters: true })).toEqual({ correct: true })
  })

  it('checks column names, ignoring case, when asked', () => {
    const renamed = set(['product', 'PRICE_USD'], expected.rows)
    const target = set(['product', 'price_usd'], expected.rows)
    expect(checkAnswer(renamed, target, '', { checkColumnNames: true })).toEqual({ correct: true })
    expect(checkAnswer(expected, target, '', { checkColumnNames: true })).toEqual({
      correct: false,
      reason: 'column-names',
      expected: ['product', 'price_usd'],
    })
  })

  it('requires keywords outside comments and quotes', () => {
    const options = { requires: ['DISTINCT', 'LEFT JOIN'] }
    expect(
      checkAnswer(expected, expected, 'select distinct x from a left\n  join b', options),
    ).toEqual({
      correct: true,
    })
    expect(
      checkAnswer(
        expected,
        expected,
        "SELECT x -- DISTINCT\nFROM a WHERE y = 'LEFT JOIN'",
        options,
      ),
    ).toEqual({ correct: false, reason: 'missing-keyword', keywords: ['DISTINCT', 'LEFT JOIN'] })
  })
})

describe('codeOnly', () => {
  it('blanks out comments and text, keeping quotes balanced', () => {
    expect(codeOnly("select 'it''s -- not a comment' /* note */ from t -- end")).toBe(
      "SELECT ''   FROM T  ",
    )
  })
})

describe('explainError', () => {
  it.each([
    ['no such table: orders', { kind: 'unknown-table', name: 'orders' }],
    ['no such column: nme', { kind: 'unknown-column', name: 'nme' }],
    ['ambiguous column name: customer_id', { kind: 'ambiguous-column', name: 'customer_id' }],
    ['no such function: SUMM', { kind: 'unknown-function', name: 'SUMM' }],
    ['near "FROM": syntax error', { kind: 'syntax', near: 'FROM' }],
    ['incomplete input', { kind: 'incomplete' }],
    ['misuse of aggregate: COUNT()', { kind: 'aggregate-misuse' }],
    ['wrong number of arguments to function AVG()', { kind: 'arguments', name: 'AVG' }],
    ['unrecognized token: "\'Plants"', { kind: 'unrecognized-token', token: "'Plants" }],
    [
      'SELECTs to the left and right of UNION ALL do not have the same number of result columns',
      { kind: 'set-columns' },
    ],
    ['ORDER BY clause should come after UNION not before', { kind: 'set-order-by' }],
    ['something else entirely', { kind: 'other' }],
  ])('%s', (message, explanation) => {
    expect(explainError(message)).toEqual(explanation)
  })
})

describe('formatting', () => {
  it('prints REAL values the way SQLite does', () => {
    expect(formatReal(34)).toBe('34.0')
    expect(formatReal(9.5)).toBe('9.5')
    expect(formatReal(0.1 + 0.2)).toBe('0.3')
    expect(formatReal(4.266666666666667)).toBe('4.26666666666667')
  })

  it('prints cells by column type', () => {
    expect(formatCell(34, 'integer')).toBe('34')
    expect(formatCell(34, 'real')).toBe('34.0')
    expect(formatCell(null, 'text')).toBe('NULL')
    expect(formatCell('Echeveria', 'text')).toBe('Echeveria')
  })
})
