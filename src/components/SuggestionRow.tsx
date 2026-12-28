import { CheckIcon, CopyIcon } from './icons.tsx'

interface SuggestionRowProps {
  text: string
  /** Shows a color chip beside a hex code */
  isColor: boolean
  checked: boolean
  disabled: boolean
  /** Why the row cannot be checked */
  reason?: string
  onToggle: () => void
  onCopy: () => void
}

export default function SuggestionRow({ text, isColor, checked, disabled, reason, onToggle, onCopy }: SuggestionRowProps) {
  return (
    <li className="flex items-center gap-2 rounded-input border border-border-soft bg-white pr-2 pl-3 sm:pr-5 sm:pl-9">
      <label className={`flex min-h-18 min-w-0 flex-1 items-center gap-4 py-3 sm:gap-6 sm:text-xl ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}>
        <span className="relative flex size-8 shrink-0">
          <input
            type="checkbox"
            checked={checked}
            disabled={disabled}
            onChange={onToggle}
            className="peer size-8 cursor-pointer appearance-none rounded-full border border-charcoal checked:bg-charcoal disabled:cursor-not-allowed disabled:opacity-40"
          />
          <CheckIcon strokeWidth="3" className="pointer-events-none absolute inset-0 m-auto hidden text-white peer-checked:block" />
        </span>
        {isColor && (
          <span aria-hidden="true" className="size-8 shrink-0 rounded-input border border-border" style={{ backgroundColor: text }} />
        )}
        <span className="min-w-0 break-words">
          {text}
          {reason && <span className="block text-small text-text-secondary">{reason}</span>}
        </span>
      </label>
      <button
        type="button"
        aria-label={`Copy ${text}`}
        onClick={onCopy}
        className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-input"
      >
        <CopyIcon width="28" height="28" />
      </button>
    </li>
  )
}
