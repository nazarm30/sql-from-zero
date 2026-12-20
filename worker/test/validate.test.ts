import { describe, expect, it } from 'vitest'
import { countryCode, parseBatch } from '../src/validate'

const batch = (overrides: Record<string, unknown> = {}) =>
  JSON.stringify({
    sid: 'k3j2h4g5f6d7s8a9',
    lang: 'en',
    device: 'desktop',
    events: [
      { name: 'task_check', level: 1, task: 'l1-select-all', kind: 'write', detail: 'pass' },
    ],
    ...overrides,
  })

describe('parseBatch', () => {
  it('keeps a valid batch, filling missing fields with null', () => {
    expect(parseBatch(batch())).toEqual({
      sid: 'k3j2h4g5f6d7s8a9',
      lang: 'en',
      device: 'desktop',
      events: [
        {
          name: 'task_check',
          level: 1,
          task: 'l1-select-all',
          lesson: null,
          kind: 'write',
          detail: 'pass',
          n: null,
        },
      ],
    })
  })

  it('drops events that are not in the schema and keeps the rest', () => {
    const parsed = parseBatch(
      batch({
        events: [
          { name: 'page_view' },
          'nonsense',
          { name: 'hint_open', task: 'l2-where', n: 2 },
          { name: 'lesson_open', lesson: 'Robert"); DROP TABLE events;--' },
        ],
      }),
    )
    expect(parsed?.events.map((e) => e.name)).toEqual(['hint_open', 'lesson_open'])
    expect(parsed?.events[0]?.n).toBe(2)
    expect(parsed?.events[1]?.lesson).toBeNull()
  })

  it('cleans fields one by one instead of trusting them', () => {
    const [event] =
      parseBatch(
        batch({
          events: [
            {
              name: 'task_check',
              level: -1,
              kind: 'hack',
              detail: '<script>',
              n: 1.5,
              task: 'x'.repeat(41),
            },
          ],
        }),
      )?.events ?? []
    expect(event).toMatchObject({ level: null, kind: null, detail: null, n: null, task: null })
  })

  it('keeps referrer hosts and failure reasons as details', () => {
    const details = parseBatch(
      batch({
        events: [
          { name: 'session_start', detail: 'linkedin.com' },
          { name: 'task_check', detail: 'wrong:columns' },
        ],
      }),
    )?.events.map((e) => e.detail)
    expect(details).toEqual(['linkedin.com', 'wrong:columns'])
  })

  it('rejects anything that is not a batch from the site', () => {
    expect(parseBatch('not json')).toBeNull()
    expect(parseBatch('[]')).toBeNull()
    expect(parseBatch(batch({ sid: 'short' }))).toBeNull()
    expect(parseBatch(batch({ lang: 'de' }))).toBeNull()
    expect(parseBatch(batch({ device: 'fridge' }))).toBeNull()
    expect(parseBatch(batch({ events: 'many' }))).toBeNull()
    expect(parseBatch(batch({ detail: 'x'.repeat(20_000) }))).toBeNull()
  })

  it('takes at most 50 events from one batch', () => {
    const events = Array.from({ length: 80 }, () => ({ name: 'task_open' }))
    expect(parseBatch(batch({ events }))?.events).toHaveLength(50)
  })
})

describe('countryCode', () => {
  it('keeps two-letter codes and hides unknown ones as XX', () => {
    expect(countryCode('UA')).toBe('UA')
    expect(countryCode('T1')).toBe('XX')
    expect(countryCode(undefined)).toBe('XX')
    expect(countryCode('gb')).toBe('XX')
  })
})
