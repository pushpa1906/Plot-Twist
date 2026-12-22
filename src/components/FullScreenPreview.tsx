import { useEffect, useRef } from 'react'
import { formatVariantNumber } from '../lib/combinations.ts'
import type { Variant } from '../types.ts'
import { CloseIcon } from './icons.tsx'
import LandingPreview, { type Device } from './LandingPreview.tsx'

interface FullScreenPreviewProps {
  variant: Variant
  device: Device
  onClose: () => void
}

/** The landing page over the whole window. Esc or the close button returns to where you were. */
export default function FullScreenPreview({ variant, device, onClose }: FullScreenPreviewProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const title = `Variation ${formatVariantNumber(variant.number)}`

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const opener = document.activeElement as HTMLElement | null
    dialog.showModal()
    return () => {
      dialog.close()
      opener?.focus()
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${title}, full screen`}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      // The browser can force-close on a repeated Esc; keep React state in step.
      onClose={(e) => {
        if (!e.currentTarget.open) onClose()
      }}
      // Close is the only control, so Tab stays on it.
      onKeyDown={(e) => {
        if (e.key === 'Tab') e.preventDefault()
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-paper p-4 text-charcoal"
    >
      <div className="flex min-h-full flex-col">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-section font-semibold">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close full screen"
            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-input"
          >
            <CloseIcon width="28" height="28" />
          </button>
        </div>
        <LandingPreview variant={variant} device={device} className="flex-1" />
      </div>
    </dialog>
  )
}
