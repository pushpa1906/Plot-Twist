import type { Experiment } from '../types.ts'
import { formatVariantNumber } from './combinations.ts'
import { getTotals, summarizeResults, type VariantResult } from './insights.ts'
import { INSIGHT_LIMITS, validateInsights, type InsightsRequest, type InsightTexts } from './insightsAi.ts'

export interface InsightsResult {
  source: 'ai' | 'rules'
  summary: InsightTexts
}

const percent = (rate: number) => Math.round(rate * 1000) / 10

/** The computed numbers, in the form we send. Cut the same way the server cuts, so checks agree. */
export function buildInsightsRequest(experiment: Experiment, results: readonly VariantResult[]): InsightsRequest {
  const totals = getTotals(results)
  const cut = (value: string, max: number) => value.trim().slice(0, max)
  return {
    name: cut(experiment.name, INSIGHT_LIMITS.name),
    description: cut(experiment.description ?? '', INSIGHT_LIMITS.description),
    variations: results.map(({ variant, views, clicks, rate }) => ({
      variant: `V${formatVariantNumber(variant.number)}`,
      headline: cut(variant.headline, INSIGHT_LIMITS.option),
      cta: cut(variant.cta, INSIGHT_LIMITS.option),
      color: variant.color,
      views,
      clicks,
      clickRate: percent(rate),
    })),
    totals: { views: totals.views, clicks: totals.clicks, clickRate: percent(totals.rate) },
  }
}

/** Asks our own API. Any problem gives the rule-based text, so this never throws. */
export async function fetchInsights(
  request: InsightsRequest,
  results: readonly VariantResult[],
  fetchFn: typeof fetch = fetch,
): Promise<InsightsResult | null> {
  const rules = summarizeResults(results)
  if (!rules) return null
  const fallback: InsightsResult = { source: 'rules', summary: rules }
  try {
    const response = await fetchFn('/api/insights', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
      signal: AbortSignal.timeout(15_000),
    })
    if (!response.ok) return fallback
    const summary = validateInsights(await response.json(), request)
    return summary ? { source: 'ai', summary } : fallback
  } catch {
    return fallback
  }
}

/**
 * Remembers each experiment's AI answer until the page is reloaded, and shares a request that is
 * still running. Fallbacks are not kept, so the next visit tries again.
 */
export function createInsightsCache(fetchFn?: typeof fetch) {
  const cache = new Map<string, Promise<InsightsResult | null>>()
  return function load(request: InsightsRequest, results: readonly VariantResult[]) {
    const key = JSON.stringify(request)
    let answer = cache.get(key)
    if (!answer) {
      answer = fetchInsights(request, results, fetchFn)
      cache.set(key, answer)
      void answer.then((result) => {
        if (result?.source !== 'ai') cache.delete(key)
      })
    }
    return answer
  }
}
