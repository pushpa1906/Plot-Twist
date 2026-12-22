import BookshelfNav from './BookshelfNav.tsx'
import Logo from './Logo.tsx'
import PageContainer from './PageContainer.tsx'

export default function Header() {
  return (
    // The background spans the window; the content lines up with the page below.
    <header className="bg-paper">
      {/* On wide screens the shelf starts 625px into the 1440px Figma frame: 42.75% of the column. */}
      <PageContainer
        as="div"
        className="flex flex-col items-center gap-2 pt-4 pb-3 lg:flex-row lg:gap-8 xl:grid xl:min-h-[195px] xl:grid-cols-[42.75%_auto] xl:items-start xl:gap-0 xl:pt-[18px]"
      >
        <div className="xl:self-center">
          <Logo />
        </div>
        <div className="flex w-full justify-center xl:justify-start">
          <BookshelfNav />
        </div>
      </PageContainer>
    </header>
  )
}
