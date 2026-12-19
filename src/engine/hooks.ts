import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { getDefaultEngine, type StartableEngine } from './client'

export const EngineContext = createContext<StartableEngine | null>(null)

export function useEngine(): StartableEngine {
  return useContext(EngineContext) ?? getDefaultEngine()
}

export type EngineStatus = 'loading' | 'ready' | 'failed'

/** Starts the engine as soon as a screen needs it, and offers a retry if it fails. */
export function useEngineStatus(engine: StartableEngine): {
  status: EngineStatus
  retry: () => void
} {
  const [status, setStatus] = useState<EngineStatus>('loading')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    engine.start().then(
      () => active && setStatus('ready'),
      () => active && setStatus('failed'),
    )
    return () => {
      active = false
    }
  }, [engine, attempt])

  const retry = useCallback(() => {
    setStatus('loading')
    setAttempt((n) => n + 1)
  }, [])

  return { status, retry }
}
