/**
 * One place that records what learners do. Each event goes to two destinations:
 * - course statistics (our own service on Cloudflare): anonymous, no cookies, on unless the
 *   visitor switches it off on the privacy page;
 * - Google Analytics: only after the visitor allows it.
 * Nothing is sent from development, previews or tests, or from the owner's own browser.
 */
import { ANALYTICS } from '../config'
import { onProgressChange } from '../progress/progress'
import { gaEvent, gaLoaded, loadGa, stopGa } from './ga'
import { progressEvents } from './milestones'
import { API_PATHS, LIMITS, type EventBatch, type TrackedEvent } from './schema'
import { getSettings, subscribeSettings } from './settings'

const FLUSH_DELAY_MS = 5_000

let queue: TrackedEvent[] = []
let timer: ReturnType<typeof setTimeout> | undefined
let started = false
let cleanups: (() => void)[] = []

/** Random letters and digits, made once per page load and never stored. */
function makeSessionId(): string {
  const bytes = new Uint8Array(12)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (b) => (b % 36).toString(36)).join('')
}
const sid = makeSessionId()

/** True on the real site, in a browser that isn't the owner's. */
export function onLiveSite(): boolean {
  return (
    typeof window !== 'undefined' &&
    ANALYTICS.hosts.includes(window.location.hostname) &&
    !getSettings().ownerKey
  )
}

const statsOn = () => onLiveSite() && !getSettings().statsOff
const gaOn = () => onLiveSite() && getSettings().consent === 'granted'

function device(): EventBatch['device'] {
  return window.matchMedia?.('(max-width: 640px)').matches ? 'mobile' : 'desktop'
}

function language(): string {
  return document.documentElement.lang === 'uk' ? 'uk' : 'en'
}

/** Sends what's waiting. On the way out of the page, a beacon survives the page closing. */
export function flush(leaving = false) {
  clearTimeout(timer)
  timer = undefined
  while (queue.length > 0) {
    const events = queue.splice(0, LIMITS.eventsPerBatch)
    const batch: EventBatch = { sid, lang: language(), device: device(), events }
    const body = JSON.stringify(batch)
    const url = `${ANALYTICS.endpoint}${API_PATHS.intake}`
    // text/plain keeps it a "simple" request: no extra preflight round trip.
    if (leaving && navigator.sendBeacon?.(url, new Blob([body], { type: 'text/plain' }))) continue
    fetch(url, {
      method: 'POST',
      body,
      keepalive: true,
      headers: { 'Content-Type': 'text/plain' },
    }).catch(() => {
      // Offline or blocked: these events are lost, which is fine for statistics.
    })
  }
}

function gaParams(event: TrackedEvent): Record<string, string | number> {
  const params: Record<string, string | number> = { site_language: language() }
  if (event.task) params.task_id = event.task
  if (event.lesson) params.lesson_id = event.lesson
  if (event.level !== undefined) params.level = event.level
  if (event.kind) params.task_kind = event.kind
  if (event.detail) params.detail = event.detail
  if (event.n !== undefined) params.number = event.n
  return params
}

export function track(event: TrackedEvent) {
  // session_start is a name Google Analytics keeps for itself; it counts visits on its own.
  if (gaOn() && event.name !== 'session_start') gaEvent(event.name, gaParams(event))
  if (!statsOn()) return
  queue.push(event)
  if (queue.length >= 20) flush()
  else timer ??= setTimeout(() => flush(), FLUSH_DELAY_MS)
}

/** Where this visit came from: a utm_source tag, the referring site, or "direct". */
export function visitSource(referrer = document.referrer, search = window.location.search) {
  const tag = new URLSearchParams(search).get('utm_source')
  if (tag)
    return `utm:${tag
      .toLowerCase()
      .replace(/[^a-z0-9._-]/g, '')
      .slice(0, 40)}`
  if (!referrer) return 'direct'
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, '')
    return host === window.location.hostname ? 'direct' : host
  } catch {
    return 'direct'
  }
}

/** Called once when the app starts. */
export function startAnalytics() {
  if (started) return
  started = true
  if (!onLiveSite()) return

  track({ name: 'session_start', detail: visitSource() })
  if (gaOn()) loadGa(ANALYTICS.gaId)

  // React to choices made in the consent banner or on the privacy page.
  cleanups.push(
    subscribeSettings(() => {
      if (gaOn() && !gaLoaded()) loadGa(ANALYTICS.gaId)
      if (!gaOn() && gaLoaded()) stopGa(ANALYTICS.gaId)
      if (!statsOn()) queue = []
    }),
  )

  // Tasks solved, lessons finished and milestones all come from changes in progress.
  cleanups.push(
    onProgressChange((before, after) => {
      for (const event of progressEvents(before, after)) track(event)
    }),
  )

  const leave = () => flush(true)
  const onHidden = () => {
    if (document.visibilityState === 'hidden') leave()
  }
  window.addEventListener('pagehide', leave)
  document.addEventListener('visibilitychange', onHidden)
  cleanups.push(() => {
    window.removeEventListener('pagehide', leave)
    document.removeEventListener('visibilitychange', onHidden)
  })
}

/** For tests: what is waiting to be sent, and a clean slate. */
export function pendingEvents(): readonly TrackedEvent[] {
  return queue
}
export function resetTracking() {
  for (const cleanup of cleanups) cleanup()
  cleanups = []
  queue = []
  clearTimeout(timer)
  timer = undefined
  started = false
}
