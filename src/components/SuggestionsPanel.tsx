import { useId, useRef, useState } from 'react'
import { useRovingFocus } from '../hooks/useRovingFocus.ts'
import type { TabState } from '../hooks/useSuggestions.ts'
import { freeSlots } from '../lib/addSuggestions.ts'
import { MAX_OPTIONS } from '../lib/builder.ts'
import { sameText, TABS, type SuggestionTab } from '../lib/suggestions.ts'
import Button from './Button.tsx'
import { RefreshIcon } from './icons.tsx'
import SuggestionRow from './SuggestionRow.tsx'

const TAB_LABELS: Record<SuggestionTab, string> = { headlines: 'Headlines', ctas: 'CTAs', colors: 'Colors' }

interface SuggestionsPanelProps {
  tab: SuggestionTab
  state: TabState | undefined
  /** What the open tab's list holds now */
  values: string[]
  /** True when there is no name or description to work from */
  needsContext: boolean
  onTab: (tab: SuggestionTab) => void
  onFetch: (tab: SuggestionTab) => void
  onRegenerate: (tab: SuggestionTab) => void
  onAdd: (tab: SuggestionTab, picks: string[]) => void
}

export default function SuggestionsPanel({
  tab,
  state,
  values,
  needsContext,
  onTab,
  onFetch,
  onRegenerate,
  onAdd,
}: SuggestionsPanelProps) {
  const id = useId()
  const panel = useRef<HTMLDivElement>(null)
  const [checked, setChecked] = useState<string[]>([])
  const [copied, setCopied] = useState('')
  const { getItemProps } = useRovingFocus<HTMLButtonElement>({
    count: TABS.length,
    orientation: 'horizontal',
    initialIndex: TABS.indexOf(tab),
    onMove: (i) => choose(TABS[i]),
  })

  const items = state?.result?.items ?? []
  const picks = items.filter((item) => checked.includes(item))
  const free = freeSlots(values)

  function choose(next: SuggestionTab) {
    setChecked([])
    setCopied('')
    onTab(next)
  }

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(`Copied “${text}”.`)
    } catch {
      setCopied('Copying is not allowed by this browser.')
    }
  }

  return (
    <>
      <div role="tablist" aria-label="Suggestion type" className="grid grid-cols-3 gap-2 sm:flex sm:gap-12">
        {TABS.map((value, i) => {
          const selected = value === tab
          const item = getItemProps(i)
          return (
            <Button
              key={value}
              role="tab"
              id={`${id}-${value}`}
              aria-selected={selected}
              aria-controls={`${id}-panel`}
              variant={selected ? 'primary' : 'outline-neutral'}
              className="min-h-14 px-2! sm:w-76 sm:text-xl"
              {...item}
              tabIndex={selected ? 0 : -1}
              onClick={() => {
                item.onClick()
                choose(value)
              }}
            >
              {TAB_LABELS[value]}
            </Button>
          )
        })}
      </div>

      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-${tab}`} ref={panel} tabIndex={-1} className="mt-8 rounded-input">
        {needsContext && (
          <p className="mb-3 text-small text-text-secondary">
            Add an experiment name or description for more relevant suggestions.
          </p>
        )}
        <div role="status">
          {state?.loading && <p className="py-8 text-center text-text-secondary">Getting suggestions…</p>}
          {state?.result && (
            <p className="mb-3 text-small text-text-secondary">
              <span className="font-semibold">
                {state.result.source === 'ai' ? 'AI suggestions (Gemini)' : 'Sample suggestions'}
              </span>
              {state.result.note && ` · ${state.result.note}`}
            </p>
          )}
        </div>

        {!state && (
          <div className="py-8 text-center">
            <Button variant="outline" shape="pill" onClick={() => {
                // This button disappears, so keep focus in the panel.
                panel.current?.focus()
                onFetch(tab)
              }}
            >
              Get suggestions
            </Button>
          </div>
        )}

        <ul className="space-y-6">
          {items.map((item) => {
            const added = values.some((value) => sameText(value, item))
            const isChecked = !added && checked.includes(item)
            const full = !isChecked && picks.length >= free
            return (
              <SuggestionRow
                key={item}
                text={item}
                isColor={tab === 'colors'}
                checked={isChecked}
                disabled={added || full}
                reason={added ? 'Already in your list' : undefined}
                onToggle={() => setChecked(isChecked ? checked.filter((c) => c !== item) : [...checked, item])}
                onCopy={() => void copy(item)}
              />
            )
          })}
        </ul>

        {items.length > 0 && free <= picks.length && (
          <p className="mt-3 text-small text-text-secondary">A list can have up to {MAX_OPTIONS} options.</p>
        )}
        <p role="status" className="mt-2 min-h-5 text-small text-text-secondary">
          {copied}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <Button
          variant="outline-neutral"
          shape="pill"
          className="min-h-14 aria-disabled:opacity-50 sm:text-xl"
          // aria-disabled keeps focus on the button while the next set loads.
          aria-disabled={!state || state.loading}
          onClick={() => {
            if (!state || state.loading) return
            setChecked([])
            setCopied('')
            onRegenerate(tab)
          }}
        >
          <RefreshIcon />
          Regenerate
        </Button>
        <Button variant="dark" shape="pill" className="min-h-14 sm:text-xl" disabled={picks.length === 0} onClick={() => onAdd(tab, picks)}>
          Add Selected ({picks.length})
        </Button>
      </div>
    </>
  )
}
