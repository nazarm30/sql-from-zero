import { createContext, useContext } from 'react'
import type { MessageKey, PluralKey } from './en'
import type { Language } from './languages'

export interface I18nValue {
  language: Language
  setLanguage: (language: Language) => void
  t: (key: MessageKey, values?: Record<string, string | number>) => string
  /** A message that depends on a number, e.g. tn('count.rows', 3) → "3 rows". */
  tn: (key: PluralKey, count: number, values?: Record<string, string | number>) => string
}

export const I18nContext = createContext<I18nValue | null>(null)

export function useI18n(): I18nValue {
  const value = useContext(I18nContext)
  if (!value) throw new Error('useI18n must be used inside <I18nProvider>')
  return value
}
