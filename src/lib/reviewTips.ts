import type { ReviewRequest, ReviewTips } from './review.js'

const VAGUE_CTAS = ['click here', 'click', 'here', 'submit', 'send', 'go', 'ok', 'continue', 'next', 'learn more', 'read more']

/** Simple rules used when the AI is not available. */
export function fallbackTips({ headline, cta, device }: Pick<ReviewRequest, 'headline' | 'cta' | 'device'>): ReviewTips {
  const length = headline.trim().length
  const long = device === 'mobile' ? 40 : 60
  const words = cta.trim().replace(/[.!→]+$/, '').trim()

  let visualHierarchy = `At ${length} characters the headline is a comfortable length. Keep it clearly larger than the supporting text.`
  if (length > long) {
    visualHierarchy = `The headline is ${length} characters. Try under ${long} on ${device} so it can be read at a glance.`
  } else if (length < 20) {
    visualHierarchy = `The headline is only ${length} characters. Check that it says what visitors will get.`
  }

  let ctaClarity = `Check that “${words}” tells visitors what happens after they click.`
  if (VAGUE_CTAS.includes(words.toLowerCase())) {
    ctaClarity = `“${words}” is vague. Say what visitors get, for example “Find My Next Read”.`
  } else if (!/\s/.test(words)) {
    ctaClarity = `“${words}” is a single word. Adding what it applies to, such as books, makes it more specific.`
  }

  return { visualHierarchy, ctaClarity }
}
