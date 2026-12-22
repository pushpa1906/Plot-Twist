import { Link } from 'react-router'
import { useRovingFocus } from '../hooks/useRovingFocus.ts'
import { countVariations } from '../lib/library.ts'
import type { Experiment } from '../types.ts'
import { buttonClasses } from './buttonClasses.ts'
import Card from './Card.tsx'
import StatusBadge from './StatusBadge.tsx'

interface ExperimentPickerProps {
  experiments: Experiment[]
  /** Picking one opens `${basePath}/:id` */
  basePath: '/preview' | '/insights'
}

export default function ExperimentPicker({ experiments, basePath }: ExperimentPickerProps) {
  const { getItemProps } = useRovingFocus<HTMLAnchorElement>({
    count: experiments.length,
    orientation: 'vertical',
  })

  if (experiments.length === 0) {
    return (
      <Card className="max-w-2xl text-center">
        <p>There are no experiments yet.</p>
        <Link to="/create" className={`mt-4 ${buttonClasses()}`}>
          Create an Experiment
        </Link>
      </Card>
    )
  }

  return (
    <Card className="max-w-2xl">
      <h2 id="picker-heading" className="text-section font-semibold">
        Choose an experiment
      </h2>
      <ul aria-labelledby="picker-heading" className="mt-4 space-y-3">
        {experiments.map((experiment, i) => (
          <li key={experiment.id}>
            <Link
              to={`${basePath}/${experiment.id}`}
              {...getItemProps(i)}
              className="flex min-h-11 flex-wrap items-center justify-between gap-3 rounded-input border border-border-soft px-4 py-3 hover:bg-cobalt-tint-2"
            >
              <span className="min-w-0">
                <span className="block font-semibold break-words">{experiment.name}</span>
                <span className="block text-small text-text-secondary">
                  {countVariations(experiment.options)} variations{experiment.isSample && ' · Sample'}
                </span>
              </span>
              <StatusBadge status={experiment.status} />
            </Link>
          </li>
        ))}
      </ul>
    </Card>
  )
}
