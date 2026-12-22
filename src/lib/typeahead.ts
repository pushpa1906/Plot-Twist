/**
 * The option that typed letters should jump to, or null if none match.
 * Typing one letter again and again cycles through the options that start with it.
 */
export function findByTyping(labels: readonly string[], typed: string, current: number): number | null {
  const query = typed.toLowerCase()
  if (query === '') return null
  const repeated = [...query].every((letter) => letter === query[0])
  const prefix = repeated ? query[0]! : query
  // A longer word may stay on the current option; a single letter moves on.
  const start = repeated ? current + 1 : current
  for (let step = 0; step < labels.length; step++) {
    const index = (start + step) % labels.length
    if (labels[index]!.toLowerCase().startsWith(prefix)) return index
  }
  return null
}
