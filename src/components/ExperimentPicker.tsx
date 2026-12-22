import { Link } from 'react-router'
import { useRovingFocus } from '../hooks/useRovingFocus.ts'
import type { Experiment } from '../types.ts'
import { buttonClasses } from './buttonClasses.ts'
import Card from './Card.tsx'
import { ArrowRightIcon } from './icons.tsx'
import LibraryCard from './LibraryCard.tsx'

const PAGES = {
  '/preview': { hint: 'Pick an experiment to preview its variations.', action: 'Preview', label: 'Preview' },
  '/insights': { hint: 'Pick an experiment to see its insights.', action: 'View Insights', label: 'View Insights for' },
}

interface ExperimentPickerProps {
  experiments: Experiment[]
  /** Picking one opens `${basePath}/:id` */
  basePath: keyof typeof PAGES
}

export default function ExperimentPicker({ experiments, basePath }: ExperimentPickerProps) {
  const { getItemProps } = useRovingFocus<HTMLAnchorElement>({
    count: experiments.length,
    orientation: 'both',
  })
  const { hint, action, label } = PAGES[basePath]

  if (experiments.length === 0) {
    return (
      <Card tone="paper" className="text-center">
        <p>There are no experiments yet.</p>
        <Link to="/create" className={`mt-4 ${buttonClasses()}`}>
          Create an Experiment
        </Link>
      </Card>
    )
  }

  return (
    <Card tone="paper" className="px-4! sm:px-6!">
      <h2 id="picker-heading" className="text-section font-semibold">
        Choose an experiment
      </h2>
      <p className="mt-1 text-text-secondary">{hint}</p>
      <ul aria-labelledby="picker-heading" className="mt-6 grid gap-6 md:grid-cols-2 lg:gap-x-9 lg:gap-y-10">
        {experiments.map((experiment, i) => (
          <li key={experiment.id}>
            <LibraryCard
              experiment={experiment}
              heading="h3"
              // The link is stretched over the card, so the card shows its hover and focus styles.
              className="relative transition-colors hover:border-cobalt hover:bg-cobalt-tint-2 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-cobalt"
              footer={(detailsId) => (
                <Link
                  to={`${basePath}/${experiment.id}`}
                  aria-label={`${label} ${experiment.name}`}
                  aria-describedby={detailsId}
                  {...getItemProps(i)}
                  className="mt-5 mr-4 inline-flex min-h-11 items-center gap-4 self-end px-2 font-semibold text-cobalt after:absolute after:inset-0 after:rounded-card focus-visible:outline-hidden"
                >
                  {action}
                  <ArrowRightIcon />
                </Link>
              )}
            />
          </li>
        ))}
      </ul>
    </Card>
  )
}
