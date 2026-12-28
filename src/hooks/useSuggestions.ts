import { useRef, useState } from 'react'
import { createCooldown, fetchSuggestions, NOTES, sampleResult, type SuggestionResult } from '../lib/suggestClient.ts'
import type { SuggestionTab, SuggestRequest } from '../lib/suggestions.ts'

export interface TabState {
  loading: boolean
  result?: SuggestionResult
}

type Context = Pick<SuggestRequest, 'name' | 'description' | 'existing'>

// Outside the hook, so closing the modal or leaving the page does not reset it.
const tryStart = createCooldown()

/**
 * State of the AI Suggestions modal. Requests happen only in these functions, which are
 * called from clicks: never from an effect.
 */
export function useSuggestions(contextFor: (tab: SuggestionTab) => Context) {
  const [tab, setTab] = useState<SuggestionTab | null>(null)
  const [tabs, setTabs] = useState<Partial<Record<SuggestionTab, TabState>>>({})
  const rounds = useRef<Partial<Record<SuggestionTab, { round: number; seen: string[] }>>>({})
  // Answers that arrive after the modal was closed and reopened are dropped.
  const session = useRef(0)

  async function load(target: SuggestionTab, again: boolean) {
    const past = rounds.current[target] ?? { round: 0, seen: [] }
    const request: SuggestRequest = {
      tab: target,
      ...contextFor(target),
      round: again ? past.round + 1 : 0,
      avoid: again ? past.seen.slice(-12) : [],
    }
    const show = (state: TabState) => setTabs((all) => ({ ...all, [target]: state }))

    if (!tryStart()) return show({ loading: false, result: sampleResult(request, NOTES.wait) })

    const current = session.current
    show({ loading: true })
    const result = await fetchSuggestions(request)
    if (current !== session.current) return
    rounds.current[target] = { round: request.round, seen: [...(again ? past.seen : []), ...result.items] }
    show({ loading: false, result })
  }

  return {
    tab,
    tabs,
    setTab,
    open(target: SuggestionTab) {
      session.current++
      setTabs({})
      setTab(target)
      void load(target, false)
    },
    close() {
      session.current++
      setTab(null)
    },
    /** First load of a tab that has nothing yet */
    fetch: (target: SuggestionTab) => void load(target, false),
    regenerate: (target: SuggestionTab) => void load(target, true),
  }
}
