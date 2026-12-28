// Shared by the browser and the API function. Relative imports in this graph use ".js"
// so that the compiled function also resolves them on Vercel.

export const TABS = ['headlines', 'ctas', 'colors'] as const
export type SuggestionTab = (typeof TABS)[number]

export const SUGGESTION_COUNT = 3
export const LIMITS = { name: 100, description: 500, option: 120, avoid: 12, round: 50 }
export const MAX_LENGTH: Record<SuggestionTab, number> = { headlines: 70, ctas: 25, colors: 7 }

export interface SuggestRequest {
  tab: SuggestionTab
  name: string
  description: string
  /** What is already in that list, to match the tone and skip repeats */
  existing: string[]
  /** Suggestions already shown, so Regenerate brings new ones */
  avoid: string[]
  /** 0 for the first request, then one more per Regenerate */
  round: number
}

export function sameText(a: string, b: string): boolean {
  return a.trim().toLowerCase() === b.trim().toLowerCase()
}

function text(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function list(value: unknown, max: number): string[] {
  if (!Array.isArray(value)) return []
  return value.map((item) => text(item, LIMITS.option)).filter(Boolean).slice(-max)
}

/** Trims and shortens everything the user sent. Returns null if it is not a request at all. */
export function parseSuggestRequest(body: unknown): SuggestRequest | null {
  if (typeof body !== 'object' || body === null) return null
  const data = body as Record<string, unknown>
  const tab = TABS.find((t) => t === data.tab)
  if (!tab) return null
  const round = Number.isInteger(data.round) ? (data.round as number) : 0
  return {
    tab,
    name: text(data.name, LIMITS.name),
    description: text(data.description, LIMITS.description),
    existing: list(data.existing, 4),
    avoid: list(data.avoid, LIMITS.avoid),
    round: Math.min(Math.max(round, 0), LIMITS.round),
  }
}

/** Exactly 3 usable, different suggestions, or null if any of them is not. */
export function validateSuggestions(tab: SuggestionTab, value: unknown, taken: readonly string[] = []): string[] | null {
  if (!Array.isArray(value) || value.length !== SUGGESTION_COUNT) return null
  const result: string[] = []
  for (const item of value) {
    if (typeof item !== 'string') return null
    let clean = item.trim()
    if (tab === 'colors') {
      if (!/^#[0-9a-f]{6}$/i.test(clean)) return null
      clean = clean.toUpperCase()
    }
    if (!clean || clean.length > MAX_LENGTH[tab] || /[\r\n<>]/.test(clean)) return null
    if ([...taken, ...result].some((other) => sameText(other, clean))) return null
    result.push(clean)
  }
  return result
}
