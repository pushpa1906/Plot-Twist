import { Link, useNavigate } from 'react-router'
import type { Experiment } from '../types.ts'
import CardMenu from './CardMenu.tsx'
import { ArrowRightIcon } from './icons.tsx'
import LibraryCard from './LibraryCard.tsx'

interface ExperimentCardProps {
  experiment: Experiment
  onDuplicate: () => void
  onDelete: () => void
}

export default function ExperimentCard({ experiment, onDuplicate, onDelete }: ExperimentCardProps) {
  const navigate = useNavigate()
  const { id, name } = experiment

  return (
    <LibraryCard
      experiment={experiment}
      menu={
        <CardMenu
          label={`More actions for ${name}`}
          actions={[
            { label: 'Preview', onSelect: () => navigate(`/preview/${id}`) },
            { label: 'Insights', onSelect: () => navigate(`/insights/${id}`) },
            { label: 'Duplicate', onSelect: onDuplicate },
            { label: 'Delete', onSelect: onDelete },
          ]}
        />
      }
      footer={() => (
        <Link
          to={`/preview/${id}`}
          aria-label={`View Variations of ${name}`}
          className="mt-5 mr-4 inline-flex min-h-11 items-center gap-4 self-end rounded-input px-2 font-semibold text-cobalt"
        >
          View Variations
          <ArrowRightIcon />
        </Link>
      )}
    />
  )
}
