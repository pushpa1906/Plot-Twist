import { readableTextColor } from '../lib/contrast.ts'
import { BookIcon } from './icons.tsx'

interface BookishBunnyLandingProps {
  headline: string
  cta: string
  color: string
}

/**
 * The made-up brand's landing page. Sizes follow the width of the frame around it (container
 * queries), so the same markup serves the desktop, phone and full-screen previews.
 */
export default function BookishBunnyLanding({ headline, cta, color }: BookishBunnyLandingProps) {
  return (
    <div data-part="page" className="@container w-full">
      <div className="px-5 py-6 @lg:px-7 @lg:py-8">
        <div className="flex items-center justify-between gap-3 border-b border-text-secondary pb-4 @lg:pb-6">
          <p className="font-serif text-xl @lg:text-2xl">Bookish Bunny</p>
          <BookIcon width="36" height="36" className="shrink-0 text-cobalt" />
        </div>
        <div className="flex flex-col items-center pt-12 pb-10 text-center @lg:pt-16 @lg:pb-20">
          <p data-part="headline" className="max-w-full text-headline font-bold break-words @lg:text-page">{headline}</p>
          <p data-part="subtitle" className="mt-3 max-w-xs text-small text-text-secondary @lg:max-w-none @lg:text-body">
            Curated stories delivered to your door, one book at a time.
          </p>
          {/* A picture of the button, not a control: there is nowhere for it to go in a preview. */}
          <span
            data-part="cta"
            className="mt-8 inline-flex min-h-11 max-w-full items-center justify-center rounded-input px-8 py-2 text-small font-semibold break-words @lg:mt-12 @lg:min-h-14 @lg:min-w-56 @lg:text-body"
            style={{ backgroundColor: color, color: readableTextColor(color) }}
          >
            {cta}
          </span>
        </div>
      </div>
    </div>
  )
}
