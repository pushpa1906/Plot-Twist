import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import Button from '../components/Button.tsx'
import CurrentCombination from '../components/CurrentCombination.tsx'
import ExperimentPicker from '../components/ExperimentPicker.tsx'
import FullScreenPreview from '../components/FullScreenPreview.tsx'
import { ExpandIcon } from '../components/icons.tsx'
import LandingPreview, { type Device } from '../components/LandingPreview.tsx'
import PageTitle from '../components/PageTitle.tsx'
import StatusBadge from '../components/StatusBadge.tsx'
import VariantList from '../components/VariantList.tsx'
import { useRovingFocus } from '../hooks/useRovingFocus.ts'
import { formatVariantNumber, generateVariants } from '../lib/combinations.ts'
import { getNextIndex, isTextEntryTarget } from '../lib/keyboard.ts'
import { filterExperiments } from '../lib/library.ts'
import { getExperiment, loadExperiments } from '../lib/storage.ts'
import type { Experiment } from '../types.ts'

const TITLE = 'Preview Variations'
const SUBTITLE = 'Explore every version of your landing page before launching.'
const DEVICES = [
  { value: 'desktop', label: 'Desktop' },
  { value: 'mobile', label: 'Mobile' },
] as const

export default function PreviewPage() {
  const { id } = useParams()
  const experiment = id ? getExperiment(id) : undefined

  if (experiment) return <Preview key={experiment.id} experiment={experiment} />

  return (
    <>
      <PageTitle title={TITLE} subtitle={SUBTITLE} />
      {id && (
        <p role="alert" className="mb-4 font-semibold">
          That experiment wasn't found.
        </p>
      )}
      <ExperimentPicker
        basePath="/preview"
        experiments={filterExperiments(loadExperiments(), { search: '', status: 'all', sort: 'newest' })}
      />
    </>
  )
}

function Preview({ experiment }: { experiment: Experiment }) {
  const variants = generateVariants(experiment.id, experiment.options)
  const count = variants.length
  const [selected, setSelected] = useState(0)
  const [device, setDevice] = useState<Device>('desktop')
  const [fullScreen, setFullScreen] = useState(false)
  const { getItemProps } = useRovingFocus<HTMLButtonElement>({
    count: DEVICES.length,
    orientation: 'both',
    onMove: (i) => setDevice(DEVICES[i].value),
  })

  // ← → switch variants from anywhere on the page.
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      // Skip typing, shortcuts (Alt+Left = browser back) and keys a widget already handled.
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      if (isTextEntryTarget(e.target) || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return
      e.preventDefault()
      setSelected((current) => getNextIndex(e.key, current, count, 'horizontal') ?? current)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [count])

  const variant = variants[selected]
  if (!variant) return null
  const number = formatVariantNumber(variant.number)

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-x-6">
        <PageTitle title={TITLE} subtitle={SUBTITLE} />
        <div className="mb-8 flex min-w-0 flex-col items-start gap-2 sm:items-end">
          <p className="text-lg font-semibold break-words">{experiment.name}</p>
          <p className="text-small text-text-secondary">{count} generated variations</p>
          <StatusBadge status={experiment.status} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,25.25rem)_minmax(0,1fr)] lg:gap-10">
        <div className="relative min-w-0">
          <VariantList variants={variants} selected={selected} onSelect={setSelected} />
        </div>

        <section aria-labelledby="variation-heading" className="min-w-0 rounded-card border border-border bg-white p-4 sm:p-6">
          <div className="flex flex-wrap items-center gap-3">
            <h2 id="variation-heading" className="mr-auto text-section font-semibold">
              Variation {number}
            </h2>
            <Button variant="soft-ai">Review Design with AI</Button>
            <div role="radiogroup" aria-label="Preview size" className="flex gap-3">
              {DEVICES.map(({ value, label }, i) => (
                <Button
                  key={value}
                  variant={device === value ? 'primary' : 'outline-neutral'}
                  role="radio"
                  aria-checked={device === value}
                  {...getItemProps(i)}
                  onClick={() => setDevice(value)}
                  tabIndex={device === value ? 0 : -1}
                >
                  {label}
                </Button>
              ))}
            </div>
            <button
              type="button"
              aria-label="View full screen"
              onClick={() => setFullScreen(true)}
              className="flex size-11 cursor-pointer items-center justify-center rounded-input"
            >
              <ExpandIcon width="28" height="28" />
            </button>
          </div>
          <p role="status" className="sr-only">
            Showing variation {number} of {count}
          </p>

          <div className="mt-5">
            <LandingPreview variant={variant} device={device} />
          </div>
          <div className="mt-9 border-t border-border pt-8">
            <CurrentCombination variant={variant} />
          </div>
        </section>
      </div>

      {fullScreen && <FullScreenPreview variant={variant} device={device} onClose={() => setFullScreen(false)} />}
    </>
  )
}
