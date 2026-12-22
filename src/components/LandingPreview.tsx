import type { Variant } from '../types.ts'
import BookishBunnyLanding from './BookishBunnyLanding.tsx'

export type Device = 'desktop' | 'mobile'

interface LandingPreviewProps {
  variant: Variant
  device: Device
  className?: string
}

/** The landing page at full width, or inside a phone-width frame. */
export default function LandingPreview({ variant, device, className = '' }: LandingPreviewProps) {
  const landing = <BookishBunnyLanding headline={variant.headline} cta={variant.cta} color={variant.color} />
  return (
    <div className={`min-h-[26rem] rounded-input border border-border-soft bg-ivory ${className}`}>
      {device === 'desktop' ? (
        landing
      ) : (
        <div className="px-2 py-3">
          <div className="mx-auto min-h-[24rem] max-w-[320px] rounded-card border border-border-soft bg-paper">
            {landing}
          </div>
        </div>
      )}
    </div>
  )
}
