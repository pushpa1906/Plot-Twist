import { describe, expect, it } from 'vitest'
import { addToList, freeSlots } from './addSuggestions.ts'
import { pickSamples, SAMPLE_SUGGESTIONS } from './sampleSuggestions.ts'
import { createCooldown, fetchSuggestions, NOTES } from './suggestClient.ts'
import { TABS, validateSuggestions, type SuggestRequest } from './suggestions.ts'

const REQUEST: SuggestRequest = { tab: 'ctas', name: '', description: '', existing: [], avoid: [], round: 0 }
const answer = (response: Response) => async () => response

describe('fallback', () => {
  it('uses the AI answer when it is valid', async () => {
    const result = await fetchSuggestions(REQUEST, answer(Response.json({ suggestions: ['A', 'B', 'C'] })))
    expect(result).toEqual({ source: 'ai', items: ['A', 'B', 'C'] })
  })

  it('falls back to samples on limits, errors and bad answers', async () => {
    const busy = await fetchSuggestions(REQUEST, answer(new Response('', { status: 429 })))
    expect(busy).toMatchObject({ source: 'sample', note: NOTES.busy })
    for (const fetchFn of [
      answer(new Response('', { status: 403 })),
      answer(new Response('<html>')),
      async () => {
        throw new Error('offline')
      },
    ]) {
      const result = await fetchSuggestions(REQUEST, fetchFn)
      expect(result).toMatchObject({ source: 'sample', note: NOTES.unavailable })
      expect(result.items).toHaveLength(3)
    }
  })

  it('has at least 9 valid samples per tab, and new ones each round', () => {
    for (const tab of TABS) {
      const all = SAMPLE_SUGGESTIONS[tab]
      expect(all.length).toBeGreaterThanOrEqual(9)
      for (let i = 0; i < 9; i += 3) expect(validateSuggestions(tab, all.slice(i, i + 3))).not.toBeNull()
      expect(pickSamples(tab, [], 0)).not.toEqual(pickSamples(tab, [], 1))
      expect(pickSamples(tab, [all[0]], 0)).not.toContain(all[0])
    }
  })
})

describe('cooldown', () => {
  it('blocks quick repeat clicks', () => {
    let time = 0
    const tryStart = createCooldown(1000, () => time)
    expect(tryStart()).toBe(true)
    time = 999
    expect(tryStart()).toBe(false)
    time = 1000
    expect(tryStart()).toBe(true)
  })
})

describe('adding to a list', () => {
  it('fills empty rows, skips repeats and stops at 4', () => {
    expect(addToList([''], ['A', 'B'])).toEqual(['A', 'B'])
    expect(addToList(['A'], ['a', 'B'])).toEqual(['A', 'B'])
    expect(addToList(['A', 'B', 'C'], ['D', 'E'])).toEqual(['A', 'B', 'C', 'D'])
    expect(freeSlots(['A', '', 'B'])).toBe(2)
  })
})
