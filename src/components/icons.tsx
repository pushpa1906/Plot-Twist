import type { ReactNode, SVGProps } from 'react'

/** Decorative 24×24 line icons. Color follows the text color. */
function Icon({ children, ...props }: SVGProps<SVGSVGElement> & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  )
}

type IconProps = SVGProps<SVGSVGElement>

export const BookIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M12 6c-2-1.5-5-2-9-1.5v14c4-.5 7 0 9 1.5 2-1.500 5-2 9-1.500v-14c-4-.5-7 0-9 1.500z" />
    <path d="M12 6v14" />
  </Icon>
)

export const PlusCircleIcon = (props: IconProps) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M12 7.500v9M7.500 12h9" />
  </Icon>
)

export const EyeIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M10 4.5q2-1.8 4 0l7 6q1.6 1.5 0 3l-7 6q-2 1.8-4 0l-7-6q-1.6-1.5 0-3z" />
    <ellipse cx="12" cy="12" rx="2.5" ry="3.25" />
  </Icon>
)

export const ChartIcon = (props: IconProps) => (
  <Icon {...props}>
    <rect x="3" y="2.500" width="4" height="19" rx="1" />
    <rect x="11" y="14" width="4" height="7.500" rx="1" />
    <rect x="18" y="8" width="4" height="13.500" rx="1" />
  </Icon>
)

export const PencilIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M4 20l1-4.500L16.500 4a2.100 2.100 0 013 3L8 18.500 4 20zM14.500 6l3.500 3.500" />
  </Icon>
)

export const PlayCircleIcon = (props: IconProps) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M10 8.500l5.500 3.500-5.500 3.500z" />
  </Icon>
)

export const CheckCircleIcon = (props: IconProps) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M7.500 12.500l3 3 6-6.500" />
  </Icon>
)

export const PauseCircleIcon = (props: IconProps) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M10 8.500v7M14 8.500v7" />
  </Icon>
)

export const CloseIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M5 5l14 14M19 5L5 19" />
  </Icon>
)

export const SparkleIcon = (props: IconProps) => (
  <Icon fill="currentColor" stroke="none" {...props}>
    <path d="M10 4l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM18.500 2l.8 2.7 2.700.8-2.700.8-.8 2.700-.8-2.700-2.700-.8 2.700-.8z" />
  </Icon>
)

export const SearchIcon = (props: IconProps) => (
  <Icon {...props}>
    <circle cx="11" cy="11" r="7.5" />
    <path d="M16.5 16.5L21 21" />
  </Icon>
)

export const ChevronDownIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M5 9l7 7 7-7" />
  </Icon>
)

export const PlusIcon = (props: IconProps) => (
  <Icon strokeWidth="2.5" {...props}>
    <path d="M12 5v14M5 12h14" />
  </Icon>
)

export const ArrowRightIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M3 12h18M13 4l8 8-8 8" />
  </Icon>
)

export const MoreIcon = (props: IconProps) => (
  <Icon fill="currentColor" stroke="none" {...props}>
    <circle cx="5" cy="12" r="2.2" />
    <circle cx="12" cy="12" r="2.2" />
    <circle cx="19" cy="12" r="2.2" />
  </Icon>
)

export const CheckIcon = (props: IconProps) => (
  <Icon strokeWidth="2.25" {...props}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </Icon>
)

export const TypeIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M5 7V4.5h14V7M12 4.5v15M9 19.5h6" />
  </Icon>
)

export const CursorIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M5 6l14 5-6 2-3 6z" />
  </Icon>
)

export const PaletteIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M12 3a9 9 0 100 18c1.5 0 2-1 1.5-2.2-.6-1.400.2-2.800 1.800-2.800H18a3 3 0 003-3c0-5.500-4-10-9-10z" />
    <path d="M7.500 12h.01M9.500 8h.01M14 7.500h.01M17 11h.01" strokeWidth="2.5" />
  </Icon>
)

export const ExpandIcon = (props: IconProps) => (
  <Icon strokeWidth="2.25" {...props}>
    <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5M4 4l5 5M20 4l-5 5M20 20l-5-5M4 20l5-5" />
  </Icon>
)

export const InfoIcon = (props: IconProps) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M12 11v5M12 7.800h.01" />
  </Icon>
)

export const TrendingUpIcon = (props: IconProps) => (
  <Icon strokeWidth="2.25" {...props}>
    <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />
  </Icon>
)

export const BulbIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M9 16.5c0-2-3-3.500-3-7a6 6 0 0112 0c0 3.500-3 5-3 7zM9.500 19.500h5M10.500 22h3" />
  </Icon>
)

export const TargetIcon = (props: IconProps) => (
  <Icon strokeWidth="2.25" {...props}>
    <circle cx="12" cy="12" r="9.5" />
    <circle cx="12" cy="12" r="3.5" />
  </Icon>
)

export const SignalIcon = (props: IconProps) => (
  <Icon fill="currentColor" stroke="none" {...props}>
    <path d="M3 9h3v12H3zM8 3h3v18H8zM13 7h3v14h-3zM18 14h3v7h-3z" />
  </Icon>
)

export const CopyIcon = (props: IconProps) => (
  <Icon {...props}>
    <rect x="5" y="7" width="11" height="14" rx="2" />
    <path d="M9 7V5a2 2 0 012-2h4l4 4v8a2 2 0 01-2 2h-1" />
  </Icon>
)

export const RefreshIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M19 9a7.5 7.5 0 00-13.500-1M5 15a7.500 7.500 0 0013.500 1M5 3.500V8h4.500M19 20.500V16h-4.500" />
  </Icon>
)

export const LayoutIcon = (props: IconProps) => (
  <Icon {...props}>
    <rect x="4" y="4" width="16" height="6" rx="1" />
    <rect x="4" y="14" width="6" height="6" rx="1" />
    <rect x="14" y="14" width="6" height="6" rx="1" />
  </Icon>
)

export const AccessibilityIcon = (props: IconProps) => (
  <Icon {...props}>
    <circle cx="15" cy="4.5" r="1.5" />
    <path d="M9 8h5l-1 6h5l2 5" />
    <path d="M9 12a5 5 0 1 0 6 6.500" />
  </Icon>
)
