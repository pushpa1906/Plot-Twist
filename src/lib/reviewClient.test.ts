import { describe, expect, it, vi } from 'vitest'
import type { ReviewRequest } from './review.ts'
import { fetchReview, REVIEW_NOTES } from './reviewClient.ts'
import { fallbackTips } from './reviewTips.ts'

const REQUEST: ReviewRequest = {
  headline: 'Your next great story starts here',
  cta: 'Click here',
  color: '#3155A4',
  device: 'desktop',
  name: 'Summer',
  description: '',
  avoid: [],
  round: 0,
}

const answer = (response: Response) => vi.fn<typeof fetch>(async () => response)

describe('fallback tips', () => {
  it('calls out vague and one-word buttons', () => {
    for (const cta of ['Click here', 'SUBMIT!', 'Learn more']) {
      expect(fallbackTips({ ...REQUEST, cta }).ctaClarity).toContain('is vague')
    }
    expect(fallbackTips({ ...REQUEST, cta: 'Subscribe' }).ctaClarity).toContain('single word')
    expect(fallbackTips({ ...REQUEST, cta: 'Find My Next Read' }).ctaClarity).toContain('what happens')
  })

  it('judges headline length, stricter on mobile', () => {
    const headline = 'x'.repeat(50)
    expect(fallbackTips({ ...REQUEST, headline }).visualHierarchy).toContain('comfortable')
    expect(fallbackTips({ ...REQUEST, headline, device: 'mobile' }).visualHierarchy).toContain('under 40')
    expect(fallbackTips({ ...REQUEST, headline: 'Read' }).visualHierarchy).toContain('only 4')
  })
})

describe('fetchReview', () => {
  it('labels a good answer as AI', async () => {
    const tips = { visualHierarchy: 'A', ctaClarity: 'B' }
    expect(await fetchReview(REQUEST, answer(Response.json(tips)))).toEqual({ source: 'ai', tips })
  })

  it('uses the rules when rate-limited, failing or unreadable', async () => {
    const busy = await fetchReview(REQUEST, answer(new Response('', { status: 429 })))
    expect(busy).toEqual({ source: 'rules', tips: fallbackTips(REQUEST), note: REVIEW_NOTES.busy })
    expect((await fetchReview(REQUEST, answer(new Response('', { status: 502 })))).source).toBe('rules')
    expect((await fetchReview(REQUEST, answer(Response.json({})))).source).toBe('rules')
    const offline = vi.fn<typeof fetch>(async () => Promise.reject(new Error('offline')))
    expect((await fetchReview(REQUEST, offline)).note).toBe(REVIEW_NOTES.unavailable)
  })
})
