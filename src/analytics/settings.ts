import { useSyncExternalStore } from 'react'

/** The visitor's analytics choices, kept in their browser. */
export interface AnalyticsSettings {
  /** Google Analytics: allowed, refused, or not asked yet. */
  consent: 'granted' | 'denied' | null
  /** Course statistics switched off on the privacy page. */
  statsOff: boolean
  /** The dashboard key, saved after unlocking /stats. Its owner's visits aren't counted. */
  ownerKey: string | null
}

export const SETTINGS_KEYS = {
  consent: 'sfz.consent',
  statsOff: 'sfz.statsOff',
  ownerKey: 'sfz.statsKey',
} as const

function read(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function write(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key)
    else localStorage.setItem(key, value)
  } catch {
    // Storage blocked: the choice applies until the page is closed.
  }
  memory[key] = value
  cached = null
  for (const listener of listeners) listener()
}

// Choices made while storage is blocked still hold for this visit.
const memory: Record<string, string | null> = {}
const value = (key: string) => (key in memory ? memory[key]! : read(key))

let cached: AnalyticsSettings | null = null
const listeners = new Set<() => void>()

export function getSettings(): AnalyticsSettings {
  if (!cached) {
    const consent = value(SETTINGS_KEYS.consent)
    cached = {
      consent: consent === 'granted' || consent === 'denied' ? consent : null,
      statsOff: value(SETTINGS_KEYS.statsOff) === '1',
      ownerKey: value(SETTINGS_KEYS.ownerKey) || null,
    }
  }
  return cached
}

export function setConsent(consent: 'granted' | 'denied') {
  write(SETTINGS_KEYS.consent, consent)
}

export function setStatsOff(off: boolean) {
  write(SETTINGS_KEYS.statsOff, off ? '1' : null)
}

export function setOwnerKey(key: string | null) {
  write(SETTINGS_KEYS.ownerKey, key)
}

export function subscribeSettings(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/** Forgets cached values; tests call it after clearing localStorage. */
export function resetSettingsCache() {
  for (const key of Object.keys(memory)) delete memory[key]
  cached = null
}

export function useAnalyticsSettings(): AnalyticsSettings {
  return useSyncExternalStore(subscribeSettings, getSettings, getSettings)
}
