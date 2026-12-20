/**
 * The course statistics service. The site sends anonymous events here; the private dashboard
 * reads a summary of them with a secret key. Runs on Cloudflare Workers with a D1 database.
 */
import { API_PATHS } from '../../src/analytics/schema'
import { buildSummary, type SummaryDb } from './summary'
import { countryCode, parseBatch, type CleanBatch } from './validate'

export interface Env {
  DB: D1Database
  /** Comma-separated origins allowed to send events and read the summary. */
  ALLOWED_ORIGINS: string
  /** The dashboard's key; a Worker secret, set from the STATS_KEY GitHub secret. */
  STATS_KEY?: string
}

const INSERT = `INSERT INTO events
  (ts, day, name, sid, country, lang, device, level, task, lesson, kind, detail, n)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`

function allowedOrigin(request: Request, env: Env): string | null {
  const origin = request.headers.get('Origin')
  if (!origin) return null
  const allowed = env.ALLOWED_ORIGINS.split(',').map((o) => o.trim())
  return allowed.includes(origin) ? origin : null
}

function corsHeaders(origin: string | null): Record<string, string> {
  return origin
    ? {
        'Access-Control-Allow-Origin': origin,
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Authorization, Content-Type',
        'Access-Control-Max-Age': '86400',
        Vary: 'Origin',
      }
    : {}
}

function json(body: unknown, status: number, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...headers },
  })
}

async function digest(text: string): Promise<Uint8Array> {
  return new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)))
}

/** Compares the key in a way that takes the same time whether it's close or not. */
export async function keyMatches(given: string, expected: string): Promise<boolean> {
  const [a, b] = await Promise.all([digest(given), digest(expected)])
  let difference = 0
  for (let i = 0; i < a.length; i++) difference |= (a[i] ?? 0) ^ (b[i] ?? 0)
  return difference === 0
}

export async function storeBatch(
  db: D1Database,
  batch: CleanBatch,
  country: string,
  now = new Date(),
): Promise<number> {
  if (batch.events.length === 0) return 0
  const ts = now.toISOString()
  const day = ts.slice(0, 10)
  const statement = db.prepare(INSERT)
  await db.batch(
    batch.events.map((e) =>
      statement.bind(
        ts,
        day,
        e.name,
        batch.sid,
        country,
        batch.lang,
        batch.device,
        e.level,
        e.task,
        e.lesson,
        e.kind,
        e.detail,
        e.n,
      ),
    ),
  )
  return batch.events.length
}

async function intake(request: Request, env: Env, origin: string | null): Promise<Response> {
  // Browsers always send Origin with a POST, so a missing or unknown one isn't the site.
  if (!origin) return new Response(null, { status: 403 })
  const batch = parseBatch(await request.text())
  if (!batch) return new Response(null, { status: 400, headers: corsHeaders(origin) })
  const cf = (request as Request & { cf?: { country?: unknown } }).cf
  await storeBatch(env.DB, batch, countryCode(cf?.country))
  return new Response(null, { status: 204, headers: corsHeaders(origin) })
}

async function summary(request: Request, env: Env, origin: string | null): Promise<Response> {
  const cors = corsHeaders(origin)
  // A browser on another site can't read the summary; a script without Origin can, with the key.
  if (request.headers.has('Origin') && !origin) return new Response(null, { status: 403 })
  if (!env.STATS_KEY) return json({ error: 'The dashboard key is not set yet.' }, 503, cors)
  const given = (request.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '')
  if (!given || !(await keyMatches(given, env.STATS_KEY))) {
    return json({ error: 'Wrong key.' }, 401, cors)
  }
  return json(await buildSummary(env.DB as unknown as SummaryDb), 200, cors)
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    const origin = allowedOrigin(request, env)

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: origin ? 204 : 403, headers: corsHeaders(origin) })
    }
    if (url.pathname === API_PATHS.intake && request.method === 'POST') {
      return intake(request, env, origin)
    }
    if (url.pathname === API_PATHS.summary && request.method === 'GET') {
      return summary(request, env, origin)
    }
    if (url.pathname === API_PATHS.health && request.method === 'GET') {
      await env.DB.prepare('SELECT 1').first()
      return json({ ok: true }, 200, { 'Access-Control-Allow-Origin': '*' })
    }
    return new Response('Not found', { status: 404 })
  },
} satisfies ExportedHandler<Env>
