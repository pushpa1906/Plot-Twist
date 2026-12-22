import type { Ref } from 'react'
import { Link } from 'react-router'
import { buttonClasses } from './buttonClasses.ts'
import { SignalIcon } from './icons.tsx'

interface NoResultsProps {
  count: number
  demoPath: string
  buttonRef: Ref<HTMLAnchorElement>
}

export default function NoResults({ count, demoPath, buttonRef }: NoResultsProps) {
  return (
    <section
      aria-labelledby="no-results-heading"
      className="flex flex-col items-center rounded-3xl bg-white px-4 pt-6 pb-8 text-center"
    >
      <span className="flex size-32 items-center justify-center rounded-full bg-gold-tint text-cobalt">
        <SignalIcon width="56" height="56" />
      </span>
      <h2 id="no-results-heading" className="mt-9 font-serif text-section">
        No experiment results yet
      </h2>
      <p className="mt-6 text-text-secondary sm:text-xl">
        Your {count} landing page {count === 1 ? 'variation is' : 'variations are'} ready, but no performance data has
        been collected yet.
      </p>
      <Link ref={buttonRef} to={demoPath} className={`mt-8 min-h-14 px-12 text-xl ${buttonClasses()}`}>
        View Demo Results
      </Link>
      <p className="mt-4 text-small text-text-secondary">
        Preview sample analytics using fictional visitor and click data.
      </p>
    </section>
  )
}
