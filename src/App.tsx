import { useCallback, useEffect, useMemo, useState } from 'react'
import { ArchiveMap } from './components/ArchiveMap'
import { DetailPanel, type DrillView } from './components/DetailPanel'
import { TimelineBar } from './components/TimelineBar'
import { TopBar } from './components/TopBar'
import type { GlossaryTerm } from './data/glossary'
import { archiveData } from './data/archiveData'
import type { Submarine, TimelineEvent } from './types/archive'
import { buildTimelineBuckets, findBestBucketIndex } from './utils/timeline'

export default function App() {
  const [includeMinor, setIncludeMinor] = useState(false)
  const [activeBucketIndex, setActiveBucketIndex] = useState(0)
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null)
  const [drillStack, setDrillStack] = useState<DrillView[]>([])
  const [periodListExpanded, setPeriodListExpanded] = useState(false)

  const filteredEvents = useMemo(() => {
    return includeMinor
      ? archiveData.events
      : archiveData.events.filter((evt) => evt.importance === 'major')
  }, [includeMinor])

  const buckets = useMemo(() => buildTimelineBuckets(filteredEvents), [filteredEvents])

  const safeIndex = Math.min(activeBucketIndex, Math.max(0, buckets.length - 1))
  const currentBucket = buckets[safeIndex] ?? null

  const selectedEvent = useMemo(() => {
    if (!selectedEventId) return null
    return filteredEvents.find((e) => e.id === selectedEventId) ?? null
  }, [selectedEventId, filteredEvents])

  const panelOpen = Boolean(selectedEvent || drillStack.length > 0)

  // Toggle major-only vs include-minor with smooth bucket continuity
  const handleToggleIncludeMinor = useCallback(
    (nextIncludeMinor: boolean) => {
      if (nextIncludeMinor === includeMinor) return
      const prevBucketId = currentBucket?.id ?? null
      const nextEvents = nextIncludeMinor
        ? archiveData.events
        : archiveData.events.filter((evt) => evt.importance === 'major')
      const nextBuckets = buildTimelineBuckets(nextEvents)
      const nextIdx = findBestBucketIndex(nextBuckets, selectedEventId, prevBucketId)

      setIncludeMinor(nextIncludeMinor)
      setActiveBucketIndex(nextIdx)
      setPeriodListExpanded(false)

      if (selectedEventId && !nextEvents.some((e) => e.id === selectedEventId)) {
        setSelectedEventId(null)
        setDrillStack([])
      }
    },
    [includeMinor, currentBucket, selectedEventId],
  )

  const handleSelectBucket = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(nextIdx, buckets.length - 1))
      setActiveBucketIndex(clamped)
      setDrillStack([])
      setPeriodListExpanded(false)
      // If panel is already open, smoothly update to the primary event of the new bucket
      if (selectedEventId) {
        const nextBucket = buckets[clamped]
        const nextPrimary =
          nextBucket?.events.find((e) => e.importance === 'major') ?? nextBucket?.events[0] ?? null
        setSelectedEventId(nextPrimary?.id ?? null)
      }
    },
    [buckets, selectedEventId],
  )

  const handlePrev = useCallback(() => {
    if (safeIndex > 0) handleSelectBucket(safeIndex - 1)
  }, [safeIndex, handleSelectBucket])

  const handleNext = useCallback(() => {
    if (safeIndex < buckets.length - 1) handleSelectBucket(safeIndex + 1)
  }, [safeIndex, buckets.length, handleSelectBucket])

  const handlePopView = useCallback(() => {
    setDrillStack((prev) => prev.slice(0, -1))
  }, [])

  // Keyboard navigation: Left/Right arrows for timeline, Escape to step back / close panel
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        handlePrev()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        handleNext()
      } else if (e.key === 'Escape') {
        if (drillStack.length > 0) {
          setDrillStack((prev) => prev.slice(0, -1))
        } else if (selectedEventId) {
          setSelectedEventId(null)
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handlePrev, handleNext, drillStack.length, selectedEventId])

  const handleSelectEvent = useCallback((evt: TimelineEvent) => {
    setDrillStack([])
    setSelectedEventId(evt.id)
  }, [])

  const handleOpenBucketList = useCallback(() => {
    if (!currentBucket || currentBucket.events.length === 0) return
    setDrillStack([])
    const primary =
      selectedEvent ??
      currentBucket.events.find((e) => e.importance === 'major') ??
      currentBucket.events[0]
    setSelectedEventId(primary.id)
    if (currentBucket.events.length > 1) {
      setPeriodListExpanded(true)
    }
  }, [currentBucket, selectedEvent])

  const handleSelectSubmarine = useCallback((sub: Submarine) => {
    setDrillStack((prev) => {
      const top = prev[prev.length - 1]
      if (top?.type === 'submarine' && top.submarineId === sub.id) return prev
      return [...prev, { type: 'submarine', submarineId: sub.id }]
    })
  }, [])

  const handleSelectTerm = useCallback((term: GlossaryTerm) => {
    setDrillStack((prev) => {
      const top = prev[prev.length - 1]
      if (top?.type === 'term' && top.termId === term.id) return prev
      return [...prev, { type: 'term', termId: term.id }]
    })
  }, [])

  const handleSelectGlossaryCategory = useCallback((category: string) => {
    setDrillStack((prev) => {
      const top = prev[prev.length - 1]
      if (top?.type === 'glossary-category' && top.category === category) return prev
      return [...prev, { type: 'glossary-category', category }]
    })
  }, [])

  const handleSwitchGlossaryCategory = useCallback((category: string) => {
    setDrillStack((prev) => {
      if (prev.length === 0) return [{ type: 'glossary-category', category }]
      const next = [...prev]
      next[next.length - 1] = { type: 'glossary-category', category }
      return next
    })
  }, [])

  // Jump from a submarine dossier's event list directly to that event & time bucket
  const handleJumpToEvent = useCallback(
    (evt: TimelineEvent) => {
      const needsMinor = evt.importance === 'minor' && !includeMinor
      const nextInclude = needsMinor ? true : includeMinor
      const nextEvents = nextInclude
        ? archiveData.events
        : archiveData.events.filter((item) => item.importance === 'major')
      const nextBuckets = buildTimelineBuckets(nextEvents)
      const targetIdx = findBestBucketIndex(nextBuckets, evt.id, null)

      if (needsMinor) {
        setIncludeMinor(true)
      }
      setActiveBucketIndex(targetIdx)
      setDrillStack([])
      setPeriodListExpanded(false)
      setSelectedEventId(evt.id)
    },
    [includeMinor],
  )

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#070c14] text-slate-100">
      <ArchiveMap
        events={currentBucket?.events ?? []}
        selectedEventId={selectedEvent?.id ?? null}
        onSelectEvent={handleSelectEvent}
        panelOpen={panelOpen}
        bucketId={currentBucket?.id ?? 'empty'}
      />

      <TopBar
        includeMinor={includeMinor}
        onToggleIncludeMinor={handleToggleIncludeMinor}
        visibleEventCount={filteredEvents.length}
        totalEventCount={archiveData.events.length}
        panelOpen={panelOpen}
      />

      <TimelineBar
        buckets={buckets}
        activeIndex={safeIndex}
        onSelectIndex={handleSelectBucket}
        onPrev={handlePrev}
        onNext={handleNext}
        onOpenBucketList={handleOpenBucketList}
        panelOpen={panelOpen}
      />

      <DetailPanel
        selectedEvent={selectedEvent}
        drillStack={drillStack}
        currentBucket={currentBucket}
        periodListExpanded={periodListExpanded}
        onTogglePeriodList={() => setPeriodListExpanded((prev) => !prev)}
        onClose={() => {
          setDrillStack([])
          setSelectedEventId(null)
          setPeriodListExpanded(false)
        }}
        onSelectEvent={handleSelectEvent}
        onSelectSubmarine={handleSelectSubmarine}
        onSelectTerm={handleSelectTerm}
        onSelectGlossaryCategory={handleSelectGlossaryCategory}
        onSwitchGlossaryCategory={handleSwitchGlossaryCategory}
        onPopView={handlePopView}
        onJumpToEvent={handleJumpToEvent}
      />
    </main>
  )
}
