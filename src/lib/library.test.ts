import { describe, expect, it } from 'vitest'
import { DEMO_EXPERIMENTS } from './demoExperiments.ts'
import { countVariations, duplicateExperiment, filterExperiments } from './library.ts'

const all = { search: '', status: 'all', sort: 'newest' } as const
const seasons = (list: { id: string }[]) => list.map((e) => e.id.replace('demo-', ''))

describe('demo experiments', () => {
  it('have the variation counts from the design', () => {
    expect(DEMO_EXPERIMENTS.map((e) => countVariations(e.options))).toEqual([12, 8, 6, 9])
  })
})

describe('filterExperiments', () => {
  it('sorts newest, oldest and by name', () => {
    const list = DEMO_EXPERIMENTS
    expect(seasons(filterExperiments(list, all))).toEqual(['fall', 'holiday', 'winter', 'spring'])
    expect(seasons(filterExperiments(list, { ...all, sort: 'oldest' }))).toEqual(['spring', 'winter', 'holiday', 'fall'])
    expect(seasons(filterExperiments(list, { ...all, sort: 'name' }))).toEqual(['fall', 'holiday', 'spring', 'winter'])
  })

  it('searches by name, ignoring case, and filters by status', () => {
    expect(seasons(filterExperiments(DEMO_EXPERIMENTS, { ...all, search: ' WINT ' }))).toEqual(['winter'])
    expect(seasons(filterExperiments(DEMO_EXPERIMENTS, { ...all, status: 'paused' }))).toEqual(['spring'])
    expect(filterExperiments(DEMO_EXPERIMENTS, { ...all, search: 'wint', status: 'paused' })).toEqual([])
  })
})

describe('duplicateExperiment', () => {
  it('makes a non-sample draft with its own lists', () => {
    const source = DEMO_EXPERIMENTS[1]!
    const copy = duplicateExperiment(source, 'x')
    expect(copy).toMatchObject({ id: 'x', status: 'draft', isSample: false, name: `${source.name} (copy)` })
    expect(copy.options.headlines).not.toBe(source.options.headlines)
  })
})
