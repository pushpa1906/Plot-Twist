import { useId, type ReactNode } from 'react'
import { countVariations } from '../lib/library.ts'
import type { Experiment } from '../types.ts'
import Card from './Card.tsx'
import { BookIcon } from './icons.tsx'
import StatusBadge from './StatusBadge.tsx'

interface LibraryCardProps {
  experiment: Experiment
  heading?: 'h2' | 'h3'
  /** Sits next to the status badge, e.g. the "⋯" menu */
  menu?: ReactNode
  /** The link at the bottom. It gets the id of the card's details, for aria-describedby. */
  footer: (detailsId: string) => ReactNode
  className?: string
}

/** The experiment card of the library: gold book, status, name, variation count and a link. */
export default function LibraryCard({ experiment, heading: Heading = 'h2', menu, footer, className = '' }: LibraryCardProps) {
  const { name, status, isSample, options } = experiment
  const total = countVariations(options)
  const id = useId()
  const metaId = `${id}-meta`
  const statusId = `${id}-status`

  return (
    <Card className={`flex h-full flex-col px-4! pt-3! pb-2! shadow-library-card! ${className}`}>
      <div className="flex items-start justify-between gap-2">
        <BookIcon width="36" height="36" strokeWidth="1.5" className="mt-5 ml-5 text-gold" />
        <div className="mt-1 flex items-center gap-2">
          <span id={statusId}>
            <StatusBadge status={status} />
          </span>
          {menu}
        </div>
      </div>
      <Heading className="mt-10 px-5 text-[1.1875rem] font-semibold break-words">{name}</Heading>
      <p id={metaId} className="mt-3 px-5 text-small text-text-secondary">
        {total} {total === 1 ? 'variation' : 'variations'}
        {isSample && ' · Sample'}
      </p>
      <div aria-hidden="true" className="mx-2 mt-auto translate-y-3 border-t border-gold" />
      {footer(`${metaId} ${statusId}`)}
    </Card>
  )
}
