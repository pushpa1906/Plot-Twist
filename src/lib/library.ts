import type { Experiment, ExperimentOptions, ExperimentStatus } from '../types.ts'

export type StatusFilter = 'all' | ExperimentStatus
export type SortOrder = 'newest' | 'oldest' | 'name'

export function countVariations({ headlines, ctas, colors }: ExperimentOptions): number {
  return headlines.length * ctas.length * colors.length
}

/** Applies the Explore toolbar: name search, status filter and sort. */
export function filterExperiments(
  experiments: readonly Experiment[],
  { search, status, sort }: { search: string; status: StatusFilter; sort: SortOrder },
): Experiment[] {
  const query = search.trim().toLowerCase()
  return experiments
    .filter((e) => e.name.toLowerCase().includes(query) && (status === 'all' || e.status === status))
    .sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name)
      const oldestFirst = a.createdAt.localeCompare(b.createdAt)
      return sort === 'oldest' ? oldestFirst : -oldestFirst
    })
}

/** A copy belongs to the user: a fresh draft that "Remove demo experiments" keeps. */
export function duplicateExperiment(source: Experiment, id: string, now: Date = new Date()): Experiment {
  return {
    ...source,
    id,
    name: `${source.name} (copy)`,
    status: 'draft',
    createdAt: now.toISOString(),
    isSample: false,
    options: {
      headlines: [...source.options.headlines],
      ctas: [...source.options.ctas],
      colors: [...source.options.colors],
    },
  }
}
