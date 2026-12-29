// Shared by the browser and the API function (see the ".js" note in suggestions.ts).

export const INSIGHT_LIMITS = { name: 100, description: 500, option: 120, text: 320, variations: 64 }

export interface VariationStat {
  /** "V01" */
  variant: string
  headline: string
  cta: string
  color: string
  views: number
  clicks: number
  /** Percent, one decimal: 26 means 26% */
  clickRate: number
}

export interface InsightsRequest {
  name: string
  description: string
  variations: VariationStat[]
  totals: { views: number; clicks: number; clickRate: number }
}

export interface InsightTexts {
  topPerformer: string
  observation: string
  nextStep: string
}

function text(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function count(value: unknown): number | null {
  return typeof value === 'number' && value >= 0 && value <= 1_000_000 ? value : null
}

function stats(value: unknown): { views: number; clicks: number; clickRate: number } | null {
  const data = (value ?? {}) as Record<string, unknown>
  const views = count(data.views)
  const clicks = count(data.clicks)
  const clickRate = count(data.clickRate)
  return views === null || clicks === null || clickRate === null ? null : { views, clicks, clickRate }
}

/** Trims and checks what the browser sent. Returns null if it is not a usable request. */
export function parseInsightsRequest(body: unknown): InsightsRequest | null {
  const data = (body ?? {}) as Record<string, unknown>
  const list = data.variations
  if (!Array.isArray(list) || list.length === 0 || list.length > INSIGHT_LIMITS.variations) return null
  const variations: VariationStat[] = []
  for (const item of list) {
    const entry = (item ?? {}) as Record<string, unknown>
    const numbers = stats(entry)
    const variant = text(entry.variant, 3)
    if (!numbers || !/^V\d{2}$/.test(variant)) return null
    variations.push({
      variant,
      headline: text(entry.headline, INSIGHT_LIMITS.option),
      cta: text(entry.cta, INSIGHT_LIMITS.option),
      color: text(entry.color, 7),
      ...numbers,
    })
  }
  const totals = stats(data.totals)
  if (!totals) return null
  return {
    name: text(data.name, INSIGHT_LIMITS.name),
    description: text(data.description, INSIGHT_LIMITS.description),
    variations,
    totals,
  }
}

/** The variation with the most clicks per view, or all that tie for it. */
export function topVariations({ variations }: InsightsRequest): VariationStat[] {
  const best = Math.max(...variations.map((v) => v.clickRate))
  return variations.filter((v) => v.clickRate === best)
}

const LABEL = /\b(?:V|(?:variation|variant)s?\s+#?)(\d{1,2})\b/gi
const NUMBER = /(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?(\s*(?:%|percent\b))?/gi
// Amounts written as words cannot be checked, so they are refused. "One" is too common to refuse.
const NUMBER_WORDS =
  /\b(two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|half|twice|double|triple|dozen)\b/i

const labelOf = (digits: string) => `V${digits.padStart(2, '0')}`

interface Allowed {
  /** Numbers that may be written with % */
  rates: number[]
  /** Other numbers */
  counts: number[]
}

/** True if every number in `value` is one we sent. `quotes` are user texts that may contain digits. */
function numbersMatch(value: string, allowed: Allowed, quotes: string[], labels: string[]): boolean {
  let rest = value
  // Longest first, so a headline is removed before a shorter text inside it.
  for (const quote of [...quotes].sort((a, b) => b.length - a.length)) {
    if (quote) rest = rest.replace(new RegExp(quote.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), ' ')
  }
  if ([...rest.matchAll(LABEL)].some((match) => !labels.includes(labelOf(match[1])))) return false
  rest = rest.replace(LABEL, ' ')
  if (NUMBER_WORDS.test(rest)) return false
  return [...rest.matchAll(NUMBER)].every(([, whole, decimals = '', percent]) => {
    const written = Number(whole.replaceAll(',', '') + decimals)
    if (!percent) return allowed.counts.includes(written)
    // A rate may be rounded to the decimals written: 18.3 can be "18%".
    return allowed.rates.some((rate) => Number(rate.toFixed(Math.max(decimals.length - 1, 0))) === written)
  })
}

/**
 * The model's three texts, or null if anything in them cannot be trusted. This catches invented
 * numbers everywhere, and a wrong winner or wrong figures in the Top Performing Variation text.
 * Elsewhere a real number attached to the wrong variation is not caught.
 */
export function validateInsights(value: unknown, request: InsightsRequest): InsightTexts | null {
  if (typeof value !== 'object' || value === null) return null
  const data = value as Record<string, unknown>
  const clean = (item: unknown) => {
    const result = typeof item === 'string' ? item.trim() : ''
    return result && result.length <= INSIGHT_LIMITS.text && !/[\r\n<>]/.test(result) ? result : null
  }
  const topPerformer = clean(data.topPerformer)
  const observation = clean(data.observation)
  const nextStep = clean(data.nextStep)
  if (!topPerformer || !observation || !nextStep) return null

  const all = `${topPerformer} ${observation} ${nextStep}`
  if (!/simulated/i.test(all) || !/too small/i.test(all)) return null

  const { variations, totals, name } = request
  const quotes = [name, ...variations.flatMap((v) => [v.headline, v.cta, v.color])]
  const labels = variations.map((v) => v.variant)
  const everything: Allowed = {
    rates: [totals.clickRate, ...variations.map((v) => v.clickRate)],
    counts: [variations.length, totals.views, totals.clicks, ...variations.flatMap((v) => [v.views, v.clicks])],
  }
  if (![observation, nextStep].every((item) => numbersMatch(item, everything, quotes, labels))) return null

  // The winner: only actual top variations may be named, with only their own figures.
  const top = topVariations(request)
  const topLabels = top.map((v) => v.variant)
  if (![...topPerformer.matchAll(LABEL)].length) return null
  const own: Allowed = { rates: top.map((v) => v.clickRate), counts: top.map((v) => v.clicks) }
  // "all 12 variations" is the size of the test, not a rate or click figure.
  // The winner's views are accepted only where they are clearly views, never as a click number.
  const views = top.map((v) => v.views).join('|')
  const figures = topPerformer
    .replace(new RegExp(`\\b${variations.length}\\s+(variations|variants)\\b`, 'gi'), ' ')
    .replace(new RegExp(`\\b(${views})\\s+views\\b|\\bout of (${views})\\b(?!\\s+clicks)`, 'gi'), ' ')
  if (!numbersMatch(figures, own, quotes, topLabels)) return null

  return { topPerformer, observation, nextStep }
}
