/**
 * Runs SQL off the main thread, so a slow query can never freeze the page:
 * the page simply stops this worker and starts a new one.
 */
import initSqlJs from 'sql.js'
import wasmUrl from 'sql.js/dist/sql-wasm-browser.wasm?url'
import seedSql from '../../data/fern_and_fig.sql?raw'
import { createDatabaseFactory } from './database'
import type { RunRequest, WorkerMessage } from './protocol'
import { runOn } from './runner'

interface WorkerScope {
  postMessage(message: WorkerMessage): void
  addEventListener(type: 'message', listener: (event: MessageEvent<RunRequest>) => void): void
}
const scope = self as unknown as WorkerScope

const factory = initSqlJs({ locateFile: () => wasmUrl, useOldExtensionFunctions: false }).then(
  (SQL) => createDatabaseFactory(SQL, seedSql),
)

factory.then(
  () => scope.postMessage({ type: 'ready' }),
  (error: unknown) => scope.postMessage({ type: 'failed', message: String(error) }),
)

scope.addEventListener('message', (event) => {
  const { id, sql, tables } = event.data
  void factory.then((databases) => {
    const db = databases.open(tables)
    try {
      scope.postMessage({ type: 'outcome', id, outcome: runOn(db, sql) })
    } finally {
      db.close()
    }
  })
})
