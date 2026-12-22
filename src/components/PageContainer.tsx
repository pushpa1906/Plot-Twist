import type { ReactNode } from 'react'

interface PageContainerProps {
  children: ReactNode
  as?: 'main' | 'div'
  className?: string
}

/**
 * Centered column shared by the header and every page: at most 1312px of content
 * (the 1440px Figma frame, `90rem`, minus 64px on each side).
 */
export default function PageContainer({ children, as: Element = 'main', className = '' }: PageContainerProps) {
  return <Element className={`mx-auto w-full max-w-[90rem] px-4 sm:px-8 lg:px-16 ${className}`}>{children}</Element>
}
