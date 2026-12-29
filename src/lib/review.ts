// Shared by the browser and the API function (see the ".js" note in suggestions.ts).
import { sameText } from './suggestions.js'

export const REVIEW_LIMITS = { name: 100, description: 500, option: 200, tip: 220, avoid: 6, round: 50 }

/** The preview page's background: ivory on desktop, paper inside the phone frame (see LandingPreview). */
export const PAGE_COLORS = { desktop: '#F5F0E7', mobile: '#FFFCF7' }

/** Sizes in px, measured from the preview on screen */
export interface PreviewLayout {
  pageWidth: number
  headlineFontSize: number
  headlineFontWeight: number
  subtitleFontSize: number
  buttonFontSize: number
  buttonWidth: number
  buttonHeight: number
}

const LAYOUT_KEYS = [
  'pageWidth',
  'headlineFontSize',
  'headlineFontWeight',
  'subtitleFontSize',
  'buttonFontSize',
  'buttonWidth',
  'buttonHeight',
] as const

/** All the measurements as sensible whole numbers, or nothing. */
function parseLayout(value: unknown): PreviewLayout | undefined {
  if (typeof value !== 'object' || value === null) return undefined
  const data = value as Record<string, unknown>
  const layout = {} as PreviewLayout
  for (const key of LAYOUT_KEYS) {
    const size = data[key]
    if (typeof size !== 'number' || !(size > 0 && size <= 10_000)) return undefined
    layout[key] = Math.round(size)
  }
  return layout
}

export interface ReviewRequest {
  layout?: PreviewLayout
  headline: string
  cta: string
  color: string
  device: 'desktop' | 'mobile'
  name: string
  description: string
  /** Tips already shown, so Review Again brings new ones */
  avoid: string[]
  /** 0 for the first request, then one more per Review Again */
  round: number
}

export interface ReviewTips {
  visualHierarchy: string
  ctaClarity: string
}

function text(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

/** Trims and shortens everything the user sent. Returns null if it is not a review request. */
export function parseReviewRequest(body: unknown): ReviewRequest | null {
  if (typeof body !== 'object' || body === null) return null
  const data = body as Record<string, unknown>
  const headline = text(data.headline, REVIEW_LIMITS.option)
  const cta = text(data.cta, REVIEW_LIMITS.option)
  const color = text(data.color, 7)
  const device = data.device === 'desktop' || data.device === 'mobile' ? data.device : null
  if (!headline || !cta || !/^#([0-9a-f]{3}){1,2}$/i.test(color) || !device) return null
  const round = Number.isInteger(data.round) ? (data.round as number) : 0
  return {
    headline,
    cta,
    color,
    device,
    layout: parseLayout(data.layout),
    name: text(data.name, REVIEW_LIMITS.name),
    description: text(data.description, REVIEW_LIMITS.description),
    avoid: Array.isArray(data.avoid)
      ? data.avoid.map((item) => text(item, REVIEW_LIMITS.tip)).filter(Boolean).slice(-REVIEW_LIMITS.avoid)
      : [],
    round: Math.min(Math.max(round, 0), REVIEW_LIMITS.round),
  }
}

/** Two short, plain, new tips, or null. */
export function validateReview(value: unknown, taken: readonly string[] = []): ReviewTips | null {
  if (typeof value !== 'object' || value === null) return null
  const data = value as Record<string, unknown>
  const clean = (item: unknown) => {
    const tip = typeof item === 'string' ? item.trim() : ''
    const usable = tip && tip.length <= REVIEW_LIMITS.tip && !/[\r\n<>]/.test(tip)
    return usable && !taken.some((other) => sameText(other, tip)) ? tip : null
  }
  const visualHierarchy = clean(data.visualHierarchy)
  const ctaClarity = clean(data.ctaClarity)
  return visualHierarchy && ctaClarity ? { visualHierarchy, ctaClarity } : null
}
