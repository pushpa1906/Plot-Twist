import type { Experiment, Variant } from '../types.ts'
import { BRAND_COLORS } from './brandColors.ts'
import { formatVariantNumber, generateVariants } from './combinations.ts'

export const VIEWS_PER_VARIANT = 100
/** Top of the chart's y-axis. Simulated rates never go above it. */
export const CHART_MAX_RATE = 0.3

// Clicks for V01–V12, from SPEC.md
const FALL_ID = 'demo-fall'
const FALL_CLICKS = [12, 25, 18, 17, 21, 16, 14, 19, 15, 20, 13, 26]

export interface VariantResult {
  variant: Variant
  views: number
  clicks: number
  rate: number
  /** True for every variation that shares the highest rate */
  isTop: boolean
}

export interface Totals {
  views: number
  clicks: number
  rate: number
}

/** FNV-1a: turns the experiment id into a number to seed with. */
function hash(text: string): number {
  let value = 2166136261
  for (const char of text) value = Math.imul(value ^ char.charCodeAt(0), 16777619)
  return value >>> 0
}

/** Mulberry32: the same seed always gives the same numbers, so reloads don't change them. */
function seededRandom(seed: number): () => number {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Simulated views and clicks for every variation of an experiment. */
export function getDemoResults(experiment: Experiment): VariantResult[] {
  const variants = generateVariants(experiment.id, experiment.options)
  const useFallData = experiment.id === FALL_ID && variants.length === FALL_CLICKS.length
  const random = seededRandom(hash(experiment.id))
  // 10 to 28 clicks per 100 views
  const clicks = variants.map((_, i) => (useFallData ? FALL_CLICKS[i] : 10 + Math.floor(random() * 19)))
  const most = Math.max(...clicks)
  return variants.map((variant, i) => ({
    variant,
    views: VIEWS_PER_VARIANT,
    clicks: clicks[i],
    rate: clicks[i] / VIEWS_PER_VARIANT,
    isTop: clicks[i] === most,
  }))
}

export function getTotals(results: readonly VariantResult[]): Totals {
  const views = results.reduce((sum, r) => sum + r.views, 0)
  const clicks = results.reduce((sum, r) => sum + r.clicks, 0)
  return { views, clicks, rate: views === 0 ? 0 : clicks / views }
}

/** 0.12 -> "12%", or "18.0%" with one decimal */
export function formatRate(rate: number, decimals = 0): string {
  return `${(rate * 100).toFixed(decimals)}%`
}

export function formatCount(count: number): string {
  return count.toLocaleString('en-US')
}

/** Brand name of an accent color, or the hex code for any other color. */
export function colorName(hex: string): string {
  return BRAND_COLORS.find((c) => c.hex === hex.toLowerCase())?.name ?? hex
}

/** ["V03"] -> "V03", ["03", "07", "09"] -> "03, 07 and 09" */
function joinList(items: string[]): string {
  return items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`
}

export function describeFootnote(results: readonly VariantResult[]): string {
  const top = results.filter((r) => r.isTop).map((r) => `V${formatVariantNumber(r.variant.number)}`)
  return `All results are fictional. ${joinList(top)} ${top.length === 1 ? 'has' : 'have'} the highest simulated click rate, not a statistically verified winning variation.`
}

export function describeChart(results: readonly VariantResult[]): string {
  const rates = results.map((r) => r.rate)
  const top = results.filter((r) => r.isTop).map((r) => `V${formatVariantNumber(r.variant.number)}`)
  return `Bar chart of CTA click rate for ${results.length} variations. Rates range from ${formatRate(Math.min(...rates))} to ${formatRate(Math.max(...rates))}. Highest: ${joinList(top)}. The All Variations table lists every value.`
}

export interface InsightsSummary {
  topPerformer: string
  observation: string
  nextStep: string
}

/** Rule-based text for the "Demo Analysis" card. No AI involved. */
export function summarizeResults(results: readonly VariantResult[]): InsightsSummary | null {
  const top = results.filter((r) => r.isTop)
  const first = top[0]
  if (!first) return null
  const numbers = top.map((r) => formatVariantNumber(r.variant.number))
  const { headline, cta, color } = first.variant
  const performance = `${formatRate(first.rate)}, with ${first.clicks} clicks from ${first.views} views`
  const combination = `Variation ${numbers[0]} combines the headline “${headline}” with the CTA “${cta}” and a ${colorName(color).toLowerCase()} accent.`

  return {
    topPerformer:
      top.length === 1
        ? `Variation ${numbers[0]} recorded the highest click-through rate at ${performance}.`
        : `Variations ${joinList(numbers)} tied for the highest click-through rate at ${performance} each.`,
    observation:
      top.length === 1 ? combination : `${combination} It shares the top rate, so no single combination stands out.`,
    nextStep:
      'Continue testing with more visitors before selecting a winner. The current sample is too small to establish a statistically reliable result.',
  }
}
