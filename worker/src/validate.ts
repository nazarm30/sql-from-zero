import {
  DEVICES,
  EVENT_NAMES,
  LIMITS,
  TASK_KINDS,
  type EventName,
} from '../../src/analytics/schema'

/** An event as it will be stored. Missing values are null. */
export interface CleanEvent {
  name: EventName
  level: number | null
  task: string | null
  lesson: string | null
  kind: string | null
  detail: string | null
  n: number | null
}

export interface CleanBatch {
  sid: string
  lang: string
  device: string
  events: CleanEvent[]
}

const ID = /^[a-z0-9-]+$/
const SID = /^[a-z0-9]{8,36}$/
// Letters, digits and a little punctuation: enough for "wrong:columns" or "linkedin.com".
const DETAIL = /^[\p{L}\p{N} .:_/-]+$/u

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

function oneOf<T extends string>(list: readonly T[], value: unknown): T | null {
  return typeof value === 'string' && (list as readonly string[]).includes(value)
    ? (value as T)
    : null
}

function int(value: unknown, max: number): number | null {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= max
    ? value
    : null
}

function id(value: unknown): string | null {
  return typeof value === 'string' && value.length <= LIMITS.idLength && ID.test(value)
    ? value
    : null
}

function detail(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const text = value.trim().slice(0, LIMITS.detailLength)
  return text && DETAIL.test(text) ? text : null
}

function cleanEvent(value: unknown): CleanEvent | null {
  if (!isObject(value)) return null
  const name = oneOf(EVENT_NAMES, value.name)
  if (!name) return null
  return {
    name,
    level: int(value.level, 99),
    task: id(value.task),
    lesson: id(value.lesson),
    kind: oneOf(TASK_KINDS, value.kind),
    detail: detail(value.detail),
    n: int(value.n, 1000),
  }
}

/**
 * Reads a request body. Returns null for anything that isn't a batch from the site; inside a
 * batch, events that don't fit the schema are dropped one by one and the rest are kept.
 */
export function parseBatch(text: string): CleanBatch | null {
  if (text.length > LIMITS.batchBytes) return null
  let body: unknown
  try {
    body = JSON.parse(text)
  } catch {
    return null
  }
  if (!isObject(body) || !Array.isArray(body.events)) return null
  if (typeof body.sid !== 'string' || !SID.test(body.sid)) return null
  const lang = oneOf(['en', 'uk'], body.lang)
  const device = oneOf(DEVICES, body.device)
  if (!lang || !device) return null

  const events = body.events
    .slice(0, LIMITS.eventsPerBatch)
    .map(cleanEvent)
    .filter((event): event is CleanEvent => event !== null)
  return { sid: body.sid, lang, device, events }
}

/** "GB" from Cloudflare, or "XX" when it doesn't know (e.g. Tor). */
export function countryCode(value: unknown): string {
  return typeof value === 'string' && /^[A-Z]{2}$/.test(value) && value !== 'T1' ? value : 'XX'
}
