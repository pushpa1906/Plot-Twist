import { useEffect, useState } from 'react'
import type { VariantResult } from '../lib/insights.ts'
import type { InsightsRequest } from '../lib/insightsAi.ts'
import { createInsightsCache, type InsightsResult } from '../lib/insightsClient.ts'

const load = createInsightsCache()

/** The summary for the demo results on screen. Pass no request to ask for nothing. */
export function useInsightsSummary(request: InsightsRequest | undefined, results: readonly VariantResult[]) {
  const key = request ? JSON.stringify(request) : ''
  const [answer, setAnswer] = useState<{ key: string; result: InsightsResult | null }>()

  useEffect(() => {
    if (!key) return
    let current = true
    void load(JSON.parse(key) as InsightsRequest, results).then((result) => {
      if (current) setAnswer({ key, result })
    })
    return () => {
      current = false
    }
    // `results` is rebuilt on every render; `key` holds everything that can change in it.
  }, [key]) // eslint-disable-line react-hooks/exhaustive-deps

  return answer?.key === key ? (answer.result ?? undefined) : undefined
}
