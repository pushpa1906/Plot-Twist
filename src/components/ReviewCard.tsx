import type { ReactNode } from 'react'

interface ReviewCardProps {
  icon: ReactNode
  title: string
  /** Says where the content comes from */
  source?: string
  children: ReactNode
}

export default function ReviewCard({ icon, title, source, children }: ReviewCardProps) {
  return (
    <li className="rounded-card border border-border bg-white p-5 sm:px-7 sm:py-6">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <span className="text-cobalt">{icon}</span>
        <h3 className="mr-auto text-xl font-semibold">{title}</h3>
        {source && <p className="text-small text-text-secondary">{source}</p>}
      </div>
      <div className="mt-4 space-y-2 break-words text-text-secondary">{children}</div>
    </li>
  )
}
