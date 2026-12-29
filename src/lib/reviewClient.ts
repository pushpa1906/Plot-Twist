import { validateReview, type ReviewRequest, type ReviewTips } from './review.js'
import { fallbackTips } from './reviewTips.js'

export const REVIEW_NOTES = {
  wait: 'Please wait a moment before asking again.',
  busy: 'The AI is busy right now, so these tips come from simple rules.',
  unavailable: 'The AI isn’t available right now, so these tips come from simple rules.',
}

export interface ReviewResult {
  source: 'ai' | 'rules'
  tips: ReviewTips
  /** Why rule-based tips are shown */
  note?: string
}

export function ruleResult(request: ReviewRequest, note: string): ReviewResult {
  return { source: 'rules', tips: fallbackTips(request), note }
}

/** Asks our own API. Any problem gives rule-based tips instead, so this never throws. */
export async function fetchReview(request: ReviewRequest, fetchFn: typeof fetch = fetch): Promise<ReviewResult> {
  try {
    const response = await fetchFn('/api/review', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
      signal: AbortSignal.timeout(15_000),
    })
    if (response.status === 429) return ruleResult(request, REVIEW_NOTES.busy)
    if (!response.ok) return ruleResult(request, REVIEW_NOTES.unavailable)
    const tips = validateReview(await response.json())
    return tips ? { source: 'ai', tips } : ruleResult(request, REVIEW_NOTES.unavailable)
  } catch {
    return ruleResult(request, REVIEW_NOTES.unavailable)
  }
}
