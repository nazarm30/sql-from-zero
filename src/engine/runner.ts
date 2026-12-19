import type { Database, Statement } from 'sql.js'
import type { Cell, ColumnType, ResultSet, RunOutcome } from './types'

/** Rows kept per result. Plenty for any task; stops a runaway join from filling memory. */
export const MAX_ROWS = 2000

type RawValue = number | bigint | string | Uint8Array | null
type RawCellType = Exclude<ColumnType, 'mixed'>

// sql.js returns INTEGER values as BigInt when asked, which is how we tell 34 from 34.0.
// The option exists at runtime but is missing from @types/sql.js.
const readRow = (statement: Statement): RawValue[] =>
  (statement.get as (params: null, config: { useBigInt: boolean }) => RawValue[])(null, {
    useBigInt: true,
  })

function toCell(value: RawValue): [Cell, RawCellType] {
  if (value === null) return [null, 'null']
  if (typeof value === 'bigint') return [Number(value), 'integer']
  if (typeof value === 'number') return [value, 'real']
  if (typeof value === 'string') return [value, 'text']
  return [`[${value.length} bytes]`, 'blob']
}

function columnType(seen: Set<RawCellType>): ColumnType {
  seen.delete('null')
  if (seen.size === 0) return 'null'
  if (seen.size === 1) return [...seen][0] ?? 'null'
  return 'mixed'
}

/**
 * Runs every statement in `sql` and returns the table produced by the last statement that
 * returns one, which is what a student expects when they write several statements.
 */
export function runOn(db: Database, sql: string, maxRows = MAX_ROWS): RunOutcome {
  let last: ResultSet | null = null
  try {
    for (const statement of db.iterateStatements(sql)) {
      try {
        const columns = statement.getColumnNames()
        const seen = columns.map(() => new Set<RawCellType>())
        const rows: Cell[][] = []
        let truncated = false
        while (statement.step()) {
          if (rows.length >= maxRows) {
            truncated = true
            break
          }
          rows.push(
            readRow(statement).map((value, i) => {
              const [cell, type] = toCell(value)
              seen[i]?.add(type)
              return cell
            }),
          )
        }
        if (columns.length > 0) {
          last = { columns, columnTypes: seen.map(columnType), rows, truncated }
        }
      } finally {
        statement.free()
      }
    }
  } catch (error) {
    return { kind: 'error', message: error instanceof Error ? error.message : String(error) }
  }
  return last ? { kind: 'result', result: last } : { kind: 'no-result' }
}
