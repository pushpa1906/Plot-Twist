import type { InsightsResult } from '../lib/insightsClient.ts'
import Card from './Card.tsx'
import { BulbIcon, SparkleIcon, TargetIcon, TrendingUpIcon } from './icons.tsx'

const SECTIONS = [
  { key: 'topPerformer', title: 'Top Performing Variation', Icon: TrendingUpIcon },
  { key: 'observation', title: 'Key Observation', Icon: BulbIcon },
  { key: 'nextStep', title: 'Recommended Next Step', Icon: TargetIcon },
] as const

/** No result means it is still loading. */
export default function InsightsSummaryCard({ result }: { result?: InsightsResult }) {
  const label = result?.source === 'ai' ? 'AI analysis (Gemini) · simulated data' : 'Demo Analysis'

  return (
    <Card tone="paper" className="sm:px-18 sm:pt-5 sm:pb-14">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-3 font-serif text-section font-bold">
          <SparkleIcon width="28" height="28" />
          AI Insights Summary
        </h2>
        {result && <span className="rounded-input bg-cobalt-tint px-3 py-1 font-medium text-cobalt">{label}</span>}
      </div>
      <p className="mt-2 text-small text-text-secondary">
        Understand your experiment results and explore opportunities to improve performance.
      </p>
      <p role="status" className={result ? 'sr-only' : 'mt-3 text-small text-text-secondary'}>
        {result ? 'Summary ready.' : 'Analyzing the results…'}
      </p>
      <div aria-busy={!result} className="mt-8 space-y-5 border-t border-text-secondary pt-6">
        {SECTIONS.map(({ key, title, Icon }) => (
          <section key={key}>
            <h3 className="flex items-center gap-6 text-xl font-semibold">
              <Icon width="36" height="36" className="shrink-0 text-cobalt" />
              {title}
            </h3>
            <p className="mt-2 text-text-secondary break-words">{result ? result.summary[key] : 'Analyzing…'}</p>
          </section>
        ))}
      </div>
      <p className="mt-6 text-small text-text-secondary">For exact numbers, rely on the All Variations table.</p>
    </Card>
  )
}
