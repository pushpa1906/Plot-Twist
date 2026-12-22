import type { ReactNode } from 'react'

/** Side padding shared by every page. 56px on desktop puts titles where the Figma frames do. */
export default function PageContainer({ children }: { children: ReactNode }) {
  return <main className="w-full px-4 py-8 sm:px-8 lg:px-14">{children}</main>
}
