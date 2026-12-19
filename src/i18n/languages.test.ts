import { describe, expect, it } from 'vitest'
import { en } from './en'
import { DICTIONARIES, LANGUAGES, detectLanguage, translate } from './languages'

describe('detectLanguage', () => {
  const none = { search: '', stored: null, browser: [] as string[] }

  it('defaults to English', () => {
    expect(detectLanguage(none)).toBe('en')
  })

  it('follows the browser language, ignoring the region', () => {
    expect(detectLanguage({ ...none, browser: ['uk-UA', 'en'] })).toBe('uk')
  })

  it('skips browser languages the course does not offer', () => {
    expect(detectLanguage({ ...none, browser: ['de-DE', 'uk'] })).toBe('uk')
  })

  it('prefers a saved choice over the browser', () => {
    expect(detectLanguage({ ...none, stored: 'en', browser: ['uk-UA'] })).toBe('en')
  })

  it('prefers a ?lang= link over everything else', () => {
    expect(detectLanguage({ search: '?lang=uk', stored: 'en', browser: ['en'] })).toBe('uk')
  })

  it('ignores unknown values', () => {
    expect(detectLanguage({ search: '?lang=fr', stored: 'xx', browser: [] })).toBe('en')
  })
})

describe('dictionaries', () => {
  const keys = Object.keys(en).sort()

  it.each(LANGUAGES)('%s has exactly the English keys, none empty', (language) => {
    const dictionary = DICTIONARIES[language]
    expect(Object.keys(dictionary).sort()).toEqual(keys)
    for (const value of Object.values(dictionary)) expect(value.trim()).not.toBe('')
  })

  it.each(LANGUAGES)('%s keeps every {placeholder} from English', (language) => {
    const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort().join(' ')
    const byKey = (dictionary: Record<string, string>) =>
      Object.fromEntries(Object.entries(dictionary).map(([key, text]) => [key, placeholders(text)]))
    expect(byKey(DICTIONARIES[language])).toEqual(byKey(en))
  })
})

describe('translate', () => {
  it('fills in placeholders', () => {
    expect(translate('en', 'footer.madeBy', { author: 'Nazar' })).toBe('Made by Nazar')
    expect(translate('uk', 'footer.madeBy', { author: 'Nazar' })).toBe('Автор: Nazar')
  })

  it('leaves unknown placeholders visible', () => {
    expect(translate('en', 'footer.madeBy')).toBe('Made by {author}')
  })
})
