import { useRef, useState } from 'react'
import type { ReviewRequest } from '../lib/review.ts'
import { fetchReview, REVIEW_NOTES, ruleResult, type ReviewResult } from '../lib/reviewClient.ts'
import { createCooldown } from '../lib/suggestClient.ts'

type Subject = Omit<ReviewRequest, 'avoid' | 'round'>

// Outside the hook, so closing the modal or leaving the page does not reset it.
const tryStart = createCooldown()

/**
 * State of the AI Design Review modal. Requests happen only in these functions, which are
 * called from clicks: never from an effect.
 */
export function useReview() {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<ReviewResult>()
  const [waitNote, setWaitNote] = useState('')
  const past = useRef({ round: 0, seen: [] as string[] })
  // Answers that arrive after the modal was closed are dropped.
  const session = useRef(0)

  async function load(request: ReviewRequest) {
    const current = session.current
    setLoading(true)
    const next = await fetchReview(request)
    if (current !== session.current) return
    const tips = next.source === 'ai' ? Object.values(next.tips) : []
    past.current = { round: request.round, seen: [...past.current.seen, ...tips] }
    setResult(next)
    setLoading(false)
  }

  return {
    open,
    loading,
    result,
    waitNote,
    start(subject: Subject) {
      session.current++
      past.current = { round: 0, seen: [] }
      const request = { ...subject, avoid: [], round: 0 }
      setOpen(true)
      setWaitNote('')
      setResult(undefined)
      setLoading(false)
      if (!tryStart()) return setResult(ruleResult(request, REVIEW_NOTES.wait))
      void load(request)
    },
    again(subject: Subject) {
      if (loading) return
      // Too soon: keep what is on screen.
      if (!tryStart()) return setWaitNote(REVIEW_NOTES.wait)
      setWaitNote('')
      void load({ ...subject, avoid: past.current.seen.slice(-6), round: past.current.round + 1 })
    },
    close() {
      session.current++
      setOpen(false)
    },
  }
}
