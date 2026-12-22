import { describe, expect, it } from 'vitest'
import {
  deleteExperiment,
  getExperiment,
  loadDemoExperiments,
  loadExperiments,
  removeDemoExperiments,
  saveExperiment,
  prepareDemoExperiments,
} from './storage.ts'
import type { Experiment } from '../types.ts'

// Simple in-memory stand-in for localStorage
function fakeStore(initial?: string) {
  const values = new Map<string, string>(initial ? [['plot-twist:experiments', initial]] : [])
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {
      values.set(key, value)
    },
  }
}

const sample = (id: string, name = 'Spring test'): Experiment => ({
  id,
  name,
  status: 'draft',
  createdAt: '2026-01-01T00:00:00.000Z',
  isSample: false,
  options: { headlines: ['Hi'], ctas: ['Go'], colors: ['#166534'] },
})

describe('storage', () => {
  it('starts empty', () => {
    expect(loadExperiments(fakeStore())).toEqual([])
  })

  it('saves and finds an experiment by id', () => {
    const store = fakeStore()
    saveExperiment(sample('a'), store)
    saveExperiment(sample('b'), store)
    expect(loadExperiments(store)).toHaveLength(2)
    expect(getExperiment('b', store)?.id).toBe('b')
    expect(getExperiment('missing', store)).toBeUndefined()
  })

  it('replaces an experiment with the same id and keeps its position', () => {
    const store = fakeStore()
    saveExperiment(sample('a'), store)
    saveExperiment(sample('b'), store)
    saveExperiment(sample('a', 'Renamed'), store)
    const all = loadExperiments(store)
    expect(all.map((t) => t.id)).toEqual(['a', 'b'])
    expect(all[0]?.name).toBe('Renamed')
  })

  it('returns an empty list for broken JSON', () => {
    expect(loadExperiments(fakeStore('{not json'))).toEqual([])
  })

  it('returns an empty list when the data is not a list', () => {
    expect(loadExperiments(fakeStore('{"a":1}'))).toEqual([])
  })

  it('skips entries with the wrong shape', () => {
    const raw = JSON.stringify([sample('ok'), { id: 'bad' }, null, 42])
    expect(loadExperiments(fakeStore(raw)).map((t) => t.id)).toEqual(['ok'])
  })

  it('seeds the demos once and remembers that they were removed', () => {
    const store = fakeStore()
    prepareDemoExperiments(store)
    expect(loadExperiments(store)).toHaveLength(4)
    removeDemoExperiments(store)
    prepareDemoExperiments(store)
    expect(loadExperiments(store)).toEqual([])
  })

  it('never touches your own experiments when loading or removing demos', () => {
    const store = fakeStore()
    saveExperiment(sample('mine'), store)
    loadDemoExperiments(store)
    loadDemoExperiments(store)
    expect(loadExperiments(store)).toHaveLength(5)
    removeDemoExperiments(store)
    expect(loadExperiments(store).map((e) => e.id)).toEqual(['mine'])
  })

  it('updates old demo copies but not your own experiments', () => {
    const old = { ...sample('demo-fall', 'Old name'), isSample: true }
    const store = fakeStore(JSON.stringify([old, sample('mine')]))
    store.setItem('plot-twist:demo-seeded', 'true')
    prepareDemoExperiments(store)
    expect(getExperiment('demo-fall', store)?.options.ctas[0]).toBe('Explore Books')
    expect(getExperiment('mine', store)).toEqual(sample('mine'))
    expect(loadExperiments(store)).toHaveLength(2)
  })

  it('deletes one experiment', () => {
    const store = fakeStore()
    saveExperiment(sample('a'), store)
    saveExperiment(sample('b'), store)
    deleteExperiment('a', store)
    expect(loadExperiments(store).map((e) => e.id)).toEqual(['b'])
  })
})
