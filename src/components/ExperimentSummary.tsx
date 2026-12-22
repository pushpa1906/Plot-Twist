import type { ListName } from '../lib/builder.ts'
import Button from './Button.tsx'
import Card from './Card.tsx'
import { ArrowRightIcon, CursorIcon, InfoIcon, PaletteIcon, TypeIcon } from './icons.tsx'

const ROWS = [
  { key: 'headlines', label: 'Headlines', Icon: TypeIcon, tint: 'bg-summary-icon-headline' },
  { key: 'ctas', label: 'Button texts', Icon: CursorIcon, tint: 'bg-summary-icon-cta' },
  { key: 'colors', label: 'Accent colors', Icon: PaletteIcon, tint: 'bg-summary-icon-color' },
] as const

export default function ExperimentSummary({ counts }: { counts: Record<ListName, number> }) {
  const total = counts.headlines * counts.ctas * counts.colors

  return (
    <Card tone="paper">
      <h2 className="border-b border-border-soft pb-3 font-serif text-section font-bold">Experiment Summary</h2>
      <dl>
        {ROWS.map(({ key, label, Icon, tint }) => (
          <div key={key} className="flex items-center gap-5 border-b border-border-soft py-5">
            <dt className="flex flex-1 items-center gap-5">
              <span className={`flex size-10 items-center justify-center rounded-input ${tint}`}>
                <Icon />
              </span>
              {label}
            </dt>
            <dd className="pr-3">{counts[key]}</dd>
          </div>
        ))}
      </dl>
      <div role="status" aria-atomic="true" className="py-5">
        <p className="font-semibold">Total Variations</p>
        <p className="my-1 text-display font-bold text-cobalt">{total}</p>
        <p className="text-small text-text-secondary">
          {counts.headlines} × {counts.ctas} × {counts.colors} combinations
        </p>
      </div>
      <p className="flex gap-3 rounded-input border border-border-soft bg-white p-4 text-small">
        <InfoIcon className="shrink-0" />
        We'll create every combination of your headlines, button texts, and colors.
      </p>
      <Button type="submit" className="mt-5 min-h-14 w-full">
        Generate Variations
        <ArrowRightIcon />
      </Button>
    </Card>
  )
}
