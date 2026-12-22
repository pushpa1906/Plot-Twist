import PageTitle from '../components/PageTitle.tsx'

export default function PlaceholderPage({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <>
      <PageTitle title={title} subtitle={subtitle} />
      <p className="text-text-secondary">This screen is not built yet.</p>
    </>
  )
}
