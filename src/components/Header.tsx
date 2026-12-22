import BookshelfNav from './BookshelfNav.tsx'
import Logo from './Logo.tsx'

export default function Header() {
  return (
    // On wide screens the shelf starts at 43.4% (625px of the 1440px Figma frame).
    <header className="flex flex-col items-center gap-2 bg-paper px-4 pt-4 pb-3 lg:flex-row lg:gap-8 xl:grid xl:min-h-[195px] xl:grid-cols-[43.4%_auto] xl:items-start xl:gap-0 xl:px-0 xl:pt-[18px]">
      <div className="xl:self-center xl:pl-10">
        <Logo />
      </div>
      <div className="flex w-full justify-center xl:justify-start">
        <BookshelfNav />
      </div>
    </header>
  )
}
