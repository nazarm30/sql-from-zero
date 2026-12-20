/**
 * Google Analytics, loaded only after the visitor allows it. Before that, no Google script
 * runs and no cookie is set.
 */

type Gtag = (...args: unknown[]) => void

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: Gtag
  }
}

let loadedId: string | null = null

export function gaLoaded(): boolean {
  return loadedId !== null
}

export function loadGa(id: string) {
  const disable = `ga-disable-${id}`
  ;(window as unknown as Record<string, unknown>)[disable] = false
  if (loadedId) return
  loadedId = id

  window.dataLayer = window.dataLayer ?? []
  window.gtag = function gtag() {
    // gtag.js expects the arguments object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', id, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  })

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
  document.head.appendChild(script)
}

/** Stops Google Analytics for the rest of the visit and removes its cookies. */
export function stopGa(id: string) {
  ;(window as unknown as Record<string, unknown>)[`ga-disable-${id}`] = true
  const host = window.location.hostname
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0]?.trim()
    if (!name || !/^_ga(_|$)/.test(name)) continue
    for (const domain of ['', `; domain=${host}`, `; domain=.${host}`]) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`
    }
  }
}

export function gaEvent(name: string, params: Record<string, string | number>) {
  if (loadedId) window.gtag?.('event', name, params)
}

/** For tests: forget that the script was loaded. */
export function resetGa() {
  loadedId = null
}
