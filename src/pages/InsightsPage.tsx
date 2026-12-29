import { useEffect, useRef } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router'
import ExperimentPicker from '../components/ExperimentPicker.tsx'
import InsightsSummaryCard from '../components/InsightsSummaryCard.tsx'
import NoResults from '../components/NoResults.tsx'
import PageTitle from '../components/PageTitle.tsx'
import PerformanceChart from '../components/PerformanceChart.tsx'
import SelectedExperimentCard from '../components/SelectedExperimentCard.tsx'
import StatCard from '../components/StatCard.tsx'
import VariationsTable from '../components/VariationsTable.tsx'
import { useInsightsSummary } from '../hooks/useInsightsSummary.ts'
import { formatCount, formatRate, getDemoResults, getTotals, VIEWS_PER_VARIANT } from '../lib/insights.ts'
import { buildInsightsRequest } from '../lib/insightsClient.ts'
import { filterExperiments } from '../lib/library.ts'
import { loadExperiments } from '../lib/storage.ts'
import type { Experiment } from '../types.ts'

export default function InsightsPage() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const experiments = filterExperiments(loadExperiments(), { search: '', status: 'all', sort: 'newest' })
  const experiment = experiments.find((e) => e.id === id)

  return (
    <>
      <PageTitle title="Experiment Insights" subtitle="Explore how your landing page variations perform." />
      {experiment ? (
        <Insights experiment={experiment} experiments={experiments} demo={params.get('demo') === '1'} />
      ) : (
        <>
          {id && (
            <p role="alert" className="mb-4 font-semibold">
              That experiment wasn't found.
            </p>
          )}
          <ExperimentPicker basePath="/insights" experiments={experiments} />
        </>
      )}
    </>
  )
}

interface InsightsProps {
  experiment: Experiment
  experiments: readonly Experiment[]
  demo: boolean
}

function Insights({ experiment, experiments, demo }: InsightsProps) {
  const navigate = useNavigate()
  const demoQuery = demo ? '?demo=1' : ''
  const noticeRef = useRef<HTMLParagraphElement>(null)
  const demoButtonRef = useRef<HTMLAnchorElement>(null)
  const wasDemo = useRef(demo)

  // Entering or leaving the demo removes the control that was used, so move focus to its replacement.
  useEffect(() => {
    if (wasDemo.current === demo) return
    wasDemo.current = demo
    if (demo) noticeRef.current?.focus()
    else demoButtonRef.current?.focus()
  }, [demo])

  const results = getDemoResults(experiment)
  const totals = getTotals(results)
  // Only the demo results ask the AI.
  const summary = useInsightsSummary(demo ? buildInsightsRequest(experiment, results) : undefined, results)

  return (
    <div className="space-y-6 sm:space-y-9">
      <SelectedExperimentCard
        experiment={experiment}
        experiments={experiments}
        onSelect={(nextId) => navigate(`/insights/${nextId}${demoQuery}`)}
      />

      {demo ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-x-4 px-4">
            <p ref={noticeRef} tabIndex={-1} className="text-small text-text-secondary">
              Simulated data for demonstration only
            </p>
            <Link to={`/insights/${experiment.id}`} className="inline-flex min-h-11 items-center text-xl font-semibold text-cobalt">
              Exit Demo
            </Link>
          </div>
          <dl className="grid gap-4 md:grid-cols-3 md:gap-7">
            <StatCard label="Total Views" value={formatCount(totals.views)} note={`${VIEWS_PER_VARIANT} per variation`} />
            <StatCard
              label="Total CTA Clicks"
              value={formatCount(totals.clicks)}
              note={results.length === 1 ? 'From 1 variation' : `Across all ${results.length} variations`}
            />
            <StatCard
              label="CTA Click Rate"
              value={formatRate(totals.rate, 1)}
              note={`${formatCount(totals.clicks)} clicks ÷ ${formatCount(totals.views)} views`}
            />
          </dl>
          <PerformanceChart results={results} />
          <InsightsSummaryCard result={summary} />
          <VariationsTable results={results} totals={totals} />
        </>
      ) : (
        <NoResults count={results.length} demoPath={`/insights/${experiment.id}?demo=1`} buttonRef={demoButtonRef} />
      )}
    </div>
  )
}
