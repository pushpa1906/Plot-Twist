import { Link } from 'react-router'
import { buttonClasses } from './buttonClasses.ts'
import Button from './Button.tsx'
import { BookIcon, PlusIcon } from './icons.tsx'

export default function EmptyShelf({ onLoadDemo }: { onLoadDemo: () => void }) {
  return (
    <div className="mx-auto mt-8 flex max-w-[68.5rem] flex-col items-center rounded-3xl bg-white px-6 py-12 text-center sm:mt-20 sm:py-16">
      <div className="flex size-[7.625rem] items-center justify-center rounded-full bg-gold-tint">
        <BookIcon width="68" height="68" strokeWidth="1.25" className="text-gold" />
      </div>
      <h2 className="mt-11 font-serif text-[1.625rem] leading-snug">Your shelf is waiting for its first story.</h2>
      <p className="mt-6 text-[1.1875rem] font-semibold text-text-secondary">
        Create your first experiment to start exploring different headlines, buttons, and colors.
      </p>
      <Link to="/create" className={`${buttonClasses()} mt-12 min-h-[3.625rem] gap-4 text-[1.1875rem]`}>
        <PlusIcon />
        Create First Experiment
      </Link>
      <Button variant="outline" className="mt-4" onClick={onLoadDemo}>
        Load demo experiments
      </Button>
    </div>
  )
}
