import { useEffect, useRef } from 'react'
import { useRovingFocus } from '../hooks/useRovingFocus.ts'
import { formatVariantNumber } from '../lib/combinations.ts'
import type { Variant } from '../types.ts'

interface VariantListProps {
  variants: Variant[]
  selected: number
  onSelect: (index: number) => void
}

export default function VariantList({ variants, selected, onSelect }: VariantListProps) {
  const listRef = useRef<HTMLDivElement>(null)
  const { getItemProps } = useRovingFocus<HTMLButtonElement>({
    count: variants.length,
    orientation: 'vertical',
    onMove: onSelect,
  })

  // The selection can also change from outside (← →). Keep it in view, and keep focus on it.
  useEffect(() => {
    const list = listRef.current
    const item = list?.querySelectorAll<HTMLElement>('[role="option"]')[selected]
    if (!list || !item) return
    if (list.contains(document.activeElement)) item.focus({ preventScroll: true })
    // Scroll only the list, never the page.
    const listBox = list.getBoundingClientRect()
    const itemBox = item.getBoundingClientRect()
    if (itemBox.top < listBox.top) list.scrollTop -= listBox.top - itemBox.top + 4
    else if (itemBox.bottom > listBox.bottom) list.scrollTop += itemBox.bottom - listBox.bottom + 4
  }, [selected])

  return (
    <section className="flex flex-col rounded-card border border-border bg-white p-4 lg:absolute lg:inset-0">
      <div className="flex items-baseline justify-between gap-4 pb-6">
        <h2 id="variants-heading" className="text-[1.75rem] font-bold">
          Variants
        </h2>
        <p className="font-semibold text-text-secondary">{variants.length} Total</p>
      </div>
      <div
        ref={listRef}
        role="listbox"
        aria-labelledby="variants-heading"
        className="max-h-80 min-h-0 space-y-4 overflow-y-auto p-1 lg:max-h-none lg:flex-1"
      >
        {variants.map((variant, i) => (
          <button
            key={variant.id}
            type="button"
            role="option"
            aria-selected={i === selected}
            {...getItemProps(i)}
            tabIndex={i === selected ? 0 : -1}
            onClick={() => onSelect(i)}
            className={`flex w-full cursor-pointer items-start justify-between gap-2 rounded-input border px-2.5 py-2 text-left ${
              i === selected ? 'border-cobalt bg-cobalt-tint-2' : 'border-border-soft bg-white'
            }`}
          >
            <span className="min-w-0">
              <span className="block font-semibold">Variant {formatVariantNumber(variant.number)}</span>
              <span className="mt-1 block text-xs break-words">
                {variant.headline} - {variant.cta}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="mt-1 size-5 shrink-0 rounded-full"
              style={{ backgroundColor: variant.color }}
            />
            <span className="sr-only">Color {variant.color}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
