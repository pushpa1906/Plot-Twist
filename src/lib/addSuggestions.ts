import { MAX_OPTIONS } from './builder.ts'
import { sameText } from './suggestions.js'

/** How many more options the list can take. Empty rows count as free. */
export function freeSlots(values: readonly string[]): number {
  return MAX_OPTIONS - values.filter((value) => value.trim() !== '').length
}

/** Fills empty rows first, then adds rows, skipping repeats and stopping at the limit. */
export function addToList(values: readonly string[], picks: readonly string[]): string[] {
  const result = [...values]
  for (const pick of picks) {
    if (result.some((value) => sameText(value, pick))) continue
    const empty = result.findIndex((value) => value.trim() === '')
    if (empty >= 0) result[empty] = pick
    else if (result.length < MAX_OPTIONS) result.push(pick)
  }
  return result
}
