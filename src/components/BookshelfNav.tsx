import { NavLink } from 'react-router'
import { BookIcon, ChartIcon, EyeIcon, PlusCircleIcon } from './icons.tsx'

const BOOKS = [
  { to: '/', label: 'Explore', Icon: BookIcon, cover: 'bg-butter', spine: 'border-butter-spine', line: 'bg-butter-spine' },
  { to: '/create', label: 'Create', Icon: PlusCircleIcon, cover: 'bg-tomato', spine: 'border-tomato-spine', line: 'bg-tomato-spine' },
  { to: '/preview', label: 'Preview', Icon: EyeIcon, cover: 'bg-periwinkle', spine: 'border-periwinkle-spine', line: 'bg-periwinkle-spine' },
  { to: '/insights', label: 'Insights', Icon: ChartIcon, cover: 'bg-sage', spine: 'border-sage-spine', line: 'bg-sage-spine' },
]

export default function BookshelfNav() {
  return (
    <nav aria-label="Main" className="w-fit">
      <ul className="flex items-end justify-center gap-2 px-3 sm:gap-[18px]">
        {BOOKS.map(({ to, label, Icon, cover, spine, line }) => (
          <li key={to} className="w-14 sm:w-[74px]">
            <NavLink to={to} end={to === '/'} className="group flex flex-col items-center gap-2">
              {({ isActive }) => (
                <>
                  {/* Hidden from screen readers: aria-current already says which page this is */}
                  <span
                    aria-hidden="true"
                    className={`flex h-5 items-center rounded-full bg-cobalt px-2 text-[0.6875rem] font-semibold text-white uppercase sm:px-3.5 ${isActive ? '' : 'invisible'}`}
                  >
                    Active
                  </span>
                  <span
                    className={`flex h-[73px] w-full flex-col items-center justify-center gap-1 rounded-r-[3px] border-l-[6px] shadow-book transition-transform group-hover:-translate-y-0.5 sm:h-[82px] ${cover} ${spine}`}
                  >
                    <Icon width="22" height="22" />
                    <span className="text-xs font-semibold">{label}</span>
                    <span className={`h-0.5 w-3/5 ${line}`} />
                  </span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="h-1.5 rounded-sm border-b-2 border-shelf-edge bg-shelf shadow-book" />
    </nav>
  )
}
