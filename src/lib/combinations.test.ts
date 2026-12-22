import { describe, expect, it } from 'vitest'
import { formatVariantNumber, generateVariants } from './combinations.ts'

const opts = (h: number, c: number, col: number) => ({
  headlines: Array.from({ length: h }, (_, i) => `Headline ${i + 1}`),
  ctas: Array.from({ length: c }, (_, i) => `Button ${i + 1}`),
  colors: Array.from({ length: col }, (_, i) => `#00000${i}`),
})

describe('formatVariantNumber', () => {
  it('always has at least two digits', () => {
    expect(formatVariantNumber(1)).toBe('01')
    expect(formatVariantNumber(12)).toBe('12')
  })
})

describe('generateVariants', () => {
  it('makes 8 variants for 2 x 2 x 2', () => {
    expect(generateVariants('t1', opts(2, 2, 2))).toHaveLength(8)
  })

  it('makes 1 variant for 1 x 1 x 1', () => {
    const variants = generateVariants('t1', opts(1, 1, 1))
    expect(variants).toHaveLength(1)
    expect(variants[0]?.number).toBe(1)
  })

  it('makes 64 variants for 4 x 4 x 4 with numbers up to 64', () => {
    const variants = generateVariants('t1', opts(4, 4, 4))
    expect(variants).toHaveLength(64)
    expect(variants[63]?.number).toBe(64)
  })

  it('numbers in order and gives every variant a unique id', () => {
    const variants = generateVariants('t1', opts(2, 2, 2))
    expect(variants.map((v) => v.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8])
    expect(new Set(variants.map((v) => v.id)).size).toBe(8)
    expect(variants.every((v) => v.experimentId === 't1')).toBe(true)
  })

  it('changes color fastest, then headline, then CTA', () => {
    const variants = generateVariants('t1', opts(2, 2, 3))
    const mix = (n: number) => {
      const v = variants[n - 1]
      return [v?.headline, v?.cta, v?.color]
    }
    expect(mix(1)).toEqual(['Headline 1', 'Button 1', '#000000'])
    expect(mix(2)).toEqual(['Headline 1', 'Button 1', '#000001'])
    expect(mix(4)).toEqual(['Headline 2', 'Button 1', '#000000'])
    expect(mix(7)).toEqual(['Headline 1', 'Button 2', '#000000'])
    expect(mix(12)).toEqual(['Headline 2', 'Button 2', '#000002'])
  })

  it('covers every unique mix exactly once', () => {
    const variants = generateVariants('t1', opts(2, 3, 2))
    const mixes = new Set(variants.map((v) => `${v.headline}|${v.cta}|${v.color}`))
    expect(mixes.size).toBe(12)
  })

  it('is stable: same input gives the same output', () => {
    expect(generateVariants('t1', opts(2, 2, 2))).toEqual(generateVariants('t1', opts(2, 2, 2)))
  })
})
