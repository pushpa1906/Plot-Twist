import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { MAX_OPTIONS, normalizeHex } from '../lib/builder.ts'
import { decideRowKey } from '../lib/optionListKeys.ts'
import Button from './Button.tsx'
import ColorPicker from './ColorPicker.tsx'
import { CloseIcon, PlusIcon } from './icons.tsx'
import TextInput from './TextInput.tsx'

interface OptionListProps {
  /** Singular name used in labels, e.g. "Headline" */
  noun: string
  addLabel: string
  suggestLabel: string
  values: string[]
  onChange: (values: string[]) => void
  /** Placeholder per row position */
  placeholders: readonly string[]
  errors: (string | undefined)[]
  /** Adds a color swatch to each row and checks the hex code on blur */
  isColor?: boolean
}

export default function OptionList({
  noun,
  addLabel,
  suggestLabel,
  values,
  onChange,
  placeholders,
  errors,
  isColor = false,
}: OptionListProps) {
  // Stable keys, so removing a row does not move another row's state onto it.
  const nextKey = useRef(values.length)
  const [keys, setKeys] = useState(() => values.map((_, i) => i))
  const [touched, setTouched] = useState<number[]>([])
  const [suggestNote, setSuggestNote] = useState(false)
  const inputs = useRef<(HTMLInputElement | null)[]>([])
  const pendingFocus = useRef<number | null>(null)

  useEffect(() => {
    if (pendingFocus.current === null) return
    focusRow(pendingFocus.current)
    pendingFocus.current = null
  }, [keys])

  function focusRow(index: number) {
    const input = inputs.current[index]
    input?.focus()
    input?.setSelectionRange(input.value.length, input.value.length)
  }

  function setValue(index: number, value: string) {
    onChange(values.map((v, i) => (i === index ? value : v)))
  }

  function addRow(after: number) {
    if (values.length >= MAX_OPTIONS) return
    pendingFocus.current = after + 1
    setKeys(keys.toSpliced(after + 1, 0, nextKey.current++))
    onChange(values.toSpliced(after + 1, 0, ''))
  }

  function removeRow(index: number, focusIndex: number) {
    if (values.length <= 1) return
    pendingFocus.current = focusIndex
    setKeys(keys.toSpliced(index, 1))
    onChange(values.toSpliced(index, 1))
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>, index: number) {
    if (e.nativeEvent.isComposing || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
    const { preventDefault, action } = decideRowKey(e.key, index, values, MAX_OPTIONS)
    if (preventDefault) e.preventDefault()
    if (action.type === 'focus') focusRow(action.index)
    if (action.type === 'add') addRow(action.index)
    if (action.type === 'remove') removeRow(action.index, action.focusIndex)
  }

  return (
    <>
      <ul className="space-y-2">
        {values.map((value, index) => {
          const key = keys[index]
          const color = isColor ? normalizeHex(value) : null
          const blurError =
            isColor && touched.includes(key) && value !== '' && color === null
              ? 'Enter a hex color, like #3155A4.'
              : undefined
          return (
            <li key={key} className="flex items-start gap-2 sm:gap-4">
              {isColor && (
                <ColorPicker
                  label={`Pick color ${index + 1}`}
                  color={color}
                  hasValue={value.trim() !== ''}
                  onConfirm={(next) => setValue(index, next)}
                />
              )}
              <TextInput
                ref={(el) => {
                  inputs.current[index] = el
                }}
                label={`${noun} ${index + 1}`}
                hideLabel
                className="min-w-0 flex-1"
                value={value}
                placeholder={placeholders[index]}
                error={errors[index] ?? blurError}
                spellCheck={!isColor}
                autoComplete="off"
                onChange={(e) => setValue(index, e.target.value)}
                onBlur={() => setTouched((all) => [...all, key])}
                onKeyDown={(e) => handleKeyDown(e, index)}
              />
              <button
                type="button"
                aria-label={`Remove ${noun.toLowerCase()} ${index + 1}`}
                disabled={values.length <= 1}
                onClick={() => removeRow(index, Math.max(index - 1, 0))}
                className="mt-0.5 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-input text-text-secondary hover:text-charcoal disabled:cursor-not-allowed disabled:opacity-40"
              >
                <CloseIcon />
              </button>
            </li>
          )
        })}
      </ul>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          disabled={values.length >= MAX_OPTIONS}
          onClick={() => addRow(values.length - 1)}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-input text-small font-semibold text-cobalt disabled:cursor-not-allowed disabled:opacity-50"
        >
          <PlusIcon width="14" height="14" />
          {addLabel}
        </button>
        <Button variant="soft-ai" className="text-small" onClick={() => setSuggestNote(true)}>
          {suggestLabel}
        </Button>
      </div>
      <p role="status" className="text-right text-small text-text-secondary">
        {suggestNote && 'AI suggestions are coming soon.'}
      </p>
    </>
  )
}
