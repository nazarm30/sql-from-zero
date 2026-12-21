/** Site-wide settings that aren't translated. */
export const SITE = {
  author: { name: 'Nazarii Mamonov', url: 'https://github.com/nazarm30' },
  contactEmail: 'nazarmamonov@gmail.com',
} as const

const list = (value: string | undefined) =>
  value
    ?.split(',')
    .map((item) => item.trim())
    .filter(Boolean)

/**
 * Analytics. Nothing is sent anywhere unless the site runs on one of `hosts`, so local
 * development, previews and tests never count as visits. `hosts` comes from the address the
 * build publishes to (SITE_URL in vite.config.ts); VITE_ANALYTICS_ENDPOINT and
 * VITE_ANALYTICS_HOSTS override both, e.g. for an end-to-end test.
 */
export const ANALYTICS = {
  gaId: 'G-VPLBN694EN',
  endpoint: import.meta.env.VITE_ANALYTICS_ENDPOINT ?? 'https://sfz-api.nazarmamonov.workers.dev',
  hosts: list(import.meta.env.VITE_ANALYTICS_HOSTS) ?? ['nazarm30.github.io'],
}
