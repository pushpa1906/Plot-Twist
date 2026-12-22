import type { ComponentProps } from 'react'
import { buttonClasses, type VARIANTS } from './buttonClasses.ts'
import { SparkleIcon } from './icons.tsx'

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
      className={`${buttonClasses(variant, shape)} ${className}`}
      {...props}
    >
      {variant === 'soft-ai' && <SparkleIcon className="text-gold" />}
      {children}
    </button>
  )
}
