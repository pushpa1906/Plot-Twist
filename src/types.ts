export type ExperimentStatus = 'draft' | 'running' | 'completed' | 'paused'

export interface ExperimentOptions {
  headlines: string[]
  ctas: string[]
  /** Hex colors, e.g. "#7c2d12" */
  colors: string[]
}

export interface Experiment {
  id: string
  name: string
  description?: string
  status: ExperimentStatus
  /** ISO date string */
  createdAt: string
  /** True for the built-in demo experiments */
  isSample: boolean
  options: ExperimentOptions
}

export interface Variant {
  id: string
  experimentId: string
  /** Short label: A, B, C... */
  label: string
  headline: string
  cta: string
  color: string
}
