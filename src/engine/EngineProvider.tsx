import type { ReactNode } from 'react'
import type { StartableEngine } from './client'
import { EngineContext } from './hooks'

/** Lets tests (or a future offline mode) swap in another engine. */
export function EngineProvider({
  engine,
  children,
}: {
  engine: StartableEngine
  children: ReactNode
}) {
  return <EngineContext.Provider value={engine}>{children}</EngineContext.Provider>
}
