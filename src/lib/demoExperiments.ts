import type { Experiment, ExperimentOptions, ExperimentStatus } from '../types.ts'

// Accent colors from design/tokens.md
const COBALT = '#3155a4'
const TOMATO = '#e46d52'
const SAGE = '#849c82'

function demo(
  season: string,
  status: ExperimentStatus,
  createdAt: string,
  options: ExperimentOptions,
): Experiment {
  return {
    id: `demo-${season.toLowerCase()}`,
    name: `Bookish Bunny — ${season} Campaign`,
    status,
    createdAt,
    isSample: true,
    options,
  }
}

/** Sample content, newest first. */
export const DEMO_EXPERIMENTS: readonly Experiment[] = [
  // 2 x 2 x 3 = 12
  demo('Fall', 'draft', '2026-04-04T00:00:00.000Z', {
    headlines: ['Discover a story worth staying up for', 'Your next favorite book is waiting'],
    ctas: ['Start Reading', 'Find My Next Book'],
    colors: [COBALT, TOMATO, SAGE],
  }),
  // 2 x 2 x 2 = 8
  demo('Holiday', 'running', '2026-03-03T00:00:00.000Z', {
    headlines: ['Give the gift of a great story', 'Wrap up a new chapter'],
    ctas: ['Send a Gift Box', 'Shop Gift Plans'],
    colors: [TOMATO, COBALT],
  }),
  // 3 x 1 x 2 = 6
  demo('Winter', 'completed', '2026-02-02T00:00:00.000Z', {
    headlines: ['Cozy up with your next read', 'Long nights, good books', 'Turn the page to something new'],
    ctas: ['Start My Box'],
    colors: [COBALT, SAGE],
  }),
  // 3 x 1 x 3 = 9
  demo('Spring', 'paused', '2026-01-01T00:00:00.000Z', {
    headlines: ['Fresh stories for a new season', 'Let your reading bloom', 'A new favorite every month'],
    ctas: ['Join the Club'],
    colors: [SAGE, TOMATO, COBALT],
  }),
]
