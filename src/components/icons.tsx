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
