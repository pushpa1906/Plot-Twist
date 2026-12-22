// Temporary page for comparing components with design/Design System. Remove before release.
import { useState, type ReactNode } from 'react'
import Button from '../components/Button.tsx'
import Card from '../components/Card.tsx'
import Modal from '../components/Modal.tsx'
import PageTitle from '../components/PageTitle.tsx'
import StatusBadge from '../components/StatusBadge.tsx'
import TextInput from '../components/TextInput.tsx'
import { BookIcon } from '../components/icons.tsx'

const COLORS = [
  'bg-cobalt', 'bg-tomato', 'bg-butter', 'bg-sage', 'bg-periwinkle', 'bg-ivory', 'bg-charcoal', 'bg-paper',
  'bg-white', 'bg-text-secondary', 'bg-border', 'bg-border-soft', 'bg-input-border', 'bg-gold', 'bg-gold-tint',
  'bg-logo-circle', 'bg-cobalt-tint', 'bg-cobalt-tint-2', 'bg-periwinkle-tint', 'bg-summary-icon-headline',
  'bg-summary-icon-cta', 'bg-summary-icon-color', 'bg-top-tag', 'bg-shelf', 'bg-shelf-edge',
]

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="mb-4 text-section font-semibold">{title}</h2>
      {children}
    </section>
  )
}

export default function StyleGuidePage() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <PageTitle title="Style Guide" subtitle="Temporary page: every shared component." />

      <Section title="Colors">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {COLORS.map((color) => (
            <li key={color} className="text-small">
              <div className={`mb-1 h-14 rounded-input border border-border ${color}`} />
              {color.slice(3)}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Typography">
        <p className="font-serif text-display font-bold">Display heading</p>
        <p className="font-serif text-page font-bold">Page heading</p>
        <p className="text-section font-semibold">Section heading</p>
        <p>Body: descriptions and instructions.</p>
        <p className="text-small text-text-secondary">Small: labels, hints, metadata.</p>
      </Section>

      <Section title="Buttons">
        <div className="flex flex-wrap items-center gap-4">
          <Button>+ New Experiment</Button>
          <Button shape="pill">Create Experiment</Button>
          <Button variant="outline" shape="pill">Preview</Button>
          <Button variant="outline-neutral" shape="pill">Regenerate</Button>
          <Button variant="soft-ai">Suggest Headlines with AI</Button>
          <Button variant="dark" shape="pill">Add Selected (0)</Button>
          <Button disabled>Disabled</Button>
        </div>
      </Section>

      <Section title="Status badges">
        <div className="flex flex-wrap gap-4">
          <StatusBadge status="draft" />
          <StatusBadge status="running" />
          <StatusBadge status="completed" />
          <StatusBadge status="paused" />
        </div>
      </Section>

      <Section title="Inputs">
        <div className="grid max-w-md gap-4">
          <TextInput label="Experiment name" placeholder="e.g. Autumn Reading Campaign" icon={<BookIcon />} />
          <TextInput label="With an error" defaultValue="#12" error="Enter a hex color like #3155A4." />
        </div>
      </Section>

      <Section title="Cards">
        <div className="grid gap-6 sm:grid-cols-2">
          <Card>White card</Card>
          <Card tone="paper">Paper card</Card>
        </div>
      </Section>

      <Section title="Modal">
        <Button onClick={() => setOpen(true)}>Open modal</Button>
        <Modal
          open={open}
          title="AI Suggestions"
          description="Sample content to check focus, Tab and Esc."
          onClose={() => setOpen(false)}
        >
          <TextInput label="Headline" />
          <div className="mt-6 flex flex-wrap justify-between gap-4">
            <Button variant="outline-neutral" shape="pill">Regenerate</Button>
            <Button variant="dark" shape="pill" onClick={() => setOpen(false)}>Done</Button>
          </div>
        </Modal>
      </Section>
    </>
  )
}
