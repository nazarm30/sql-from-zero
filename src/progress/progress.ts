import { useSyncExternalStore } from 'react'

/** Everything we remember about a student, kept only in their browser. */
export interface Progress {
  solved: Record<string, { at: string; firstTry: boolean }>
  drafts: Record<string, string>
  /** Lessons read to the last step. */
  lessons: Record<string, { at: string }>
}

export const PROGRESS_KEY = 'sfz.progress'
const EMPTY: Progress = { solved: {}, drafts: {}, lessons: {} }

let cachedRaw: string | null = null
let cached: Progress = EMPTY
const listeners = new Set<() => void>()
const changeListeners = new Set<(before: Progress, after: Progress) => void>()

function readRaw(): string | null {
  try {
    return localStorage.getItem(PROGRESS_KEY)
  } catch {
    return null
  }
}

function parse(raw: string | null): Progress {
  if (!raw) return EMPTY
  try {
    const value = JSON.parse(raw) as Partial<Progress>
    return { solved: value.solved ?? {}, drafts: value.drafts ?? {}, lessons: value.lessons ?? {} }
  } catch {
    return EMPTY
  }
}

/** The current progress; the same object until something changes. */
export function getProgress(): Progress {
  const raw = readRaw()
  if (raw !== cachedRaw) {
    cachedRaw = raw
    cached = parse(raw)
  }
  return cached
}

function update(change: (current: Progress) => Progress) {
  const before = getProgress()
  const next = change(before)
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(next))
  } catch {
    // Storage blocked (e.g. private mode): keep the change for this visit only.
    cachedRaw = JSON.stringify(next)
    cached = next
  }
  for (const listener of listeners) listener()
  if (next !== before) for (const listener of changeListeners) listener(before, next)
}

/**
 * Calls back with the progress before and after each change made in this tab. Analytics uses
 * it to notice tasks solved and lessons finished, wherever in the app that happens.
 */
export function onProgressChange(listener: (before: Progress, after: Progress) => void) {
  changeListeners.add(listener)
  return () => {
    changeListeners.delete(listener)
  }
}

export function markSolved(taskId: string, firstTry: boolean) {
  update((p) =>
    p.solved[taskId]
      ? p
      : { ...p, solved: { ...p.solved, [taskId]: { at: new Date().toISOString(), firstTry } } },
  )
}

export function markLessonRead(lessonId: string) {
  update((p) =>
    p.lessons[lessonId]
      ? p
      : { ...p, lessons: { ...p.lessons, [lessonId]: { at: new Date().toISOString() } } },
  )
}

export function saveDraft(taskId: string, sql: string) {
  update((p) => {
    const drafts = { ...p.drafts }
    if (sql.trim()) drafts[taskId] = sql
    else delete drafts[taskId]
    return { ...p, drafts }
  })
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  const onStorage = (event: StorageEvent) => {
    if (event.key === PROGRESS_KEY) listener()
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

/** Progress that re-renders when it changes, in this tab or another. */
export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, getProgress, getProgress)
}
