/** Plot Twist logo (circle version). An image, not a link. Coordinates traced from the design PNG. */
export default function Logo() {
  return (
    <div role="img" aria-label="Plot Twist" className="flex items-center gap-1 sm:gap-2">
      <svg viewBox="358 835 370 359" aria-hidden="true" focusable="false" className="size-17 shrink-0 xl:size-25">
        <ellipse cx="542.5" cy="1014" rx="184.5" ry="179" className="fill-logo-circle" />
        <g fill="none" strokeWidth="13" strokeLinecap="round">
          <path d="M486 926l29 26" className="stroke-cobalt" />
          <path d="M542.5 896v36" className="stroke-tomato" />
          <path d="M604 926l-30 26" className="stroke-sage" />
        </g>
        <g fill="none" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" className="stroke-charcoal">
          <path d="M434 970H411L416 1100C436 1092 460 1090 485 1091C510 1092 535 1095 550 1098C567 1090 590 1087 612 1086C635 1086 655 1093 675 1100V1074L674 1025V966H608C580 968 562 990 550 1014C535 991 510 969 480 966H434V1078C445 1075 465 1075 483 1075C510 1076 532 1085 550 1096C565 1070 585 1066 605 1066C630 1066 652 1068 674 1072" />
          <path d="M550 1014V1096" />
        </g>
      </svg>
      <span aria-hidden="true" className="font-serif text-[1.0625rem] leading-[1.05] font-bold xl:text-[2.125rem] xl:leading-[1.02]">
        Plot
        <br />
        Twist
      </span>
    </div>
  )
}
