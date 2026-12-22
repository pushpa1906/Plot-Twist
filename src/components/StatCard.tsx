import Card from './Card.tsx'

interface StatCardProps {
  label: string
  value: string
  note: string
}

export default function StatCard({ label, value, note }: StatCardProps) {
  return (
    <Card className="sm:px-7 sm:py-5">
      <dt className="text-xl text-text-secondary">{label}</dt>
      <dd className="mt-3 text-3xl font-semibold">{value}</dd>
      <dd className="mt-2 text-text-secondary">{note}</dd>
    </Card>
  )
}
