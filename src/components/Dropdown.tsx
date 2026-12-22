import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { findByTyping } from '../lib/typeahead.ts'
import { CheckIcon, ChevronDownIcon } from './icons.tsx'

interface DropdownProps<T extends string> {
  label: string
  value: T
  options: readonly { value: T; label: string }[]
  onChange: (value: T) => void
  className?: string
  /** "heading" is a borderless trigger that reads as a title, with the chevron at the far right. */
  variant?: 'box' | 'heading'
}

const TRIGGERS = {
  box: 'min-h-12 rounded-input border border-input-border bg-white px-3 whitespace-nowrap sm:pr-6 sm:pl-8',
  heading: 'min-h-11 rounded-input text-xl font-semibold break-words',
}

/** Select-only combobox (WAI-ARIA). Focus stays on the button while the list is open. */
export default function Dropdown<T extends string>({ label, value, options, onChange, className = '', variant = 'box' }: DropdownProps<T>) {
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const typed = useRef('')
  const typingTimer = useRef<number | undefined>(undefined)
  const listRef = useRef<HTMLUListElement>(null)
  const listId = useId()
  const optionId = (index: number) => `${listId}-${index}`

  const selectedIndex = Math.max(options.findIndex((o) => o.value === value), 0)
  const last = options.length - 1

  useEffect(() => () => window.clearTimeout(typingTimer.current), [])

  useEffect(() => {
    if (open) listRef.current?.children[activeIndex]?.scrollIntoView({ block: 'nearest' })
  }, [open, activeIndex])

  function openAt(index: number) {
    setActiveIndex(index)
    setOpen(true)
  }

  function select(index: number) {
    const option = options[index]
    if (option) onChange(option.value)
    setOpen(false)
  }

  function type(letter: string) {
    window.clearTimeout(typingTimer.current)
    typingTimer.current = window.setTimeout(() => (typed.current = ''), 500)
    typed.current += letter
    const match = findByTyping(options.map((o) => o.label), typed.current, open ? activeIndex : selectedIndex)
    openAt(match ?? (open ? activeIndex : selectedIndex))
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.ctrlKey || e.metaKey) return
    const { key } = e

    // A space in the middle of typing is part of the search.
    if (key.length === 1 && !e.altKey && (key !== ' ' || typed.current !== '')) {
      e.preventDefault()
      type(key)
      return
    }

    if (!open) {
      const openers: Record<string, number> = {
        Enter: selectedIndex,
        ' ': selectedIndex,
        ArrowDown: selectedIndex,
        ArrowUp: selectedIndex,
        Home: 0,
        End: last,
      }
      const index = openers[key]
      if (index === undefined) return
      e.preventDefault()
      openAt(index)
      return
    }

    // Tab picks the highlighted option and then moves on as usual.
    if (key === 'Tab') return select(activeIndex)

    if (key === 'Enter' || key === ' ' || (key === 'ArrowUp' && e.altKey)) select(activeIndex)
    else if (key === 'Escape') setOpen(false)
    else if (key === 'ArrowDown') setActiveIndex(Math.min(activeIndex + 1, last))
    else if (key === 'ArrowUp') setActiveIndex(Math.max(activeIndex - 1, 0))
    else if (key === 'Home') setActiveIndex(0)
    else if (key === 'End') setActiveIndex(last)
    else return
    e.preventDefault()
  }

  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? optionId(activeIndex) : undefined}
        onClick={(e) => {
          e.currentTarget.focus() // Safari does not focus buttons on click
          if (open) setOpen(false)
          else openAt(selectedIndex)
        }}
        onKeyDown={onKeyDown}
        // Clicking or tabbing elsewhere closes the list
        onBlur={() => setOpen(false)}
        className={`flex w-full cursor-pointer items-center justify-between gap-2 text-left ${TRIGGERS[variant]}`}
      >
        <span className="min-w-0">{options[selectedIndex]?.label}</span>
        <ChevronDownIcon className="shrink-0" />
      </button>
      <ul
        ref={listRef}
        id={listId}
        role="listbox"
        aria-label={label}
        hidden={!open}
        // Keeps focus on the button, so a click on an option is not lost to blur
        onMouseDown={(e) => e.preventDefault()}
        className="absolute top-full left-0 z-10 mt-2 max-h-72 w-full min-w-44 overflow-y-auto rounded-card border border-border-soft bg-white p-1.5 shadow-menu"
      >
        {options.map((option, index) => (
          <li
            key={option.value}
            id={optionId(index)}
            role="option"
            aria-selected={index === selectedIndex}
            onClick={() => select(index)}
            onMouseMove={() => setActiveIndex(index)}
            className={`flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-input px-3 ${index === activeIndex ? 'bg-cobalt-tint-2' : ''}`}
          >
            {option.label}
            {index === selectedIndex && <CheckIcon className="shrink-0 text-cobalt" />}
          </li>
        ))}
      </ul>
    </div>
  )
}
