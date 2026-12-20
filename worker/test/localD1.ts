import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { DatabaseSync, type SQLInputValue } from 'node:sqlite'

const MIGRATIONS = join(import.meta.dirname, '..', 'migrations')

class Statement {
  constructor(
    private readonly db: DatabaseSync,
    readonly sql: string,
    private readonly values: SQLInputValue[] = [],
  ) {}
  bind(...values: unknown[]) {
    return new Statement(this.db, this.sql, values as SQLInputValue[])
  }
  rows() {
    return this.db.prepare(this.sql).all(...this.values)
  }
  async all() {
    return { results: this.rows() }
  }
  async first() {
    return this.rows()[0] ?? null
  }
  async run() {
    this.db.prepare(this.sql).run(...this.values)
    return { success: true }
  }
}

/**
 * An in-memory SQLite database with the same migrations, shaped like the parts of D1 the
 * service uses. D1 is SQLite, so the queries behave the same.
 */
export function localD1() {
  const db = new DatabaseSync(':memory:')
  for (const file of readdirSync(MIGRATIONS).sort()) {
    db.exec(readFileSync(join(MIGRATIONS, file), 'utf8'))
  }
  return {
    sqlite: db,
    prepare: (sql: string) => new Statement(db, sql),
    batch: async (statements: Statement[]) => {
      db.exec('BEGIN')
      try {
        const results = statements.map((s) =>
          /^\s*select/i.test(s.sql) ? { results: s.rows() } : (s.run(), { results: [] }),
        )
        db.exec('COMMIT')
        return results
      } catch (error) {
        db.exec('ROLLBACK')
        throw error
      }
    },
  }
}
