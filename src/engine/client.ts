import type { RunRequest, WorkerMessage } from './protocol'
import type { RunOutcome, SqlEngine } from './types'

/** How long a query may run before it is stopped. Every task's answer takes milliseconds. */
export const QUERY_TIMEOUT_MS = 5000

export interface StartableEngine extends SqlEngine {
  /** Starts loading the engine. Safe to call many times; retries after a failure. */
  start(): Promise<void>
}

interface Pending {
  resolve: (outcome: RunOutcome) => void
  timer: ReturnType<typeof setTimeout>
}

/**
 * Talks to the SQL worker. If a query runs too long, the worker is stopped (the only way to
 * interrupt SQLite mid-query) and a fresh one starts on the next run.
 */
export class WorkerEngine implements StartableEngine {
  private worker: Worker | null = null
  private ready: Promise<Worker> | null = null
  private readonly pending = new Map<number, Pending>()
  private nextId = 1
  private readonly createWorker: () => Worker
  private readonly timeoutMs: number

  constructor(createWorker: () => Worker, timeoutMs = QUERY_TIMEOUT_MS) {
    this.createWorker = createWorker
    this.timeoutMs = timeoutMs
  }

  start(): Promise<void> {
    return this.whenReady().then(() => undefined)
  }

  async run(sql: string, tables: readonly string[]): Promise<RunOutcome> {
    const worker = await this.whenReady()
    const id = this.nextId++
    return new Promise((resolve) => {
      const timer = setTimeout(() => {
        this.pending.delete(id)
        this.stop()
        resolve({ kind: 'timeout' })
      }, this.timeoutMs)
      this.pending.set(id, { resolve, timer })
      const request: RunRequest = { id, sql, tables: [...tables] }
      worker.postMessage(request)
    })
  }

  private whenReady(): Promise<Worker> {
    this.ready ??= new Promise<Worker>((resolve, reject) => {
      const worker = this.createWorker()
      this.worker = worker
      worker.addEventListener('message', (event: MessageEvent<WorkerMessage>) => {
        const message = event.data
        if (message.type === 'ready') resolve(worker)
        else if (message.type === 'failed') reject(new Error(message.message))
        else this.settle(message.id, message.outcome)
      })
      worker.addEventListener('error', (event) => {
        reject(new Error(event.message || 'The SQL engine could not start'))
      })
    }).catch((error: unknown) => {
      this.stop()
      throw error
    })
    return this.ready
  }

  private settle(id: number, outcome: RunOutcome) {
    const pending = this.pending.get(id)
    if (!pending) return
    clearTimeout(pending.timer)
    this.pending.delete(id)
    pending.resolve(outcome)
  }

  private stop() {
    this.worker?.terminate()
    this.worker = null
    this.ready = null
    // Anything queued behind the stopped query never ran; report it the same way.
    for (const pending of this.pending.values()) {
      clearTimeout(pending.timer)
      pending.resolve({ kind: 'timeout' })
    }
    this.pending.clear()
  }
}

let defaultEngine: WorkerEngine | null = null

/** The app's engine. Nothing is downloaded until the first start() or run(). */
export function getDefaultEngine(): WorkerEngine {
  defaultEngine ??= new WorkerEngine(
    () => new Worker(new URL('./sql.worker.ts', import.meta.url), { type: 'module' }),
  )
  return defaultEngine
}
