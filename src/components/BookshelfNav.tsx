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
    <nav aria-label="Main" className="w-full max-w-[33rem]">
      <ul className="flex items-end justify-center gap-2 px-3 sm:gap-[26px]">
        {BOOKS.map(({ to, label, Icon, cover, spine, line }) => (
          <li key={to} className="min-w-0 flex-1 sm:w-[106px] sm:flex-none">
            <NavLink to={to} end={to === '/'} className="group flex flex-col items-center gap-[11px]">
              {({ isActive }) => (
                <>
                  {/* Hidden from screen readers: aria-current already says which page this is */}
                  <span
                    aria-hidden="true"
                    className={`flex h-[29px] items-center rounded-full bg-cobalt px-3 text-xs font-semibold text-white uppercase sm:px-5 ${isActive ? '' : 'invisible'}`}
                  >
                    Active
                  </span>
                  <span
                    className={`flex h-[104px] w-full flex-col items-center justify-center gap-1.5 rounded-r-[3px] border-l-8 shadow-book transition-transform group-hover:-translate-y-0.5 sm:h-[117px] ${cover} ${spine}`}
                  >
                    <Icon width="32" height="32" />
                    <span className="text-small font-semibold sm:text-body">{label}</span>
                    <span className={`h-0.5 w-3/5 ${line}`} />
                  </span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="h-[9px] rounded-sm border-b-[3px] border-shelf-edge bg-shelf shadow-book" />
    </nav>
  )
}
