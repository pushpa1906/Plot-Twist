import type { ComponentProps } from 'react'

interface CardProps extends ComponentProps<'div'> {
  tone?: 'white' | 'paper'
}

export default function Card({ tone = 'white', className = '', ...props }: CardProps) {
  return (
    <div
      className={`rounded-card border border-border-soft p-6 shadow-card ${tone === 'paper' ? 'bg-paper' : 'bg-white'} ${className}`}
      {...props}
    />
  )
}
