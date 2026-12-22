import { useId, type ReactNode } from 'react'
import Card from './Card.tsx'

interface FormSectionProps {
  title: string
  hint?: string
  children: ReactNode
}

export default function FormSection({ title, hint, children }: FormSectionProps) {
  const headingId = useId()
  return (
    <section aria-labelledby={headingId}>
      <Card className="sm:px-9">
        <h2 id={headingId} className="text-section font-semibold">
          {title}
        </h2>
        {hint && <p className="mt-1 text-small text-text-secondary">{hint}</p>}
        <div className="mt-5">{children}</div>
      </Card>
    </section>
  )
}
