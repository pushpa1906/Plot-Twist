interface PageTitleProps {
  title: string
  subtitle: string
}

export default function PageTitle({ title, subtitle }: PageTitleProps) {
  return (
    <div className="mb-8">
      <h1 className="font-serif text-section font-bold sm:text-page">{title}</h1>
      <p className="mt-2 text-text-secondary">{subtitle}</p>
    </div>
  )
}
