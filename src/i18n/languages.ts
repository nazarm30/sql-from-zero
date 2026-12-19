import { en, type Dictionary, type MessageKey } from './en'
import { uk } from './uk'

export const LANGUAGES = ['en', 'uk'] as const
export type Language = (typeof LANGUAGES)[number]

export const DEFAULT_LANGUAGE: Language = 'en'
export const STORAGE_KEY = 'sfz.language'

/** How each language names itself in the switcher. */
export const LANGUAGE_LABELS: Record<Language, string> = { en: 'EN', uk: 'УКР' }

export const DICTIONARIES: Record<Language, Dictionary> = { en, uk }

export function isLanguage(value: unknown): value is Language {
  return typeof value === 'string' && (LANGUAGES as readonly string[]).includes(value)
}

interface DetectInput {
  /** The page's query string, e.g. "?lang=uk". */
  search: string
  /** The language saved from an earlier visit, if any. */
  stored: string | null
}

/**
 * Picks the language to show: a ?lang= link first, then the visitor's saved choice,
 * then English. The browser's own language is deliberately ignored, so every first
 * visit starts in English; Ukrainian students switch once or use a ?lang=uk link.
 */
export function detectLanguage({ search, stored }: DetectInput): Language {
  const fromLink = new URLSearchParams(search).get('lang')
  if (isLanguage(fromLink)) return fromLink
  if (isLanguage(stored)) return stored
  return DEFAULT_LANGUAGE
}

/** Looks up a message and fills in {placeholders}. Falls back to English. */
export function translate(
  language: Language,
  key: MessageKey,
  values: Record<string, string | number> = {},
): string {
  const template = DICTIONARIES[language][key] ?? en[key]
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in values ? String(values[name]) : match,
  )
}
