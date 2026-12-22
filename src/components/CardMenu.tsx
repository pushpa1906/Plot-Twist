import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { getNextIndex } from '../lib/keyboard.ts'
import { MoreIcon } from './icons.tsx'

export interface MenuAction {
  label: string
  onSelect: () => void
}

/** The "⋯" button, following the ARIA menu button pattern. */
export default function CardMenu({ label, actions }: { label: string; actions: MenuAction[] }) {
  const [open, setOpen] = useState(false)
  // Which item gets focus when the menu opens
  const [startIndex, setStartIndex] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const items = useRef<(HTMLButtonElement | null)[]>([])
  const menuId = useId()

  useEffect(() => {
    if (!open) return
    items.current[startIndex]?.focus()
    function closeOnOutsideClick(e: PointerEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', closeOnOutsideClick)
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick)
  }, [open, startIndex])

  function openAt(index: number) {
    setStartIndex(index)
    setOpen(true)
  }

  function close() {
    setOpen(false)
    buttonRef.current?.focus()
  }

  function onButtonKeyDown(e: KeyboardEvent) {
    // Enter and Space already fire a click.
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      openAt(e.key === 'ArrowDown' ? 0 : actions.length - 1)
    }
  }

  function onMenuKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      e.preventDefault()
      close()
      return
    }
    if (e.key === 'Tab') {
      setOpen(false)
      return
    }
    const current = items.current.indexOf(document.activeElement as HTMLButtonElement)
    const next = getNextIndex(e.key, current, actions.length, 'vertical')
    if (next === null) return
    e.preventDefault()
    items.current[next]?.focus()
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => (open ? close() : openAt(0))}
        onKeyDown={onButtonKeyDown}
        // The visible square is 36px; the button itself is a 44px tap target.
        className="group flex size-11 cursor-pointer items-center justify-center rounded-input"
      >
        <span className="flex size-9 items-center justify-center rounded-input bg-ivory group-hover:brightness-95">
          <MoreIcon />
        </span>
      </button>
      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label={label}
          onKeyDown={onMenuKeyDown}
          className="absolute top-full right-0 z-10 mt-1 w-44 rounded-input border border-border bg-white py-1 shadow-book"
        >
          {actions.map((action, index) => (
            <button
              key={action.label}
              ref={(el) => {
                items.current[index] = el
              }}
              type="button"
              role="menuitem"
              tabIndex={-1}
              onClick={() => {
                close()
                action.onSelect()
              }}
              className="block min-h-11 w-full cursor-pointer px-4 text-left hover:bg-cobalt-tint focus-visible:bg-cobalt-tint focus-visible:-outline-offset-3"
            >
              {action.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
