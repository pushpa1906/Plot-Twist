import { Link, useNavigate } from 'react-router'
import { countVariations } from '../lib/library.ts'
import type { Experiment } from '../types.ts'
import Card from './Card.tsx'
import CardMenu from './CardMenu.tsx'
import { ArrowRightIcon, BookIcon } from './icons.tsx'
import StatusBadge from './StatusBadge.tsx'

interface ExperimentCardProps {
  experiment: Experiment
  onDuplicate: () => void
  onDelete: () => void
}

export default function ExperimentCard({ experiment, onDuplicate, onDelete }: ExperimentCardProps) {
  const navigate = useNavigate()
  const { id, name, status, isSample, options } = experiment
  const total = countVariations(options)

  return (
    <Card className="flex h-full flex-col px-4! pt-3! pb-2! shadow-library-card!">
      <div className="flex items-start justify-between gap-2">
        <BookIcon width="36" height="36" strokeWidth="1.5" className="mt-5 ml-5 text-gold" />
        <div className="mt-1 flex items-center gap-2">
          <StatusBadge status={status} />
          <CardMenu
            label={`More actions for ${name}`}
            actions={[
              { label: 'Preview', onSelect: () => navigate(`/preview/${id}`) },
              { label: 'Insights', onSelect: () => navigate(`/insights/${id}`) },
              { label: 'Duplicate', onSelect: onDuplicate },
              { label: 'Delete', onSelect: onDelete },
            ]}
          />
        </div>
      </div>
      <h2 className="mt-10 px-5 text-[1.1875rem] font-semibold break-words">{name}</h2>
      <p className="mt-3 px-5 text-small text-text-secondary">
        {total} {total === 1 ? 'variation' : 'variations'}
        {isSample && ' · Sample'}
      </p>
      <div aria-hidden="true" className="mx-2 mt-auto translate-y-3 border-t border-gold" />
      <Link
        to={`/preview/${id}`}
        aria-label={`View Variations of ${name}`}
        className="mt-5 mr-4 inline-flex min-h-11 items-center gap-4 self-end rounded-input px-2 font-semibold text-cobalt"
      >
        View Variations
        <ArrowRightIcon />
      </Link>
    </Card>
  )
}
