// The setup shared by our API functions: origin check, visitor limit, cache and the Gemini call.

/** A free-tier Flash model. Change it here only. */
export const GEMINI_MODEL = 'gemini-3.5-flash-lite'
const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/interactions'

export const RATE_LIMIT = { requests: 10, windowMs: 10 * 60 * 1000 }
const CACHE_SIZE = 200
const MAX_BODY = 6000

export interface HandlerOptions {
  getApiKey: () => string | undefined
  fetchFn?: typeof fetch
  now?: () => number
  /** Comma-separated site addresses. When set, only these (and localhost, if allowed) may call. */
  allowedOrigins?: string
  allowLocalhost?: boolean
}

type OriginRules = Pick<HandlerOptions, 'allowedOrigins' | 'allowLocalhost'>

/** The origin settings from the server's environment. Localhost is for development only. */
export function originRules(env: Record<string, string | undefined>): OriginRules {
  return {
    allowedOrigins: env.ALLOWED_ORIGINS,
    allowLocalhost: !env.VERCEL || env.VERCEL_ENV === 'development',
  }
}

/** "my-app.vercel.app" or a full URL, as an origin. */
function toOrigin(value: string): string | null {
  try {
    return new URL(value.includes('://') ? value : `https://${value}`).origin
  } catch {
    return null
  }
}

interface Task<Req, Res> {
  /** Cleans what the browser sent, or returns null */
  parse: (body: unknown) => Req | null
  prompt: (request: Req) => { system: string; input: string }
  /** JSON schema of the model's answer */
  schema: object
  /** Checks the model's answer, or returns null */
  validate: (answer: unknown, request: Req) => Res | null
  /** Largest request accepted, in characters */
  maxBody?: number
}

/** Finds the model's JSON answer in an Interactions API response. */
function readAnswer(body: unknown): unknown {
  const { steps } = body as { steps?: { type?: string; content?: { type?: string; text?: string }[] }[] }
  const answer = steps
    ?.filter((step) => step.type === 'model_output')
    .flatMap((step) => step.content ?? [])
    .map((part) => (part.type === 'text' ? (part.text ?? '') : ''))
    .join('')
  return JSON.parse(answer ?? '')
}

/**
 * Browsers send Origin on every POST. Other sites' pages cannot fake it. With no allowed list, the
 * origin must be the host that was asked, which covers Vercel preview addresses.
 */
function isOwnSite(request: Request, { allowedOrigins, allowLocalhost }: OriginRules): boolean {
  const origin = request.headers.get('origin')
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? new URL(request.url).host
  const fetchSite = request.headers.get('sec-fetch-site')
  if (!origin || (fetchSite && fetchSite !== 'same-origin')) return false
  try {
    const url = new URL(origin)
    if (allowLocalhost && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) return true
    const list = allowedOrigins?.split(',').map((item) => item.trim()).filter(Boolean) ?? []
    if (list.length > 0) return list.some((item) => toOrigin(item) === url.origin)
    return url.host === host
  } catch {
    return false
  }
}

function visitorOf(request: Request): string {
  return (
    request.headers.get('x-real-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  )
}

function reply(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  })
}

/**
 * Builds an API handler. The cache and visitor counts live in memory, so they are per server
 * instance and reset when it restarts: a light guard, not a hard limit.
 */
export function createGeminiHandler<Req, Res>(
  task: Task<Req, Res>,
  { getApiKey, fetchFn = fetch, now = Date.now, ...rules }: HandlerOptions,
) {
  const cache = new Map<string, Res>()
  const visits = new Map<string, number[]>()

  function isLimited(visitor: string): boolean {
    const since = now() - RATE_LIMIT.windowMs
    if (visits.size > 1000) visits.clear()
    const recent = (visits.get(visitor) ?? []).filter((time) => time > since)
    const limited = recent.length >= RATE_LIMIT.requests
    visits.set(visitor, limited ? recent : [...recent, now()])
    return limited
  }

  function askGemini(request: Req, apiKey: string) {
    const { system, input } = task.prompt(request)
    return fetchFn(GEMINI_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey, 'Api-Revision': '2026-05-20' },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        model: GEMINI_MODEL,
        system_instruction: system,
        input,
        // Do not keep the conversation on Google's side.
        store: false,
        generation_config: { thinking_level: 'minimal' },
        response_format: { type: 'text', mime_type: 'application/json', schema: task.schema },
      }),
    })
  }

  return async function handle(request: Request): Promise<Response> {
    if (request.method !== 'POST') return reply(405, { error: 'method' })
    if (!isOwnSite(request, rules)) return reply(403, { error: 'origin' })

    let parsed: Req | null = null
    try {
      const raw = await request.text()
      if (raw.length <= (task.maxBody ?? MAX_BODY)) parsed = task.parse(JSON.parse(raw))
    } catch {
      // Not JSON: handled below.
    }
    if (!parsed) return reply(400, { error: 'request' })

    const key = JSON.stringify(parsed)
    const cached = cache.get(key)
    if (cached) return reply(200, cached)

    const apiKey = getApiKey()
    if (!apiKey) return reply(503, { error: 'unavailable' })
    if (isLimited(visitorOf(request))) return reply(429, { error: 'busy' })

    try {
      const response = await askGemini(parsed, apiKey)
      if (!response.ok) {
        // Only the status is logged: never the key or the response body.
        console.warn(`Gemini request failed with status ${response.status}`)
        return response.status === 429 ? reply(429, { error: 'busy' }) : reply(502, { error: 'upstream' })
      }
      const result = task.validate(readAnswer(await response.json()), parsed)
      if (!result) return reply(502, { error: 'invalid' })

      if (cache.size >= CACHE_SIZE) cache.delete(cache.keys().next().value ?? '')
      cache.set(key, result)
      return reply(200, result)
    } catch {
      return reply(502, { error: 'upstream' })
    }
  }
}
