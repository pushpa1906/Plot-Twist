import type { ReviewResult } from '../lib/reviewClient.ts'
import { BUTTON_MINIMUM, checkAccessibility, TEXT_MINIMUM } from '../lib/accessibilityCheck.ts'
import { PAGE_COLORS } from '../lib/review.ts'
import Button from './Button.tsx'
import { AccessibilityIcon, CursorIcon, LayoutIcon } from './icons.tsx'
import type { Device } from './LandingPreview.tsx'
import ReviewCard from './ReviewCard.tsx'

interface ReviewPanelProps {
  number: string
  device: Device
  color: string
  loading: boolean
  result?: ReviewResult
  waitNote: string
  onAgain: () => void
  onDone: () => void
}

export default function ReviewPanel({ number, device, color, loading, result, waitNote, onAgain, onDone }: ReviewPanelProps) {
  const check = checkAccessibility(color, PAGE_COLORS[device])
  const source = loading || !result ? undefined : result.source === 'ai' ? 'AI review (Gemini)' : 'Automated tips'
  const note = waitNote || (loading ? '' : (result?.note ?? ''))
  const tip = (key: 'visualHierarchy' | 'ctaClarity') => <p>{loading || !result ? 'Reviewing…' : result.tips[key]}</p>

  return (
    <>
      <ul aria-label="What is reviewed" className="flex flex-wrap gap-5">
        <li className="rounded-input bg-cobalt-tint px-6 py-2 text-cobalt">Variation {number}</li>
        <li className="rounded-input border border-border-soft px-6 py-2">{device === 'desktop' ? 'Desktop' : 'Mobile'}</li>
      </ul>

      {/* Notes are shown; "Review ready." is only for screen readers. */}
      <p role="status" aria-live="polite" className={loading || note ? 'mt-3 text-small text-text-secondary' : 'sr-only'}>
        {loading ? 'Reviewing…' : note || (result ? 'Review ready.' : '')}
      </p>

      <ul className="mt-6 space-y-5">
        <ReviewCard icon={<LayoutIcon width="28" height="28" />} title="Visual Hierarchy" source={source}>
          {tip('visualHierarchy')}
        </ReviewCard>
        <ReviewCard icon={<CursorIcon width="28" height="28" />} title="CTA Clarity" source={source}>
          {tip('ctaClarity')}
        </ReviewCard>
        <ReviewCard icon={<AccessibilityIcon width="28" height="28" />} title="Accessibility" source="Automated check">
          <p>
            {check.textColorName} text chosen automatically for best contrast ({check.textRatio}).
          </p>
          <p>
            <span className="font-semibold text-charcoal">{check.textPasses ? 'Passes' : 'Fails'} WCAG AA</span> for button
            text (needs {TEXT_MINIMUM}:1).{!check.textPasses && ' Try a darker or lighter accent color.'}
          </p>
          <p>
            <span className="font-semibold text-charcoal">Advice:</span> the button against the page is {check.buttonRatio}.{' '}
            {check.buttonStandsOut
              ? 'It stands out well.'
              : `It may be hard to spot. Aim for ${BUTTON_MINIMUM}:1 with a stronger color or a border.`}
          </p>
          <p>
            Keyboard focus is visible on Plot Twist’s controls. The preview button is only a picture, so test focus on the
            published page.
          </p>
        </ReviewCard>
      </ul>

      <div className="mt-8 flex flex-wrap gap-5">
        <Button
          variant="outline-neutral"
          className="min-h-14 px-12! text-cobalt! aria-disabled:opacity-50"
          // aria-disabled keeps focus on the button while the next review loads.
          aria-disabled={loading}
          onClick={onAgain}
        >
          Review Again
        </Button>
        <Button className="min-h-14 px-9!" onClick={onDone}>
          Done
        </Button>
      </div>
    </>
  )
}
