import type { Experiment, ExperimentStatus } from '../types.ts'
import { DEMO_EXPERIMENTS } from './demoExperiments.ts'

const STORAGE_KEY = 'plot-twist:experiments'
// Set once the demos have been added, so removing them survives a reload.
const SEEDED_KEY = 'plot-twist:demo-seeded'
const STATUSES: readonly ExperimentStatus[] = ['draft', 'running', 'completed', 'paused']

// Lets tests pass a fake storage; the app uses the browser's localStorage.
type KeyValueStore = Pick<Storage, 'getItem' | 'setItem'>

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string')
}

function isExperiment(value: unknown): value is Experiment {
  if (typeof value !== 'object' || value === null) return false
  const e = value as Record<string, unknown>
  const options = e.options as Record<string, unknown> | null | undefined
  return (
    typeof e.id === 'string' &&
    typeof e.name === 'string' &&
    typeof e.createdAt === 'string' &&
    typeof e.isSample === 'boolean' &&
    STATUSES.includes(e.status as ExperimentStatus) &&
    typeof options === 'object' &&
    options !== null &&
    isStringArray(options.headlines) &&
    isStringArray(options.ctas) &&
    isStringArray(options.colors)
  )
}

/** All saved experiments. Bad or missing data gives an empty list instead of crashing. */
export function loadExperiments(store: KeyValueStore = localStorage): Experiment[] {
  try {
    const raw = store.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter(isExperiment) : []
  } catch {
    return []
  }
}

function write(experiments: Experiment[], store: KeyValueStore): void {
  store.setItem(STORAGE_KEY, JSON.stringify(experiments))
}

export function getExperiment(id: string, store: KeyValueStore = localStorage): Experiment | undefined {
  return loadExperiments(store).find((e) => e.id === id)
}

/** Adds a new experiment, or replaces the one with the same id. */
export function saveExperiment(experiment: Experiment, store: KeyValueStore = localStorage): void {
  const all = loadExperiments(store)
  const exists = all.some((e) => e.id === experiment.id)
  write(exists ? all.map((e) => (e.id === experiment.id ? experiment : e)) : [...all, experiment], store)
}

export function deleteExperiment(id: string, store: KeyValueStore = localStorage): void {
  write(loadExperiments(store).filter((e) => e.id !== id), store)
}

/** Adds any missing demo experiments; the user's own are left alone. */
export function loadDemoExperiments(store: KeyValueStore = localStorage): void {
  const all = loadExperiments(store)
  const missing = DEMO_EXPERIMENTS.filter((demo) => !all.some((e) => e.id === demo.id))
  write([...all, ...missing], store)
  store.setItem(SEEDED_KEY, 'true')
}

export function removeDemoExperiments(store: KeyValueStore = localStorage): void {
  write(loadExperiments(store).filter((e) => !e.isSample), store)
}

/** Brings saved demo copies up to date with the current demo content. */
function refreshDemoExperiments(store: KeyValueStore): void {
  const all = loadExperiments(store)
  const latest = all.map((e) => (e.isSample && DEMO_EXPERIMENTS.find((demo) => demo.id === e.id)) || e)
  if (latest.some((e, i) => e !== all[i])) write(latest, store)
}

/** Run once when the app starts. Removed demos stay removed. */
export function prepareDemoExperiments(store: KeyValueStore = localStorage): void {
  if (store.getItem(SEEDED_KEY) === null) loadDemoExperiments(store)
  else refreshDemoExperiments(store)
}
