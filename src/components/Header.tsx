import BookshelfNav from './BookshelfNav.tsx'
import Logo from './Logo.tsx'
import PageContainer from './PageContainer.tsx'

export default function Header() {
  return (
    // The background spans the window; the content lines up with the page below.
    <header className="bg-paper">
      {/* On wide screens the shelf stays centered where the Figma frame has it, 884px of 1440px. */}
      <PageContainer
        as="div"
        className="flex flex-col items-center gap-1 py-2 lg:flex-row lg:gap-8 xl:grid xl:grid-cols-[48%_auto] xl:items-center xl:gap-0"
      >
        <div>
          <Logo />
        </div>
        <div className="flex w-full justify-center xl:justify-start">
          <BookshelfNav />
        </div>
      </PageContainer>
    </header>
  )
}
