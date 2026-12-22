import { describe, expect, it } from 'vitest'
import { buildExperiment, isValid, normalizeHex, summaryCounts, validateBuilder, type BuilderInput } from './builder.ts'

const valid: BuilderInput = {
  name: ' Summer ',
  description: ' ',
  headlines: ['One ', 'Two'],
  ctas: ['Go'],
  colors: ['#3155A4', '#abc'],
}

describe('normalizeHex', () => {
  it('accepts 3 and 6 digit codes and rejects the rest', () => {
    expect(normalizeHex(' #3155A4 ')).toBe('#3155a4')
    expect(normalizeHex('#abc')).toBe('#aabbcc')
    for (const bad of ['3155a4', '#12', '#12345', '#ggg', '']) expect(normalizeHex(bad)).toBeNull()
  })
})

describe('validateBuilder', () => {
  it('passes a complete form', () => {
    expect(isValid(validateBuilder(valid))).toBe(true)
  })

  it('flags a missing name, empty rows, repeats and bad colors on the right row', () => {
    const errors = validateBuilder({
      ...valid,
      name: '  ',
      headlines: ['Same', ' same '],
      ctas: [''],
      colors: ['#abc', '#AABBCC', 'blue'],
    })
    expect(errors.name).toBeDefined()
    expect(errors.headlines.map(Boolean)).toEqual([false, true])
    expect(errors.ctas.map(Boolean)).toEqual([true])
    expect(errors.colors.map(Boolean)).toEqual([false, true, true])
  })
})

describe('summaryCounts', () => {
  it('counts filled rows, at least 1', () => {
    expect(summaryCounts({ headlines: [''], ctas: ['a', '', 'b'], colors: ['#3155A4', '#12'] })).toEqual({
      headlines: 1,
      ctas: 2,
      colors: 1,
    })
  })
})

describe('buildExperiment', () => {
  it('makes a trimmed draft', () => {
    const experiment = buildExperiment(valid, 'x', new Date('2026-01-01T00:00:00Z'))
    expect(experiment).toEqual({
      id: 'x',
      name: 'Summer',
      status: 'draft',
      createdAt: '2026-01-01T00:00:00.000Z',
      isSample: false,
      options: { headlines: ['One', 'Two'], ctas: ['Go'], colors: ['#3155a4', '#aabbcc'] },
    })
  })
})
