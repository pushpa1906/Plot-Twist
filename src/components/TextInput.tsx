import { useId, type ComponentProps, type ReactNode } from 'react'

interface TextInputProps extends ComponentProps<'input'> {
  label: string
  error?: string
  icon?: ReactNode
  /** Keeps the label for screen readers only */
  hideLabel?: boolean
}

export default function TextInput({ label, error, icon, hideLabel = false, id, className = '', ...props }: TextInputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const errorId = `${inputId}-error`

  return (
    <div className={className}>
      <label htmlFor={inputId} className={hideLabel ? 'sr-only' : 'mb-2 block text-small font-medium'}>
        {label}
      </label>
      <div
        className={`flex min-h-12 items-center gap-3 rounded-input border bg-white px-4 focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-cobalt ${error ? 'border-paused-text' : 'border-input-border focus-within:border-cobalt'}`}
      >
        {icon && <span className="text-sage">{icon}</span>}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="min-w-0 flex-1 self-stretch bg-transparent outline-none placeholder:text-placeholder focus-visible:outline-none"
          {...props}
        />
      </div>
      {error && (
        <p id={errorId} className="mt-1 text-small text-paused-text">
          {error}
        </p>
      )}
    </div>
  )
}
