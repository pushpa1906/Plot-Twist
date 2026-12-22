import type { ExperimentOptions, Variant } from '../types.ts'

/** 1 -> "01". Shown as "Variant 01" in lists and "V01" in charts and tables. */
export function formatVariantNumber(number: number): string {
  return String(number).padStart(2, '0')
}

/** Every headline x CTA x color mix. Color changes fastest, then headline, then CTA. */
export function generateVariants(experimentId: string, options: ExperimentOptions): Variant[] {
  const variants: Variant[] = []
  for (const cta of options.ctas) {
    for (const headline of options.headlines) {
      for (const color of options.colors) {
        const number = variants.length + 1
        variants.push({ id: `${experimentId}-${number}`, experimentId, number, headline, cta, color })
      }
    }
  }
  return variants
}
