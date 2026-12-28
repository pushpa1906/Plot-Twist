import { sameText, SUGGESTION_COUNT, type SuggestionTab } from './suggestions.js'

/** Hand-written ideas, used when the AI is not available. */
export const SAMPLE_SUGGESTIONS: Record<SuggestionTab, readonly string[]> = {
  headlines: [
    'Discover a story worth staying up for',
    'Your next favorite book is waiting',
    'Turn the page to something new',
    'A new adventure, delivered monthly',
    'Stories picked for curious readers',
    'Make room on your shelf',
    'Unwrap your next great read',
    'Less scrolling, more chapters',
    'Good books, right to your door',
  ],
  ctas: [
    'Find My Next Read',
    'Start My Book Box',
    'Explore Books',
    'Pick My Stories',
    'Open the First Chapter',
    'Join the Book Club',
    'Get My First Box',
    'Start Reading',
    'See This Month’s Box',
  ],
  colors: ['#7F1D1D', '#166534', '#1E3A8A', '#FBBF24', '#6B21A8', '#0F766E', '#E46D52', '#A7A5D6', '#F2C96B'],
}

/** Three ideas not already in the list. Each round moves on to the next three. */
export function pickSamples(tab: SuggestionTab, existing: readonly string[], round: number): string[] {
  const fresh = SAMPLE_SUGGESTIONS[tab].filter((idea) => !existing.some((value) => sameText(value, idea)))
  return Array.from({ length: SUGGESTION_COUNT }, (_, i) => fresh[(round * SUGGESTION_COUNT + i) % fresh.length])
}
