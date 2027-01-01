import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, Navigation } from 'lucide-react'
import type { TimelineBucket } from '../types/archive'

interface TimelineBarProps {
  buckets: TimelineBucket[]
  activeIndex: number
  onSelectIndex: (index: number) => void
  onPrev: () => void
  onNext: () => void
  onOpenBucketList: () => void
  panelOpen: boolean
}

export function TimelineBar({
  buckets,
  activeIndex,
  onSelectIndex,
  onPrev,
  onNext,
  onOpenBucketList,
  panelOpen,
}: TimelineBarProps) {
  const activeBucket = buckets[activeIndex]
  const canPrev = activeIndex > 0
  const canNext = activeIndex < buckets.length - 1
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    const activeEl = itemRefs.current[activeIndex]
    if (activeEl) {
      activeEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
    }
  }, [activeIndex, buckets.length])

  if (!activeBucket) return null

  return (
    <div
      className={`fixed bottom-4 left-4 z-20 transition-[right] duration-300 ${
        panelOpen ? 'right-4 lg:right-[446px]' : 'right-4'
      }`}
    >
      <div className="mx-auto max-w-4xl rounded-lg border border-slate-700/55 bg-[#09101d]/90 px-4 py-3 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.52)]">
        {/* Upper row: Active period readout + Arrows */}
        <div className="flex items-center justify-between gap-4 pb-2.5 border-b border-slate-800/90">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-50 tabular-nums">
              {activeBucket.label}
            </span>
            <span
              className={`inline-flex items-center rounded border px-1.5 py-0.5 text-[10px] font-mono tracking-wide ${
                activeBucket.granularity === 'month'
                  ? 'border-amber-400/35 bg-amber-500/10 text-amber-200'
                  : 'border-cyan-400/30 bg-cyan-500/10 text-cyan-200'
              }`}
            >
              {activeBucket.granularity === 'month' ? '월 단위 자동 분할' : '연 단위'}
            </span>
            <button
              type="button"
              onClick={onOpenBucketList}
              className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs text-slate-400 hover:bg-slate-800/80 hover:text-cyan-200 transition-colors tabular-nums cursor-pointer"
              title="이 구간의 기록 열기"
            >
              기록 <strong className="text-slate-200 font-medium">{activeBucket.events.length}건</strong>
            </button>
            {activeBucket.hasRoute && (
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-cyan-300/85">
                <Navigation className="h-3 w-3" />
                이동 경로 포함
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span className="hidden md:inline text-[10px] font-mono text-slate-500 mr-1.5">
              키보드 ← / →
            </span>
            <span className="text-[11px] font-mono text-slate-400 tabular-nums mr-1.5">
              {activeIndex + 1} / {buckets.length}
            </span>
            <button
              type="button"
              onClick={onPrev}
              disabled={!canPrev}
              aria-label="이전 시점"
              className="flex h-8 w-8 items-center justify-center rounded border border-slate-700/70 bg-slate-900/80 text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={!canNext}
              aria-label="다음 시점"
              className="flex h-8 w-8 items-center justify-center rounded border border-slate-700/70 bg-slate-900/80 text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Lower row: Clickable adaptive timeline track */}
        <div className="overflow-x-auto pt-4 pb-1">
          <div className="relative flex min-w-full items-start justify-between gap-1">
            {/* Baseline rail aligned to the vertical center of the 16px dot slot */}
            <div className="pointer-events-none absolute left-3 right-3 top-[8px] h-px bg-slate-700/70" />

            {buckets.map((bucket, idx) => {
              const isActive = idx === activeIndex
              const isMonth = bucket.granularity === 'month'
              return (
                <button
                  key={bucket.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el
                  }}
                  type="button"
                  onClick={() => onSelectIndex(idx)}
                  className="group relative flex flex-col items-center min-w-[60px] flex-1 px-1 cursor-pointer focus:outline-none"
                >
                  {/* Node dot centered in fixed 16px slot so ring & glow never clip */}
                  <span className="relative z-10 flex h-4 w-4 items-center justify-center">
                    <span
                      className={`rounded-full transition-all ${
                        isActive
                          ? 'h-3.5 w-3.5 bg-cyan-400 ring-4 ring-cyan-400/25 shadow-[0_0_12px_rgba(34,211,238,0.65)]'
                          : bucket.hasMajor
                            ? 'h-2.5 w-2.5 bg-slate-300 group-hover:bg-cyan-300'
                            : 'h-2 w-2 bg-slate-500 group-hover:bg-slate-300'
                      }`}
                    />
                  </span>
                  {/* Label */}
                  <span
                    className={`mt-2 text-[11px] font-mono tabular-nums transition-colors ${
                      isActive
                        ? 'text-cyan-200 font-semibold'
                        : isMonth
                          ? 'text-amber-200/75 group-hover:text-amber-200'
                          : 'text-slate-400 group-hover:text-slate-200'
                    }`}
                  >
                    {bucket.label}
                  </span>
                  {/* Tiny event count bar */}
                  <span className="mt-0.5 flex items-center gap-0.5 h-1.5">
                    {bucket.events.map((e) => (
                      <span
                        key={e.id}
                        className={`rounded-full ${
                          e.importance === 'major'
                            ? isActive
                              ? 'h-1.5 w-1.5 bg-cyan-300'
                              : 'h-1 w-1 bg-cyan-400/60'
                            : 'h-1 w-1 bg-slate-500'
                        }`}
                      />
                    ))}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
