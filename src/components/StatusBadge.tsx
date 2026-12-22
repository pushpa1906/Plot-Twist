import type { ExperimentStatus } from '../types.ts'
import { CheckCircleIcon, PauseCircleIcon, PencilIcon, PlayCircleIcon } from './icons.tsx'

const STATUSES = {
  draft: { label: 'Draft', Icon: PencilIcon, style: 'bg-draft text-draft-text' },
  running: { label: 'Running', Icon: PlayCircleIcon, style: 'bg-running text-running-text' },
  completed: { label: 'Completed', Icon: CheckCircleIcon, style: 'bg-completed text-completed-text' },
  paused: { label: 'Paused', Icon: PauseCircleIcon, style: 'bg-paused text-paused-text' },
}

export default function StatusBadge({ status }: { status: ExperimentStatus }) {
  const { label, Icon, style } = STATUSES[status]
  return (
    <span className={`inline-flex min-h-9 items-center gap-2 rounded-full px-4 font-semibold ${style}`}>
      <Icon />
      {label}
    </span>
  )
}
