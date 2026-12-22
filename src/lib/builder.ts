import type { Experiment } from '../types.ts'

export const MAX_OPTIONS = 4

export interface BuilderInput {
  name: string
  description: string
  headlines: string[]
  ctas: string[]
  colors: string[]
}

export type ListName = 'headlines' | 'ctas' | 'colors'

export interface BuilderErrors {
  name?: string
  /** One entry per row; undefined means that row is fine. */
  headlines: (string | undefined)[]
  ctas: (string | undefined)[]
  colors: (string | undefined)[]
}

/** "#3AF" or "#3155A4" -> "#33aaff" / "#3155a4"; null when it is not a hex color. */
export function normalizeHex(value: string): string | null {
  const match = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value.trim())
  if (!match) return null
  const digits = match[1].toLowerCase()
  return `#${digits.length === 3 ? [...digits].map((d) => d + d).join('') : digits}`
}

/** Flags empty rows and every repeat of an earlier row. `keyOf` decides what counts as the same. */
function checkRows(values: string[], keyOf: (value: string) => string, empty: string, repeat: string) {
  const keys = values.map(keyOf)
  return keys.map((key, i) => {
    if (values[i].trim() === '') return empty
    return keys.indexOf(key) < i ? repeat : undefined
  })
}

export function validateBuilder(input: BuilderInput): BuilderErrors {
  const text = (value: string) => value.trim().toLowerCase()
  const colors = checkRows(
    input.colors,
    (value) => normalizeHex(value) ?? value,
    'Enter a hex color, like #3155A4.',
    'This color is already in the list.',
  )
  return {
    name: input.name.trim() === '' ? 'Give your experiment a name.' : undefined,
    headlines: checkRows(input.headlines, text, 'Enter a headline or remove this row.', 'This headline is already in the list.'),
    ctas: checkRows(input.ctas, text, 'Enter a button text or remove this row.', 'This button text is already in the list.'),
    colors: colors.map((error, i) =>
      normalizeHex(input.colors[i]) === null ? 'Enter a hex color, like #3155A4.' : error,
    ),
  }
}

export function isValid(errors: BuilderErrors): boolean {
  return [errors.name, ...errors.headlines, ...errors.ctas, ...errors.colors].every((e) => e === undefined)
}

/** Live counts for the summary: filled rows only, never below 1. */
export function summaryCounts(input: Pick<BuilderInput, ListName>): Record<ListName, number> {
  const atLeastOne = (n: number) => Math.max(n, 1)
  return {
    headlines: atLeastOne(input.headlines.filter((v) => v.trim() !== '').length),
    ctas: atLeastOne(input.ctas.filter((v) => v.trim() !== '').length),
    colors: atLeastOne(input.colors.filter((v) => normalizeHex(v) !== null).length),
  }
}

/** Turns a valid form into a new draft experiment. */
export function buildExperiment(input: BuilderInput, id: string, now: Date = new Date()): Experiment {
  const description = input.description.trim()
  return {
    id,
    name: input.name.trim(),
    ...(description && { description }),
    status: 'draft',
    createdAt: now.toISOString(),
    isSample: false,
    options: {
      headlines: input.headlines.map((v) => v.trim()),
      ctas: input.ctas.map((v) => v.trim()),
      colors: input.colors.map((v) => normalizeHex(v) ?? v),
    },
  }
}
