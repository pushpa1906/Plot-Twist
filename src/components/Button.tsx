import type { ComponentProps } from 'react'
import { SparkleIcon } from './icons.tsx'

const VARIANTS = {
  primary: 'bg-cobalt text-white border-cobalt',
  outline: 'bg-white text-cobalt border-cobalt',
  'outline-neutral': 'bg-paper text-charcoal border-border-soft',
  'soft-ai': 'bg-cobalt-tint text-cobalt border-cobalt-tint',
  dark: 'bg-charcoal text-white border-charcoal',
}

interface ButtonProps extends ComponentProps<'button'> {
  variant?: keyof typeof VARIANTS
  /** The design uses fully rounded buttons in modals and 8px corners on screens. */
  shape?: 'pill' | 'rounded'
}

export default function Button({
  variant = 'primary',
  shape = 'rounded',
  type = 'button',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 border px-6 font-semibold transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50 ${shape === 'pill' ? 'rounded-full' : 'rounded-input'} ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {variant === 'soft-ai' && <SparkleIcon className="text-gold" />}
      {children}
    </button>
  )
}
