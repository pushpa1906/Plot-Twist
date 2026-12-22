import { describe, expect, it } from 'vitest'
import { DEMO_EXPERIMENTS } from './demoExperiments.ts'
import {
  CHART_MAX_RATE,
  colorName,
  describeFootnote,
  formatRate,
  getDemoResults,
  getTotals,
  summarizeResults,
} from './insights.ts'

const [fall, holiday] = DEMO_EXPERIMENTS

describe('getDemoResults', () => {
  it('uses the clicks from the spec for the Fall Campaign', () => {
    const results = getDemoResults(fall)
    expect(results.map((r) => r.clicks)).toEqual([12, 25, 18, 17, 21, 16, 14, 19, 15, 20, 13, 26])
    expect(getTotals(results)).toEqual({ views: 1200, clicks: 216, rate: 0.18 })
    expect(results.filter((r) => r.isTop).map((r) => r.variant.number)).toEqual([12])
  })

  it('gives other experiments the same numbers every time', () => {
    expect(getDemoResults(holiday)).toEqual(getDemoResults(holiday))
    const other = getDemoResults({ ...holiday, id: 'another-id' })
    expect(other.map((r) => r.clicks)).not.toEqual(getDemoResults(holiday).map((r) => r.clicks))
  })

  it('keeps simulated rates inside the chart', () => {
    for (let i = 0; i < 50; i++) {
      for (const r of getDemoResults({ ...holiday, id: `id-${i}` })) {
        expect(r.rate).toBeGreaterThan(0)
        expect(r.rate).toBeLessThanOrEqual(CHART_MAX_RATE)
      }
    }
  })
})

describe('summary text', () => {
  it('describes the top Fall variation', () => {
    const summary = summarizeResults(getDemoResults(fall))
    expect(summary?.topPerformer).toBe(
      'Variation 12 recorded the highest click-through rate at 26%, with 26 clicks from 100 views.',
    )
    expect(summary?.observation).toBe(
      'Variation 12 combines the headline “Your next great story starts here” with the CTA “Find My Next Read” and a sage accent.',
    )
    expect(describeFootnote(getDemoResults(fall))).toContain('V12 has the highest simulated click rate')
  })

  it('handles a tie', () => {
    const results = getDemoResults(fall).map((r) => ({ ...r, isTop: r.variant.number <= 2 }))
    expect(summarizeResults(results)?.topPerformer).toMatch(/^Variations 01 and 02 tied/)
    expect(describeFootnote(results)).toContain('V01 and V02 have')
  })

  it('returns nothing without results', () => {
    expect(summarizeResults([])).toBeNull()
  })
})

describe('formatting', () => {
  it('formats rates and color names', () => {
    expect(formatRate(0.12)).toBe('12%')
    expect(formatRate(0.18, 1)).toBe('18.0%')
    expect(colorName('#849C82')).toBe('Sage')
    expect(colorName('#123456')).toBe('#123456')
  })
})
