import { contrastRatio, readableTextColor } from './contrast.ts'

/** WCAG AA for normal-size text */
export const TEXT_MINIMUM = 4.5
/** The usual minimum for shapes. Advice here: WCAG does not require it for a button with a text label. */
export const BUTTON_MINIMUM = 3

/** One decimal, but never rounded up to a minimum it does not reach. */
export function formatRatio(ratio: number, minimum: number): string {
  const short = ratio.toFixed(1)
  const misleading = ratio < minimum && Number(short) >= minimum
  return `${misleading ? (Math.floor(ratio * 100) / 100).toFixed(2) : short}:1`
}

export function checkAccessibility(color: string, pageColor: string) {
  const textColor = readableTextColor(color)
  const textRatio = contrastRatio(color, textColor)
  const buttonRatio = contrastRatio(color, pageColor)
  return {
    textColorName: textColor === '#ffffff' ? 'White' : 'Black',
    textRatio: formatRatio(textRatio, TEXT_MINIMUM),
    textPasses: textRatio >= TEXT_MINIMUM,
    buttonRatio: formatRatio(buttonRatio, BUTTON_MINIMUM),
    buttonStandsOut: buttonRatio >= BUTTON_MINIMUM,
  }
}
