import { useId, useRef, useState, type FormEvent } from 'react'
import { flushSync } from 'react-dom'
import { useNavigate } from 'react-router'
import ExperimentSummary from '../components/ExperimentSummary.tsx'
import FormSection from '../components/FormSection.tsx'
import Modal from '../components/Modal.tsx'
import OptionList from '../components/OptionList.tsx'
import PageTitle from '../components/PageTitle.tsx'
import SuggestionsPanel from '../components/SuggestionsPanel.tsx'
import TextInput from '../components/TextInput.tsx'
import { useSuggestions } from '../hooks/useSuggestions.ts'
import { addToList } from '../lib/addSuggestions.ts'
import { buildExperiment, isValid, summaryCounts, validateBuilder, type BuilderInput } from '../lib/builder.ts'
import { saveExperiment } from '../lib/storage.ts'
import type { SuggestionTab } from '../lib/suggestions.ts'

const HEADLINE_EXAMPLES = [
  'e.g., Discover your next favorite read',
  'e.g., Your next great story starts here',
  'e.g., Turn the page to something new',
  'e.g., Discover a story worth staying up for',
]
const CTA_EXAMPLES = ['e.g., Explore Books', 'e.g., Find My Next Read', 'e.g., Start Reading', 'e.g., Choose My Box']
const COLOR_EXAMPLES = ['e.g., #3155A4', 'e.g., #E46D52', 'e.g., #849C82', 'e.g., #A7A5D6']

const EMPTY_FORM: BuilderInput = {
  name: '',
  description: '',
  headlines: [''],
  ctas: [''],
  colors: ['#3155A4'],
}

const NO_ERRORS = { name: undefined, headlines: [], ctas: [], colors: [] }

export default function CreatePage() {
  const navigate = useNavigate()
  const descriptionId = useId()
  const form = useRef<HTMLFormElement>(null)
  const [input, setInput] = useState(EMPTY_FORM)
  // Errors appear after the first click on Generate, then update as the user fixes them.
  const [submitted, setSubmitted] = useState(false)
  const errors = submitted ? validateBuilder(input) : NO_ERRORS

  function update<K extends keyof BuilderInput>(field: K, value: BuilderInput[K]) {
    setInput((current) => ({ ...current, [field]: value }))
  }

  const filled = (values: string[]) => values.map((v) => v.trim()).filter(Boolean)
  const suggestions = useSuggestions((tab) => ({
    name: input.name.trim(),
    description: input.description.trim(),
    existing: filled(input[tab]),
  }))

  function addSuggestions(tab: SuggestionTab, picks: string[]) {
    update(tab, addToList(input[tab], picks))
    suggestions.close()
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!isValid(validateBuilder(input))) {
      flushSync(() => setSubmitted(true))
      form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
      return
    }
    const experiment = buildExperiment(input, crypto.randomUUID())
    saveExperiment(experiment)
    navigate(`/preview/${experiment.id}`)
  }

  return (
    <>
      <PageTitle title="Create an Experiment" subtitle="Every great experiment starts with an idea." />
      <form
        ref={form}
        noValidate
        onSubmit={handleSubmit}
        className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,23rem)]"
      >
        <div className="space-y-5">
          <FormSection title="01 — Experiment Details">
            <TextInput
              label="Experiment Name *"
              required
              placeholder="e.g., Bookish Bunny — Summer Campaign"
              value={input.name}
              error={errors.name}
              onChange={(e) => update('name', e.target.value)}
            />
            <label htmlFor={descriptionId} className="mt-5 mb-2 block text-small font-medium">
              Description (optional)
            </label>
            <textarea
              id={descriptionId}
              rows={3}
              placeholder="What would you like to test?"
              value={input.description}
              onChange={(e) => update('description', e.target.value)}
              className="block w-full rounded-input border border-input-border bg-white px-4 py-3 placeholder:text-placeholder"
            />
          </FormSection>
          <FormSection title="02 — Headline Options" hint="Add up to four headlines to compare">
            <OptionList
              noun="Headline"
              addLabel="Add Headline"
              suggestLabel="Suggest Headlines with AI"
              onSuggest={() => suggestions.open('headlines')}
              values={input.headlines}
              onChange={(values) => update('headlines', values)}
              placeholders={HEADLINE_EXAMPLES}
              errors={errors.headlines}
            />
          </FormSection>
          <FormSection title="03 — CTA Button Options" hint="Try different button messages">
            <OptionList
              noun="Button text"
              addLabel="Add Button Text"
              suggestLabel="Suggest CTAs with AI"
              onSuggest={() => suggestions.open('ctas')}
              values={input.ctas}
              onChange={(values) => update('ctas', values)}
              placeholders={CTA_EXAMPLES}
              errors={errors.ctas}
            />
          </FormSection>
          <FormSection title="04 — Accent Color Options" hint="Choose the colors to test on the landing page.">
            <OptionList
              isColor
              noun="Color"
              addLabel="Add Color"
              suggestLabel="Suggest Colors with AI"
              onSuggest={() => suggestions.open('colors')}
              values={input.colors}
              onChange={(values) => update('colors', values)}
              placeholders={COLOR_EXAMPLES}
              errors={errors.colors}
            />
          </FormSection>
        </div>
        <aside aria-label="Experiment summary" className="lg:sticky lg:top-6">
          <ExperimentSummary counts={summaryCounts(input)} />
        </aside>
      </form>

      <Modal
        open={suggestions.tab !== null}
        title="AI Suggestions"
        description={
          suggestions.tab && suggestions.tabs[suggestions.tab]?.result?.source === 'sample'
            ? "Explore ideas and select the ones you'd like to add to your experiment."
            : "Explore AI-generated ideas and select the ones you'd like to add to your experiment."
        }
        onClose={suggestions.close}
      >
        {suggestions.tab && (
          <SuggestionsPanel
            tab={suggestions.tab}
            state={suggestions.tabs[suggestions.tab]}
            values={input[suggestions.tab]}
            needsContext={!input.name.trim() && !input.description.trim()}
            onTab={suggestions.setTab}
            onFetch={suggestions.fetch}
            onRegenerate={suggestions.regenerate}
            onAdd={addSuggestions}
          />
        )}
      </Modal>
    </>
  )
}
