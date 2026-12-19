import initSqlJs from 'sql.js'
import seedSql from '../../data/fern_and_fig.sql?raw'
import type { StartableEngine } from '../engine/client'
import { createDatabaseFactory, type DatabaseFactory } from '../engine/database'
import { runOn } from '../engine/runner'

let factory: Promise<DatabaseFactory> | null = null

/** The real database and runner, in-process instead of in a worker, for tests. */
export function databases(): Promise<DatabaseFactory> {
  factory ??= initSqlJs({ useOldExtensionFunctions: false }).then((SQL) =>
    createDatabaseFactory(SQL, seedSql),
  )
  return factory
}

export function createTestEngine(): StartableEngine {
  return {
    start: async () => {
      await databases()
    },
    run: async (sql, tables) => {
      const db = (await databases()).open(tables)
      try {
        return runOn(db, sql)
      } finally {
        db.close()
      }
    },
  }
}
