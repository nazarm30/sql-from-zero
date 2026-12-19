/** A single value in a query result, as the rest of the app sees it. */
export type Cell = string | number | null

/**
 * What SQLite actually stored in a result column, so the table can show 34.0 for a REAL
 * and 34 for an INTEGER, the way SQLite itself prints them.
 */
export type ColumnType = 'integer' | 'real' | 'text' | 'blob' | 'null' | 'mixed'

export interface ResultSet {
  columns: string[]
  columnTypes: ColumnType[]
  rows: Cell[][]
  /** True when the query returned more rows than the engine keeps (see MAX_ROWS). */
  truncated: boolean
}

export type RunOutcome =
  /** The last statement that returns a table did so (possibly with zero rows). */
  | { kind: 'result'; result: ResultSet }
  /** The SQL ran, but nothing in it returns a table (e.g. only comments, or a DELETE). */
  | { kind: 'no-result' }
  /** SQLite rejected the SQL; `message` is SQLite's own text. */
  | { kind: 'error'; message: string }
  /** The query ran for too long and was stopped. */
  | { kind: 'timeout' }

/** Runs student SQL against the Fern & Fig database. */
export interface SqlEngine {
  /**
   * Runs `sql` on a fresh copy of the database that contains only `tables`,
   * so every run starts from the same data and nothing a student does can break it.
   */
  run(sql: string, tables: readonly string[]): Promise<RunOutcome>
}
