import { describe, expect, it } from 'vitest'
import { createGeminiHandler, originRules } from './geminiHandler.ts'

/** 403 means the origin was refused; 503 means it got through to the missing key. */
async function status(origin: string, env: Record<string, string>, host = 'plot.vercel.app') {
  const handle = createGeminiHandler(
    { parse: () => ({}), prompt: () => ({ system: '', input: '' }), schema: {}, validate: () => null },
    { getApiKey: () => undefined, ...originRules(env) },
  )
  const request = new Request(`https://${host}/api/x`, { method: 'POST', headers: { origin, host }, body: '{}' })
  return (await handle(request)).status
}

const LIVE = { VERCEL: '1', VERCEL_ENV: 'production', ALLOWED_ORIGINS: 'https://plot.vercel.app/' }

describe('origin check', () => {
  it('allows only the listed site when a list is set', async () => {
    expect(await status('https://plot.vercel.app', LIVE)).toBe(503)
    expect(await status('https://other.vercel.app', LIVE)).toBe(403)
    expect(await status('https://other.vercel.app', LIVE, 'other.vercel.app')).toBe(403)
    expect(await status('http://plot.vercel.app', LIVE)).toBe(403)
    expect(await status('https://b.test', { ...LIVE, ALLOWED_ORIGINS: 'a.test, b.test' })).toBe(503)
  })

  it('allows localhost in development but not on the live site', async () => {
    expect(await status('http://localhost:5173', { ALLOWED_ORIGINS: 'plot.vercel.app' })).toBe(503)
    expect(await status('http://localhost:5173', LIVE)).toBe(403)
  })

  it('falls back to the same host without a list', async () => {
    const preview = { VERCEL: '1', VERCEL_ENV: 'preview' }
    expect(await status('https://plot.vercel.app', preview)).toBe(503)
    expect(await status('https://evil.test', preview)).toBe(403)
  })
})
