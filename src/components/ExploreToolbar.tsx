import { Link } from 'react-router'
import type { SortOrder, StatusFilter } from '../lib/library.ts'
import { buttonClasses } from './buttonClasses.ts'
import { PlusIcon, SearchIcon } from './icons.tsx'
import Dropdown from './Dropdown.tsx'
import TextInput from './TextInput.tsx'

const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All Statuses' },
  { value: 'draft', label: 'Draft' },
  { value: 'running', label: 'Running' },
  { value: 'completed', label: 'Completed' },
  { value: 'paused', label: 'Paused' },
]

const SORT_OPTIONS: { value: SortOrder; label: string }[] = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'name', label: 'Name A–Z' },
]

const DROPDOWN_SIZE = 'min-w-36 flex-1 lg:w-[11.875rem] lg:flex-none'

interface ExploreToolbarProps {
  search: string
  status: StatusFilter
  sort: SortOrder
  onSearch: (value: string) => void
  onStatus: (value: StatusFilter) => void
  onSort: (value: SortOrder) => void
}

export default function ExploreToolbar({ search, status, sort, onSearch, onStatus, onSort }: ExploreToolbarProps) {
  return (
    <div className="flex flex-wrap gap-3 lg:flex-nowrap xl:gap-8">
      <TextInput
        label="Search experiments"
        hideLabel
        type="search"
        placeholder="Search Experiments…"
        icon={<SearchIcon className="text-text-secondary" />}
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        className="w-full lg:w-auto lg:min-w-0 lg:flex-1"
      />
      <Dropdown className={DROPDOWN_SIZE} label="Filter by status" value={status} options={STATUS_OPTIONS} onChange={onStatus} />
      <Dropdown className={DROPDOWN_SIZE} label="Sort experiments" value={sort} options={SORT_OPTIONS} onChange={onSort} />
      <Link to="/create" className={`${buttonClasses()} w-full whitespace-nowrap sm:w-auto lg:min-w-[13.75rem]`}>
        <PlusIcon />
        New Experiment
      </Link>
    </div>
  )
}
