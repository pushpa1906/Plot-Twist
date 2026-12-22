import { useEffect, useId, useRef, type KeyboardEvent, type ReactNode } from 'react'
import { CloseIcon, SparkleIcon } from './icons.tsx'

const FOCUSABLE =
  'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'

interface ModalProps {
  open: boolean
  title: string
  description?: string
  onClose: () => void
  /** The sparkle marks AI dialogs */
  sparkle?: boolean
  size?: 'large' | 'small'
  children: ReactNode
}

export default function Modal({ open, title, description, onClose, sparkle = true, size = 'large', children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const descriptionId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!open || !dialog) return
    const opener = document.activeElement as HTMLElement | null
    dialog.showModal()
    return () => {
      dialog.close()
      opener?.focus()
    }
  }, [open])

  // showModal() blocks the page behind, but Tab could still leave for the browser toolbar.
  function trapFocus(e: KeyboardEvent<HTMLDialogElement>) {
    if (e.key !== 'Tab') return
    const items = [...e.currentTarget.querySelectorAll<HTMLElement>(FOCUSABLE)]
    const first = items[0]
    const last = items[items.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last?.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first?.focus()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onKeyDown={trapFocus}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      // The browser can force-close on a repeated Esc; keep React state in step.
      onClose={(e) => {
        if (!e.currentTarget.open) onClose()
      }}
      className={`m-auto w-[calc(100%-2rem)] ${size === 'small' ? 'max-w-md' : 'max-w-[67rem]'} rounded-2xl border border-border-soft bg-paper p-5 text-charcoal backdrop:bg-overlay sm:p-11`}
    >
      {open && (
        <>
          <div className="flex items-start justify-between gap-4">
            <h2 id={titleId} className="flex items-center gap-3 font-serif text-section font-bold">
              {sparkle && <SparkleIcon width="28" height="28" />}
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-input text-text-secondary"
            >
              <CloseIcon width="28" height="28" />
            </button>
          </div>
          {description && (
            <p id={descriptionId} className="mt-3 text-small text-text-secondary">
              {description}
            </p>
          )}
          <div className="mt-8">{children}</div>
        </>
      )}
    </dialog>
  )
}
