import { describe, expect, it } from 'vitest'
import { findByTyping } from './typeahead.ts'

const labels = ['All Statuses', 'Draft', 'Running', 'Completed', 'Paused', 'Planned']

describe('findByTyping', () => {
  it('jumps to a matching option, ignoring case', () => {
    expect(findByTyping(labels, 'R', 0)).toBe(2)
  })

  it('cycles when the same letter is typed again', () => {
    expect(findByTyping(labels, 'p', 0)).toBe(4)
    expect(findByTyping(labels, 'pp', 4)).toBe(5)
    expect(findByTyping(labels, 'p', 5)).toBe(4)
  })

  it('matches several letters', () => {
    expect(findByTyping(labels, 'pl', 4)).toBe(5)
  })

  it('returns null when nothing matches', () => {
    expect(findByTyping(labels, 'z', 0)).toBeNull()
  })
})
