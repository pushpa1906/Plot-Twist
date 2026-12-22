export const VARIANTS = {
  primary: 'bg-cobalt text-white border-cobalt',
  outline: 'bg-white text-cobalt border-cobalt',
  'outline-neutral': 'bg-paper text-charcoal border-border-soft',
  'soft-ai': 'bg-cobalt-tint text-cobalt border-cobalt-tint',
  dark: 'bg-charcoal text-white border-charcoal',
}

export function buttonClasses(variant: keyof typeof VARIANTS = 'primary', shape: 'pill' | 'rounded' = 'rounded') {
  return `inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 border px-6 font-semibold transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50 ${shape === 'pill' ? 'rounded-full' : 'rounded-input'} ${VARIANTS[variant]}`
}
