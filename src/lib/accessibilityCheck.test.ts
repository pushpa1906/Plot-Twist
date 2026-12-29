import { describe, expect, it } from 'vitest'
import { checkAccessibility, formatRatio } from './accessibilityCheck.ts'

const IVORY = '#F5F0E7'

describe('accessibility card', () => {
  it('says which text color was picked and its ratio', () => {
    expect(checkAccessibility('#3155A4', IVORY)).toMatchObject({
      textColorName: 'White',
      textRatio: '7.1:1',
      textPasses: true,
      buttonStandsOut: true,
    })
    expect(checkAccessibility('#F2C96B', IVORY).textColorName).toBe('Black')
  })

  it('advises when the button blends into the page', () => {
    expect(checkAccessibility('#F2C96B', IVORY)).toMatchObject({ textPasses: true, buttonStandsOut: false })
  })

  it('never rounds a ratio up to the minimum', () => {
    expect(formatRatio(2.96, 3)).toBe('2.96:1')
    expect(formatRatio(2.999, 3)).toBe('2.99:1')
    expect(formatRatio(7.08, 4.5)).toBe('7.1:1')
  })
})
