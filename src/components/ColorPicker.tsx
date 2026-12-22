import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react'
import { useRovingFocus } from '../hooks/useRovingFocus.ts'
import { BRAND_COLORS } from '../lib/brandColors.ts'
import { readableTextColor } from '../lib/contrast.ts'
import Button from './Button.tsx'
import Card from './Card.tsx'
import { CheckIcon } from './icons.tsx'

interface ColorPickerProps {
  label: string
  /** The row's color as #rrggbb, or null while the hex code is missing or invalid */
  color: string | null
  /** True when the row's hex input has any text */
  hasValue: boolean
  onConfirm: (color: string) => void
}

/** A swatch button that opens a popover for choosing a color. */
export default function ColorPicker({ label, color, hasValue, onConfirm }: ColorPickerProps) {
  const [open, setOpen] = useState(false)
  const container = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    function closeOnOutsideClick(e: PointerEvent) {
      if (!container.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', closeOnOutsideClick)
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick)
  }, [open])

  function close() {
    setOpen(false)
    trigger.current?.focus()
  }

  function handleKeyDown(e: KeyboardEvent) {
    if (!open || e.key !== 'Escape') return
    e.preventDefault()
    close()
  }

  // Tabbing out closes too. No relatedTarget means a click or the native picker, handled elsewhere.
  function handleBlur(e: FocusEvent) {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false)
  }

  return (
    <div ref={container} className="relative shrink-0" onKeyDown={handleKeyDown} onBlur={handleBlur}>
      <button
        ref={trigger}
        type="button"
        aria-label={label}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={`block size-12 cursor-pointer rounded-input border ${color ? 'border-transparent' : 'border-dashed border-input-border bg-white'}`}
        style={color ? { backgroundColor: color } : undefined}
      />
      {open && (
        <Popover
          label={label}
          initialColor={color ?? BRAND_COLORS[0].hex}
          confirmLabel={hasValue ? 'Update color' : 'Add color'}
          onCancel={close}
          onConfirm={(next) => {
            onConfirm(next.toUpperCase())
            close()
          }}
        />
      )}
    </div>
  )
}

interface PopoverProps {
  label: string
  initialColor: string
  confirmLabel: string
  onConfirm: (color: string) => void
  onCancel: () => void
}

/** Mounted only while open, so the chosen color starts fresh every time. */
function Popover({ label, initialColor, confirmLabel, onConfirm, onCancel }: PopoverProps) {
  const [chosen, setChosen] = useState<string>(initialColor)
  const startIndex = Math.max(
    BRAND_COLORS.findIndex((c) => c.hex === initialColor),
    0,
  )
  const { getItemProps } = useRovingFocus<HTMLButtonElement>({
    count: BRAND_COLORS.length,
    orientation: 'both',
    initialIndex: startIndex,
  })
  const panel = useRef<HTMLDivElement>(null)
  const nativeInput = useRef<HTMLInputElement>(null)
  const name = BRAND_COLORS.find((c) => c.hex === chosen)?.name ?? 'Custom color'

  useEffect(() => {
    panel.current?.querySelector<HTMLButtonElement>('[tabindex="0"]')?.focus()
    panel.current?.scrollIntoView({ block: 'nearest' })
  }, [])

  return (
    <div
      ref={panel}
      role="dialog"
      aria-label={label}
      tabIndex={-1}
      className="absolute top-full left-0 z-20 mt-2 w-[min(18rem,calc(100vw-4rem))]"
    >
      <Card className="p-4! shadow-menu!">
        <div role="group" aria-label="Brand colors" className="flex flex-wrap justify-between gap-1">
          {BRAND_COLORS.map((brand, index) => (
            <button
              key={brand.hex}
              type="button"
              {...getItemProps(index)}
              aria-label={brand.name}
              title={brand.name}
              aria-pressed={chosen === brand.hex}
              onClick={() => setChosen(brand.hex)}
              className="flex size-11 cursor-pointer items-center justify-center rounded-input"
              style={{ backgroundColor: brand.hex, color: readableTextColor(brand.hex) }}
            >
              {chosen === brand.hex && <CheckIcon />}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => nativeInput.current?.click()}
          className="mt-2 min-h-11 cursor-pointer rounded-input text-small font-semibold text-cobalt"
        >
          Custom color…
        </button>
        <input
          ref={nativeInput}
          type="color"
          tabIndex={-1}
          aria-hidden="true"
          value={chosen}
          onChange={(e) => setChosen(e.target.value)}
          className="sr-only"
        />

        <div role="status" className="flex items-center gap-3 border-t border-border-soft py-3">
          <span className="size-10 shrink-0 rounded-input" style={{ backgroundColor: chosen }} />
          <span className="text-small">
            <span className="block font-medium">{name}</span>
            <span className="text-text-secondary">{chosen.toUpperCase()}</span>
          </span>
        </div>

        <div className="flex justify-end gap-2">
          <Button variant="outline" className="px-4! text-small" onClick={onCancel}>
            Cancel
          </Button>
          <Button className="px-4! text-small" onClick={() => onConfirm(chosen)}>
            {confirmLabel}
          </Button>
        </div>
      </Card>
    </div>
  )
}
