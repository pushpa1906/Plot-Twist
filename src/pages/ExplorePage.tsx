import { useRef, useState } from 'react'
import Button from '../components/Button.tsx'
import EmptyShelf from '../components/EmptyShelf.tsx'
import ExperimentCard from '../components/ExperimentCard.tsx'
import ExploreToolbar from '../components/ExploreToolbar.tsx'
import Modal from '../components/Modal.tsx'
import PageTitle from '../components/PageTitle.tsx'
import { duplicateExperiment, filterExperiments, type SortOrder, type StatusFilter } from '../lib/library.ts'
import {
  deleteExperiment,
  loadDemoExperiments,
  loadExperiments,
  removeDemoExperiments,
  saveExperiment,
  seedDemoOnFirstVisit,
} from '../lib/storage.ts'
import type { Experiment } from '../types.ts'

export default function ExplorePage() {
  const [experiments, setExperiments] = useState(() => {
    seedDemoOnFirstVisit()
    return loadExperiments()
  })
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<StatusFilter>('all')
  const [sort, setSort] = useState<SortOrder>('newest')
  const [pendingDelete, setPendingDelete] = useState<Experiment | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const titleRef = useRef<HTMLDivElement>(null)

  const shown = filterExperiments(experiments, { search, status, sort })
  const hasDemo = experiments.some((e) => e.isSample)

  function update(change: () => void, message: string) {
    change()
    setExperiments(loadExperiments())
    setAnnouncement(message)
  }

  // The button that was pressed may disappear, so move focus somewhere that stays.
  function focusTitle() {
    requestAnimationFrame(() => titleRef.current?.focus())
  }

  function confirmDelete() {
    if (!pendingDelete) return
    update(() => deleteExperiment(pendingDelete.id), `Deleted ${pendingDelete.name}.`)
    setPendingDelete(null)
    focusTitle()
  }

  function loadDemo() {
    update(loadDemoExperiments, 'Demo experiments loaded.')
    focusTitle()
  }

  return (
    <>
      <div ref={titleRef} tabIndex={-1} className="-mb-4">
        <PageTitle
          title="Your Experiment Library"
          subtitle={
            experiments.length
              ? 'All your experiments, one place to explore'
              : 'Every great experiment starts with an idea.'
          }
        />
      </div>
      <p role="status" className="sr-only">
        {announcement}
      </p>

      {experiments.length === 0 ? (
        <EmptyShelf onLoadDemo={loadDemo} />
      ) : (
        <>
          <ExploreToolbar
            search={search}
            status={status}
            sort={sort}
            onSearch={setSearch}
            onStatus={setStatus}
            onSort={setSort}
          />
          {shown.length === 0 ? (
            <p className="mt-8 text-center text-text-secondary">No experiments match your search or filter.</p>
          ) : (
            <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:gap-x-9 lg:gap-y-10">
              {shown.map((experiment) => (
                <li key={experiment.id}>
                  <ExperimentCard
                    experiment={experiment}
                    onDuplicate={() =>
                      update(
                        () => saveExperiment(duplicateExperiment(experiment, crypto.randomUUID())),
                        `Duplicated ${experiment.name}.`,
                      )
                    }
                    onDelete={() => setPendingDelete(experiment)}
                  />
                </li>
              ))}
            </ul>
          )}
          <div className="mt-8 flex justify-center">
            <Button
              variant="outline-neutral"
              onClick={
                hasDemo
                  ? () => {
                      update(removeDemoExperiments, 'Demo experiments removed.')
                      focusTitle()
                    }
                  : loadDemo
              }
            >
              {hasDemo ? 'Remove demo experiments' : 'Load demo experiments'}
            </Button>
          </div>
        </>
      )}

      <Modal
        open={pendingDelete !== null}
        title="Delete experiment?"
        description={`"${pendingDelete?.name}" will be permanently deleted.`}
        sparkle={false}
        size="small"
        onClose={() => setPendingDelete(null)}
      >
        <div className="flex flex-wrap justify-end gap-3">
          <Button variant="outline-neutral" onClick={() => setPendingDelete(null)}>
            Cancel
          </Button>
          <Button variant="dark" onClick={confirmDelete}>
            Delete
          </Button>
        </div>
      </Modal>
    </>
  )
}
