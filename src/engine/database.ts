import type { Database, SqlJsStatic } from 'sql.js'

export interface DatabaseFactory {
  /** Every table in the full database. */
  readonly tables: readonly string[]
  /** A fresh, independent copy of the database holding only `tables`. */
  open(tables: readonly string[]): Database
}

/**
 * Builds the database once from its SQL script, then hands out fresh copies.
 * Copies are made from bytes, which takes well under a millisecond, so every query can
 * start from clean data. Each level only sees the tables it has unlocked so far.
 */
export function createDatabaseFactory(SQL: SqlJsStatic, seedSql: string): DatabaseFactory {
  const full = new SQL.Database()
  full.exec(seedSql)
  const listed = full.exec("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name")
  const tables = (listed[0]?.values ?? []).map(([name]) => String(name))
  const fullBytes = full.export()
  full.close()

  const byTableSet = new Map<string, Uint8Array>()

  function bytesFor(wanted: readonly string[]): Uint8Array {
    const keep = new Set(wanted)
    const key = tables.filter((t) => keep.has(t)).join(',')
    let bytes = byTableSet.get(key)
    if (!bytes) {
      const db = new SQL.Database(fullBytes)
      for (const table of tables) if (!keep.has(table)) db.run(`DROP TABLE "${table}"`)
      bytes = db.export()
      db.close()
      byTableSet.set(key, bytes)
    }
    return bytes
  }

  return {
    tables,
    open: (wanted) => new SQL.Database(bytesFor(wanted)),
  }
}
