import { describe, expect, it } from 'vitest'
import { en } from './en'
import { DICTIONARIES, LANGUAGES, detectLanguage, translate } from './languages'

describe('detectLanguage', () => {
  const none = { search: '', stored: null }

  it('defaults to English', () => {
    expect(detectLanguage(none)).toBe('en')
  })

  it("remembers the visitor's saved choice", () => {
    expect(detectLanguage({ ...none, stored: 'uk' })).toBe('uk')
  })

  it('prefers a ?lang= link over a saved choice', () => {
    expect(detectLanguage({ search: '?lang=uk', stored: 'en' })).toBe('uk')
  })

  it('ignores unknown values', () => {
    expect(detectLanguage({ search: '?lang=fr', stored: 'xx' })).toBe('en')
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
