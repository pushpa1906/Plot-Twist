import { countVariations } from '../lib/library.ts'
import type { Experiment } from '../types.ts'
import Card from './Card.tsx'
import Dropdown from './Dropdown.tsx'
import StatusBadge from './StatusBadge.tsx'

interface SelectedExperimentCardProps {
  experiment: Experiment
  experiments: readonly Experiment[]
  onSelect: (id: string) => void
}

export default function SelectedExperimentCard({ experiment, experiments, onSelect }: SelectedExperimentCardProps) {
  const count = countVariations(experiment.options)
  return (
    <Card className="sm:px-12 sm:py-9">
      <p className="text-text-secondary uppercase">Selected experiment</p>
      <Dropdown
        variant="heading"
        className="mt-3"
        label="Selected experiment"
        value={experiment.id}
        options={experiments.map((e) => ({ value: e.id, label: e.name }))}
        onChange={onSelect}
      />
      <div className="mt-3 flex flex-wrap items-center gap-x-8 gap-y-3">
        <StatusBadge status={experiment.status} />
        <p>
          {count} {count === 1 ? 'variation' : 'variations'} generated
        </p>
      </div>
    </Card>
  )
}
