import { formatVariantNumber } from '../lib/combinations.ts'
import { CHART_MAX_RATE, describeChart, VIEWS_PER_VARIANT, type VariantResult } from '../lib/insights.ts'
import Card from './Card.tsx'

// Gridlines from the top of the chart down
const TICKS = [1, 0.75, 0.5, 0.25, 0].map((part) => part * CHART_MAX_RATE)

export default function PerformanceChart({ results }: { results: readonly VariantResult[] }) {
  return (
    <figure>
      <Card className="px-3 sm:p-10">
        <h2 className="text-section font-semibold">Variation Performance</h2>
        <p className="mt-1 text-lg text-text-secondary">CTA click rate by variation</p>

        <div className="mt-8 flex gap-1 sm:mt-14 sm:gap-3">
          <div aria-hidden="true" className="relative h-64 w-10 shrink-0 text-right text-small font-medium sm:h-105 sm:w-14 sm:text-body">
            {TICKS.map((tick) => (
              <span key={tick} className="absolute right-0 translate-y-1/2" style={{ bottom: `${(tick / CHART_MAX_RATE) * 100}%` }}>
                {Number((tick * 100).toFixed(1))}%
              </span>
            ))}
          </div>

          {/* Many variations scroll inside this box, never the whole page. */}
          <div role="group" aria-label="Chart area" tabIndex={0} className="-mt-3 min-w-0 flex-1 overflow-x-auto pt-3">
            <div role="img" aria-label={describeChart(results)} className="min-w-fit">
              <div className="relative h-64 sm:h-105">
                {TICKS.map((tick) => (
                  <div key={tick} className="absolute inset-x-0 border-t border-border-soft" style={{ bottom: `${(tick / CHART_MAX_RATE) * 100}%` }} />
                ))}
                <div className="relative flex h-full sm:px-8">
                  {results.map(({ variant, rate, isTop }) => (
                    <div key={variant.id} className="flex h-full min-w-5 flex-1 items-end justify-center">
                      <div
                        className={`w-3/4 max-w-15 rounded-t-lg sm:w-2/3 sm:rounded-xl ${isTop ? 'bg-sage' : 'bg-cobalt'}`}
                        style={{ height: `${(rate / CHART_MAX_RATE) * 100}%` }}
                      />
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex text-xs font-medium sm:px-8 sm:text-body">
                {results.map(({ variant }) => (
                  <span key={variant.id} className="flex min-w-5 flex-1 justify-center">
                    <span className="rotate-180 [writing-mode:vertical-rl] sm:rotate-0 sm:[writing-mode:horizontal-tb]">
                      V{formatVariantNumber(variant.number)}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Card>
      <figcaption className="mt-5 px-4 text-small text-text-secondary">
        Simulated demo data · {VIEWS_PER_VARIANT} views per variation
      </figcaption>
    </figure>
  )
}
