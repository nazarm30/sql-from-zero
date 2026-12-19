import type { RunOutcome } from './types'

/** Messages between the page and the SQL worker. */
export interface RunRequest {
  id: number
  sql: string
  tables: readonly string[]
}

export type WorkerMessage =
  | { type: 'ready' }
  | { type: 'failed'; message: string }
  | { type: 'outcome'; id: number; outcome: RunOutcome }
