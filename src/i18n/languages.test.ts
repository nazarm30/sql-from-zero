import { describe, expect, it } from 'vitest'
import { en } from './en'
import { DICTIONARIES, LANGUAGES, detectLanguage, translate, translatePlural } from './languages'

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
  const texts = (value: string | object): string[] =>
    typeof value === 'string' ? [value] : Object.values(value as Record<string, string>)
  const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort().join(' ')

  it.each(LANGUAGES)('%s has exactly the English keys, none empty', (language) => {
    const dictionary = DICTIONARIES[language]
    expect(Object.keys(dictionary).sort()).toEqual(keys)
    for (const value of Object.values(dictionary)) {
      for (const text of texts(value)) expect(text.trim()).not.toBe('')
    }
  })

  it.each(LANGUAGES)(
    '%s keeps every {placeholder} from English, in every plural form',
    (language) => {
      for (const [key, value] of Object.entries(DICTIONARIES[language])) {
        const source = en[key as keyof typeof en]
        const expected = placeholders(texts(source)[0] ?? '')
        for (const text of texts(value)) expect([key, placeholders(text)]).toEqual([key, expected])
      }
    },
  )

  it.each(LANGUAGES)('%s has every plural form its grammar needs', (language) => {
    const needed = new Intl.PluralRules(language).resolvedOptions().pluralCategories
    for (const [key, value] of Object.entries(DICTIONARIES[language])) {
      if (typeof value === 'string') continue
      for (const category of needed) expect([key, category in value]).toEqual([key, true])
    }
  })
})

describe('translatePlural', () => {
  it('uses one and other in English', () => {
    expect(translatePlural('en', 'count.rows', 1)).toBe('1 row')
    expect(translatePlural('en', 'count.rows', 3)).toBe('3 rows')
  })

  it('uses all four Ukrainian forms', () => {
    expect(translatePlural('uk', 'count.rows', 1)).toBe('1 рядок')
    expect(translatePlural('uk', 'count.rows', 3)).toBe('3 рядки')
    expect(translatePlural('uk', 'count.rows', 5)).toBe('5 рядків')
    expect(translatePlural('uk', 'count.rows', 21)).toBe('21 рядок')
    expect(translatePlural('uk', 'count.rows', 12)).toBe('12 рядків')
    expect(translatePlural('uk', 'count.rows', 1.5)).toBe('1.5 рядка')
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
