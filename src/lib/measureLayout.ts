import type { PreviewLayout } from './review.ts'

/** Reads the real sizes of the landing page inside `preview` (see the data-part marks). */
export function measureLayout(preview: HTMLElement | null): PreviewLayout | undefined {
  const find = (part: string) => preview?.querySelector<HTMLElement>(`[data-part="${part}"]`)
  const page = find('page')
  const headline = find('headline')
  const subtitle = find('subtitle')
  const button = find('cta')
  if (!page || !headline || !subtitle || !button) return undefined
  const px = (element: HTMLElement, property: 'fontSize' | 'fontWeight') =>
    parseFloat(getComputedStyle(element)[property])
  return {
    pageWidth: page.offsetWidth,
    headlineFontSize: px(headline, 'fontSize'),
    headlineFontWeight: px(headline, 'fontWeight'),
    subtitleFontSize: px(subtitle, 'fontSize'),
    buttonFontSize: px(button, 'fontSize'),
    buttonWidth: button.offsetWidth,
    buttonHeight: button.offsetHeight,
  }
}
