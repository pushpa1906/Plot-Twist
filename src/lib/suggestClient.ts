import { pickSamples } from './sampleSuggestions.js'
import { validateSuggestions, type SuggestRequest } from './suggestions.js'

export const COOLDOWN_MS = 4000

export const NOTES = {
  wait: 'Please wait a moment before asking again.',
  busy: 'The AI is busy right now, so here are sample ideas.',
  unavailable: 'The AI isn’t available right now, so here are sample ideas.',
}

export interface SuggestionResult {
  source: 'ai' | 'sample'
  items: string[]
  /** Why samples are shown */
  note?: string
}

/** Returns a check that is true at most once per `ms`. */
export function createCooldown(ms = COOLDOWN_MS, now: () => number = Date.now) {
  let readyAt = 0
  return function tryStart(): boolean {
    if (now() < readyAt) return false
    readyAt = now() + ms
    return true
  }
}

export function sampleResult(request: SuggestRequest, note: string): SuggestionResult {
  return { source: 'sample', items: pickSamples(request.tab, request.existing, request.round), note }
}

/** Asks our own API. Any problem gives sample suggestions instead, so this never throws. */
export async function fetchSuggestions(request: SuggestRequest, fetchFn: typeof fetch = fetch): Promise<SuggestionResult> {
  try {
    const response = await fetchFn('/api/suggest', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
      signal: AbortSignal.timeout(15_000),
    })
    if (response.status === 429) return sampleResult(request, NOTES.busy)
    if (!response.ok) return sampleResult(request, NOTES.unavailable)
    const body = (await response.json()) as { suggestions?: unknown }
    const items = validateSuggestions(request.tab, body.suggestions)
    return items ? { source: 'ai', items } : sampleResult(request, NOTES.unavailable)
  } catch {
    return sampleResult(request, NOTES.unavailable)
  }
}
