import type { Cell, ResultSet } from './types'

export interface CheckOptions {
  /** Rows must come in the same order as the reference (tasks about ORDER BY). */
  orderMatters?: boolean
  /** Numbers are compared after rounding to this many decimals. Default 2. */
  decimals?: number
  /** Column names must match too, ignoring case (tasks about AS). */
  checkColumnNames?: boolean
  /** Keywords the student must use, e.g. ["DISTINCT"] or ["LEFT JOIN"]. */
  requires?: readonly string[]
}

export type Verdict =
  | { correct: true }
  | { correct: false; reason: 'no-result' }
  | { correct: false; reason: 'column-count'; got: number; expected: number }
  | { correct: false; reason: 'too-many-rows'; got: number; expected: number; atLeast: boolean }
  | { correct: false; reason: 'too-few-rows'; got: number; expected: number }
  | { correct: false; reason: 'wrong-order' }
  | { correct: false; reason: 'column-order' }
  | { correct: false; reason: 'wrong-values'; matching: number; expected: number }
  | { correct: false; reason: 'column-names'; expected: string[] }
  | { correct: false; reason: 'missing-keyword'; keywords: string[] }

/** A comparable key for one value: numbers are rounded, numeric text counts as a number. */
function cellKey(value: Cell, decimals: number): string {
  if (value === null) return 'null'
  let number: number
  if (typeof value === 'number') {
    number = value
  } else {
    const text = value.trim()
    if (text === '' || !Number.isFinite(Number(text))) return `s:${text}`
    number = Number(text)
  }
  const scale = 10 ** decimals
  const rounded = Math.round(number * scale) / scale
  return `n:${rounded === 0 ? 0 : rounded}`
}

const rowKeys = (rows: Cell[][], decimals: number) =>
  rows.map((row) => row.map((value) => cellKey(value, decimals)).join('\u0001'))

const columnKeys = (rows: Cell[][], column: number, decimals: number) =>
  rows.map((row) => cellKey(row[column] ?? null, decimals))

function counts(keys: string[]): Map<string, number> {
  const map = new Map<string, number>()
  for (const key of keys) map.set(key, (map.get(key) ?? 0) + 1)
  return map
}

/** How many items of `b` can be paired with an equal item of `a`. */
function overlap(a: string[], b: string[]): number {
  const left = counts(a)
  let matched = 0
  for (const key of b) {
    const n = left.get(key) ?? 0
    if (n > 0) {
      matched++
      left.set(key, n - 1)
    }
  }
  return matched
}

const sameItems = (a: string[], b: string[]) => a.length === b.length && overlap(a, b) === a.length
const sameSequence = (a: string[], b: string[]) =>
  a.length === b.length && a.every((key, i) => key === b[i])

/** Columns hold the right data but sit in a different order. */
function columnsPermuted(got: ResultSet, expected: ResultSet, decimals: number): boolean {
  const used = new Set<number>()
  return expected.columns.every((_, e) => {
    const target = columnKeys(expected.rows, e, decimals)
    for (let g = 0; g < got.columns.length; g++) {
      if (!used.has(g) && sameItems(columnKeys(got.rows, g, decimals), target)) {
        used.add(g)
        return true
      }
    }
    return false
  })
}

/**
 * The student's SQL with comments and text in quotes blanked out, in capitals, so a
 * keyword only counts when it is really part of the query.
 */
export function codeOnly(sql: string): string {
  let out = ''
  let i = 0
  while (i < sql.length) {
    const rest = sql.slice(i)
    if (rest.startsWith('--')) {
      const end = sql.indexOf('\n', i)
      i = end === -1 ? sql.length : end
      out += ' '
    } else if (rest.startsWith('/*')) {
      const end = sql.indexOf('*/', i + 2)
      i = end === -1 ? sql.length : end + 2
      out += ' '
    } else if (sql[i] === "'") {
      let j = i + 1
      while (j < sql.length && !(sql[j] === "'" && sql[j + 1] !== "'")) j += sql[j] === "'" ? 2 : 1
      i = j + 1
      out += "''"
    } else {
      out += sql[i]
      i++
    }
  }
  return out.toUpperCase()
}

const keywordPattern = (keyword: string) =>
  new RegExp(`\\b${keyword.trim().toUpperCase().split(/\s+/).join('\\s+')}\\b`)

/** Compares a student's result with the reference result and says what, if anything, is off. */
export function checkAnswer(
  got: ResultSet | null,
  expected: ResultSet,
  studentSql: string,
  options: CheckOptions = {},
): Verdict {
  const decimals = options.decimals ?? 2
  if (!got) return { correct: false, reason: 'no-result' }
  if (got.columns.length !== expected.columns.length) {
    return {
      correct: false,
      reason: 'column-count',
      got: got.columns.length,
      expected: expected.columns.length,
    }
  }
  if (got.truncated) {
    return {
      correct: false,
      reason: 'too-many-rows',
      got: got.rows.length,
      expected: expected.rows.length,
      atLeast: true,
    }
  }

  const g = rowKeys(got.rows, decimals)
  const e = rowKeys(expected.rows, decimals)
  const sameRows = sameItems(g, e)

  if (sameRows) {
    if (options.orderMatters && !sameSequence(g, e))
      return { correct: false, reason: 'wrong-order' }

    if (options.checkColumnNames) {
      const name = (column: string) => column.trim().toLowerCase()
      if (got.columns.some((column, i) => name(column) !== name(expected.columns[i] ?? ''))) {
        return { correct: false, reason: 'column-names', expected: expected.columns }
      }
    }

    const code = codeOnly(studentSql)
    const missing = (options.requires ?? []).filter((k) => !keywordPattern(k).test(code))
    if (missing.length > 0) return { correct: false, reason: 'missing-keyword', keywords: missing }

    return { correct: true }
  }

  if (g.length > e.length) {
    return {
      correct: false,
      reason: 'too-many-rows',
      got: g.length,
      expected: e.length,
      atLeast: false,
    }
  }
  if (g.length < e.length) {
    return { correct: false, reason: 'too-few-rows', got: g.length, expected: e.length }
  }
  if (columnsPermuted(got, expected, decimals)) return { correct: false, reason: 'column-order' }
  return { correct: false, reason: 'wrong-values', matching: overlap(e, g), expected: e.length }
}
