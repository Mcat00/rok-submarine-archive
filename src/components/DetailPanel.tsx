import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Layers,
  MapPin,
  Navigation,
  X,
} from 'lucide-react'
import { archiveData, classById, submarineById } from '../data/archiveData'
import {
  getGlossaryCategories,
  getGlossaryTermsByCategory,
  glossaryById,
  type GlossaryTerm,
} from '../data/glossary'
import type { Submarine, TimelineBucket, TimelineEvent } from '../types/archive'
import { CATEGORY_META, SUBMARINE_STATUS_META } from '../utils/labels'
import { RichTermText } from './RichTermText'
import { SubmarineSilhouette } from './SubmarineSilhouette'

export type DrillView =
  | { type: 'submarine'; submarineId: string }
  | { type: 'term'; termId: string }
  | { type: 'glossary-category'; category: string }

interface DetailPanelProps {
  selectedEvent: TimelineEvent | null
  drillStack: DrillView[]
  currentBucket: TimelineBucket | null
  periodListExpanded: boolean
  onTogglePeriodList: () => void
  onClose: () => void
  onSelectEvent: (event: TimelineEvent) => void
  onSelectSubmarine: (submarine: Submarine) => void
  onSelectTerm: (term: GlossaryTerm) => void
  onSelectGlossaryCategory: (category: string) => void
  onSwitchGlossaryCategory: (category: string) => void
  onPopView: () => void
  onJumpToEvent: (event: TimelineEvent) => void
}

function getBackLabel(drillStack: DrillView[], selectedEvent: TimelineEvent | null): string {
  if (drillStack.length <= 1) {
    return selectedEvent ? '사건 상세로 돌아가기' : '뒤로 가기'
  }
  const previous = drillStack[drillStack.length - 2]
  if (previous.type === 'submarine') {
    const sub = submarineById.get(previous.submarineId)
    return sub ? `${sub.nameKo} 도감으로 돌아가기` : '잠수함 도감으로 돌아가기'
  }
  if (previous.type === 'glossary-category') {
    return `${previous.category} 목록으로 돌아가기`
  }
  const term = glossaryById.get(previous.termId)
  return term ? `${term.term} 설명으로 돌아가기` : '이전 설명으로 돌아가기'
}

export function DetailPanel({
  selectedEvent,
  drillStack,
  currentBucket,
  periodListExpanded,
  onTogglePeriodList,
  onClose,
  onSelectEvent,
  onSelectSubmarine,
  onSelectTerm,
  onSelectGlossaryCategory,
  onSwitchGlossaryCategory,
  onPopView,
  onJumpToEvent,
}: DetailPanelProps) {
  const activeDrill = drillStack.length > 0 ? drillStack[drillStack.length - 1] : null
  const isOpen = Boolean(selectedEvent || activeDrill)

  if (!isOpen) return null

  // Level 2+: Glossary Category Index View
  if (activeDrill?.type === 'glossary-category') {
    const categories = getGlossaryCategories()
    const termsInCategory = getGlossaryTermsByCategory(activeDrill.category)
    const backLabel = getBackLabel(drillStack, selectedEvent)

    return (
      <aside
        aria-label={`${activeDrill.category} 키워드 목록`}
        className="fixed inset-y-0 right-0 z-30 flex w-full sm:w-[430px] flex-col border-l border-slate-700/50 bg-[#09111f]/95 backdrop-blur-xl shadow-[-16px_0_48px_rgba(0,0,0,0.55)]"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800/90 px-5 py-3.5">
          <button
            type="button"
            onClick={onPopView}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300 hover:text-cyan-200 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {backLabel}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="패널 닫기"
            className="flex h-7 w-7 items-center justify-center rounded border border-slate-700/60 text-slate-400 hover:border-slate-500 hover:text-slate-100 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded border border-cyan-400/30 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-mono uppercase tracking-[0.14em] text-cyan-200">
                <BookOpen className="h-3 w-3" />
                GLOSSARY INDEX
              </span>
              <span className="text-xs text-slate-400 tabular-nums">
                {termsInCategory.length}개 키워드
              </span>
            </div>
            <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-slate-50">
              {activeDrill.category}
            </h2>
          </div>

          {/* Category quick-switch pills */}
          <div className="flex flex-wrap gap-1.5 border-b border-slate-800/90 pb-4">
            {categories.map((cat) => {
              const isSelected = cat.name === activeDrill.category
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => onSwitchGlossaryCategory(cat.name)}
                  className={`inline-flex items-center gap-1 rounded border px-2.5 py-1 text-[11px] transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-cyan-400/50 bg-cyan-500/15 text-cyan-200 font-medium'
                      : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-600 hover:text-slate-200'
                  }`}
                >
                  <span>{cat.name}</span>
                  <span className="font-mono text-[10px] opacity-75 tabular-nums">
                    {cat.count}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Term cards in this category */}
          <div className="space-y-2.5">
            {termsInCategory.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTerm(item)}
                className="group flex w-full items-start justify-between gap-3 rounded-md border border-slate-800 bg-slate-900/55 p-3.5 text-left hover:border-cyan-400/50 hover:bg-cyan-500/8 transition-colors cursor-pointer"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-100 group-hover:text-cyan-100">
                      {item.term}
                    </span>
                  </div>
                  {item.fullName && (
                    <div className="mt-0.5 truncate font-mono text-[10px] text-slate-500">
                      {item.fullName}
                    </div>
                  )}
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-400 group-hover:text-slate-300">
                    {item.summary}
                  </p>
                </div>
                <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-500 group-hover:text-cyan-300 transition-transform group-hover:translate-x-0.5" />
              </button>
            ))}
          </div>
        </div>
      </aside>
    )
  }

  // Level 2+: Technical Term Dossier View
  if (activeDrill?.type === 'term') {
    const term = glossaryById.get(activeDrill.termId)
    if (!term) return null

    const backLabel = getBackLabel(drillStack, selectedEvent)
    const relatedTerms = (term.relatedTermIds ?? [])
      .map((id) => glossaryById.get(id))
      .filter((t): t is GlossaryTerm => Boolean(t))

    return (
      <aside
        aria-label={`${term.term} 용어 설명`}
        className="fixed inset-y-0 right-0 z-30 flex w-full sm:w-[430px] flex-col border-l border-slate-700/50 bg-[#09111f]/95 backdrop-blur-xl shadow-[-16px_0_48px_rgba(0,0,0,0.55)]"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800/90 px-5 py-3.5">
          <button
            type="button"
            onClick={onPopView}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300 hover:text-cyan-200 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {backLabel}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="패널 닫기"
            className="flex h-7 w-7 items-center justify-center rounded border border-slate-700/60 text-slate-400 hover:border-slate-500 hover:text-slate-100 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          <div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectGlossaryCategory(term.category)}
                title={`${term.category} 항목 전체 보기`}
                className="group inline-flex items-center gap-1 rounded border border-cyan-400/30 bg-cyan-500/10 px-2 py-0.5 text-[11px] font-medium text-cyan-200 hover:border-cyan-300/70 hover:bg-cyan-500/20 transition-colors cursor-pointer"
              >
                <BookOpen className="h-3 w-3" />
                <span>{term.category}</span>
                <ChevronRight className="h-3 w-3 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
              </button>
              <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500">
                TECHNICAL BRIEF
              </span>
            </div>
            <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-slate-50">
              {term.term}
            </h2>
            {term.fullName && (
              <p className="mt-1 font-mono text-[11px] text-slate-400">{term.fullName}</p>
            )}
          </div>

          <p className="text-sm leading-relaxed text-slate-200">{term.summary}</p>

          <section className="space-y-2 border-t border-slate-800/90 pt-4">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-400">
              작동 원리 및 의의
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              <RichTermText text={term.details} onSelectTerm={onSelectTerm} />
            </p>
          </section>

          <section className="rounded-md border border-slate-800 border-l-2 border-l-cyan-400/70 bg-[#070d18] p-3.5 space-y-1.5">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.12em] text-cyan-300/90">
              대한민국 잠수함 전력에서의 맥락
            </h3>
            <p className="text-xs leading-relaxed text-slate-300">
              <RichTermText text={term.rokContext} onSelectTerm={onSelectTerm} />
            </p>
          </section>

          {relatedTerms.length > 0 && (
            <section className="space-y-2.5 border-t border-slate-800/90 pt-4">
              <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-400">
                연관 개념
              </h3>
              <div className="flex flex-wrap gap-2">
                {relatedTerms.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectTerm(rel)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/70 bg-slate-900/70 px-3 py-1.5 text-xs text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200 transition-colors cursor-pointer"
                  >
                    <span>{rel.term}</span>
                    <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      </aside>
    )
  }

  // Level 2: Submarine Dossier View
  if (activeDrill?.type === 'submarine') {
    const selectedSubmarine = submarineById.get(activeDrill.submarineId)
    if (!selectedSubmarine) return null

    const subClass = classById.get(selectedSubmarine.classId)
    const statusMeta = SUBMARINE_STATUS_META[selectedSubmarine.status]
    const backLabel = getBackLabel(drillStack, selectedEvent)
    const relatedEvents = archiveData.events
      .filter((evt) => evt.submarineIds.includes(selectedSubmarine.id))
      .sort((a, b) => a.date.localeCompare(b.date))

    return (
      <aside
        aria-label="잠수함 상세 도감"
        className="fixed inset-y-0 right-0 z-30 flex w-full sm:w-[430px] flex-col border-l border-slate-700/50 bg-[#09111f]/95 backdrop-blur-xl shadow-[-16px_0_48px_rgba(0,0,0,0.55)]"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-slate-800/90 px-5 py-3.5">
          <button
            type="button"
            onClick={onPopView}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300 hover:text-cyan-200 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {backLabel}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="패널 닫기"
            className="flex h-7 w-7 items-center justify-center rounded border border-slate-700/60 text-slate-400 hover:border-slate-500 hover:text-slate-100 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          {/* Identity header */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs tracking-wider text-cyan-300 tabular-nums">
                {selectedSubmarine.hullNumber}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-[11px] font-medium ${statusMeta.badgeClass}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${statusMeta.dotClass}`} />
                {statusMeta.label}
              </span>
            </div>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-50">
              {selectedSubmarine.nameKo}
            </h2>
            {subClass && (
              <p className="mt-0.5 text-xs text-slate-400">
                {subClass.nameKo} · <span className="font-mono">{subClass.code}</span>
              </p>
            )}
          </div>

          {/* Side-profile SVG Silhouette */}
          {subClass && <SubmarineSilhouette submarineClass={subClass} />}

          {/* Submarine summary */}
          <p className="text-sm leading-relaxed text-slate-300">
            <RichTermText text={selectedSubmarine.summary} onSelectTerm={onSelectTerm} />
          </p>

          {/* Service History Metadata */}
          <div className="grid grid-cols-2 gap-2.5 rounded-md border border-slate-800 bg-slate-900/50 p-3.5 text-xs">
            <div className="col-span-2">
              <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                건조 조선소
              </div>
              <div className="mt-0.5 text-slate-200">
                <RichTermText text={selectedSubmarine.builder} onSelectTerm={onSelectTerm} />
              </div>
            </div>
            {selectedSubmarine.launchedDate && (
              <div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                  진수
                </div>
                <div className="mt-0.5 font-mono text-slate-200 tabular-nums">
                  {selectedSubmarine.launchedDate}
                </div>
              </div>
            )}
            {selectedSubmarine.commissionedDate && (
              <div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                  취역
                </div>
                <div className="mt-0.5 font-mono text-slate-200 tabular-nums">
                  {selectedSubmarine.commissionedDate}
                </div>
              </div>
            )}
            {selectedSubmarine.decommissionedDate && (
              <div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                  퇴역
                </div>
                <div className="mt-0.5 font-mono text-amber-200 tabular-nums">
                  {selectedSubmarine.decommissionedDate}
                </div>
              </div>
            )}
          </div>

          {/* Class Technical Specifications */}
          {subClass && (
            <section className="space-y-3 border-t border-slate-800/90 pt-4">
              <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-400">
                함급 주요 제원 ({subClass.nameKo})
              </h3>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
                <div className="border-b border-slate-800/70 pb-2">
                  <dt className="text-[11px] text-slate-500">수상 배수량</dt>
                  <dd className="mt-0.5 font-mono text-slate-100 tabular-nums">
                    {subClass.displacementSurface}
                  </dd>
                </div>
                <div className="border-b border-slate-800/70 pb-2">
                  <dt className="text-[11px] text-slate-500">수중 배수량</dt>
                  <dd className="mt-0.5 font-mono text-slate-100 tabular-nums">
                    {subClass.displacementSubmerged}
                  </dd>
                </div>
                <div className="border-b border-slate-800/70 pb-2">
                  <dt className="text-[11px] text-slate-500">전장 / 선폭</dt>
                  <dd className="mt-0.5 font-mono text-slate-100 tabular-nums">
                    {subClass.length} / {subClass.beam}
                  </dd>
                </div>
                <div className="border-b border-slate-800/70 pb-2">
                  <dt className="text-[11px] text-slate-500">승조원</dt>
                  <dd className="mt-0.5 font-mono text-slate-100 tabular-nums">{subClass.crew}</dd>
                </div>
                <div className="col-span-2 border-b border-slate-800/70 pb-2">
                  <dt className="text-[11px] text-slate-500">추진 체계</dt>
                  <dd className="mt-0.5 text-slate-200">
                    <RichTermText text={subClass.propulsion} onSelectTerm={onSelectTerm} />
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-[11px] text-slate-500">주요 무장</dt>
                  <dd className="mt-1.5 flex flex-wrap gap-1.5">
                    {subClass.armament.map((item) => (
                      <span
                        key={item}
                        className="rounded border border-slate-700/70 bg-slate-800/70 px-2 py-0.5 text-[11px] text-slate-200"
                      >
                        <RichTermText text={item} onSelectTerm={onSelectTerm} />
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
              <p className="rounded-md border border-slate-800/80 bg-[#070d18] p-3 text-xs leading-relaxed text-slate-400">
                <RichTermText text={subClass.designSummary} onSelectTerm={onSelectTerm} />
              </p>
            </section>
          )}

          {/* Related Timeline Events */}
          <section className="space-y-2.5 border-t border-slate-800/90 pt-4">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-400">
              이 함정이 등장하는 연표 ({relatedEvents.length})
            </h3>
            <div className="space-y-1.5">
              {relatedEvents.map((evt) => {
                const isCurrent = selectedEvent?.id === evt.id
                return (
                  <button
                    key={evt.id}
                    type="button"
                    onClick={() => onJumpToEvent(evt)}
                    className={`group flex w-full items-center justify-between gap-3 rounded-md border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                      isCurrent
                        ? 'border-cyan-400/45 bg-cyan-500/10'
                        : 'border-slate-800 bg-slate-900/50 hover:border-slate-600/80 hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="font-mono text-[11px] text-cyan-300/90 tabular-nums">
                        {evt.displayDate}
                      </div>
                      <div className="mt-0.5 truncate text-xs font-medium text-slate-200 group-hover:text-white">
                        {evt.title}
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-500 group-hover:text-cyan-300" />
                  </button>
                )
              })}
            </div>
          </section>
        </div>
      </aside>
    )
  }

  // Level 1: Event Detail Panel
  if (!selectedEvent) return null

  const categoryMeta = CATEGORY_META[selectedEvent.category]
  const relatedSubmarines = selectedEvent.submarineIds
    .map((id) => submarineById.get(id))
    .filter((s): s is Submarine => Boolean(s))
  const bucketEvents = currentBucket?.events ?? []
  const hasMultipleInBucket = bucketEvents.length > 1
  const currentBucketPos = Math.max(
    1,
    bucketEvents.findIndex((e) => e.id === selectedEvent.id) + 1,
  )

  return (
    <aside
      aria-label="사건 상세 정보"
      className="fixed inset-y-0 right-0 z-30 flex w-full sm:w-[430px] flex-col border-l border-slate-700/50 bg-[#09111f]/95 backdrop-blur-xl shadow-[-16px_0_48px_rgba(0,0,0,0.55)]"
    >
      {/* Top-most Period Event Switcher (visually separated navigation zone above single event content) */}
      {hasMultipleInBucket && currentBucket && (
        <div className="border-b border-slate-700/65 bg-[#060b14]">
          <div className="flex items-center justify-between gap-2 px-5 py-2.5">
            <button
              type="button"
              onClick={onTogglePeriodList}
              aria-expanded={periodListExpanded}
              className="group flex flex-1 items-center justify-between gap-2 text-left cursor-pointer focus:outline-none"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Layers className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                <span className="font-mono text-xs font-semibold text-slate-100 tabular-nums">
                  {currentBucket.label}
                </span>
                <span className="text-xs text-slate-400">구간 기록</span>
                <span className="rounded bg-cyan-500/15 border border-cyan-400/30 px-1.5 py-0.5 font-mono text-[10px] text-cyan-200 tabular-nums">
                  {currentBucketPos} / {bucketEvents.length}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 group-hover:text-cyan-200 transition-colors shrink-0">
                <span>{periodListExpanded ? '접기' : '목록 펼치기'}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    periodListExpanded ? 'rotate-180 text-cyan-300' : ''
                  }`}
                />
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="패널 닫기"
              className="ml-2 flex h-7 w-7 shrink-0 items-center justify-center rounded border border-slate-700/60 text-slate-400 hover:border-slate-500 hover:text-slate-100 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {periodListExpanded && (
            <div className="border-t border-slate-800/80 px-4 py-2.5 space-y-1.5 max-h-56 overflow-y-auto">
              {bucketEvents.map((evt, idx) => {
                const active = evt.id === selectedEvent.id
                return (
                  <button
                    key={evt.id}
                    type="button"
                    onClick={() => onSelectEvent(evt)}
                    className={`flex w-full items-start gap-2.5 rounded-md border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                      active
                        ? 'border-cyan-400/50 bg-cyan-500/12 text-cyan-50'
                        : 'border-slate-800/90 bg-slate-900/50 text-slate-300 hover:border-slate-700 hover:bg-slate-800/70'
                    }`}
                  >
                    <span
                      className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                        evt.importance === 'major'
                          ? active
                            ? 'bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.8)]'
                            : 'bg-cyan-400/75'
                          : 'bg-slate-500'
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] text-slate-400 tabular-nums">
                          {evt.displayDate} · {evt.location.name}
                        </span>
                        <span className="font-mono text-[10px] text-slate-500 tabular-nums">
                          0{idx + 1}
                        </span>
                      </div>
                      <div className="mt-0.5 truncate font-medium">{evt.title}</div>
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* Event Content Header */}
      <div className="flex items-center justify-between border-b border-slate-800/90 px-5 py-3.5">
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-medium ${categoryMeta.accentClass}`}
          >
            {categoryMeta.label}
          </span>
          <span
            className={`inline-flex items-center rounded border px-1.5 py-0.5 text-[10px] font-mono uppercase tracking-wider ${
              selectedEvent.importance === 'major'
                ? 'border-amber-400/35 bg-amber-500/10 text-amber-200'
                : 'border-slate-700 bg-slate-800/70 text-slate-400'
            }`}
          >
            {selectedEvent.importance === 'major' ? '핵심 이정표' : '세부 기록'}
          </span>
        </div>
        {!hasMultipleInBucket && (
          <button
            type="button"
            onClick={onClose}
            aria-label="패널 닫기"
            className="flex h-7 w-7 items-center justify-center rounded border border-slate-700/60 text-slate-400 hover:border-slate-500 hover:text-slate-100 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Scrollable Body (Strictly Single-Event Content) */}
      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
        {/* Date & Title */}
        <div>
          <div className="flex items-center gap-2.5 text-xs font-mono text-cyan-300 tabular-nums">
            <span>{selectedEvent.displayDate}</span>
            {selectedEvent.operationName && (
              <>
                <span className="text-slate-600">/</span>
                <span className="text-slate-300 font-sans">
                  <RichTermText text={selectedEvent.operationName} onSelectTerm={onSelectTerm} />
                </span>
              </>
            )}
          </div>
          <h2 className="mt-2 text-xl font-semibold leading-snug tracking-tight text-slate-50">
            <RichTermText text={selectedEvent.title} onSelectTerm={onSelectTerm} />
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
            <RichTermText text={selectedEvent.summary} onSelectTerm={onSelectTerm} />
          </p>
        </div>

        {/* Location / Route block */}
        <div className="rounded-md border border-slate-800 bg-slate-900/55 p-3.5 text-xs space-y-2">
          {selectedEvent.origin ? (
            <>
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-cyan-300/85">
                <Navigation className="h-3 w-3" />
                이동 경로 (출발 → 도착)
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-slate-100 font-medium">
                <span>
                  <RichTermText text={selectedEvent.origin.name} onSelectTerm={onSelectTerm} />
                </span>
                {(selectedEvent.waypoints ?? []).map((wp) => (
                  <span key={wp.name} className="inline-flex items-center gap-1.5">
                    <ArrowRight className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                    <span className="text-amber-200">{wp.name}</span>
                  </span>
                ))}
                <ArrowRight className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                <span>{selectedEvent.location.name}</span>
              </div>
              <div className="font-mono text-[10px] text-slate-500 tabular-nums">
                {selectedEvent.origin.lat.toFixed(2)}°N, {selectedEvent.origin.lng.toFixed(2)}°E →{' '}
                {selectedEvent.location.lat.toFixed(2)}°N, {selectedEvent.location.lng.toFixed(2)}°E
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-slate-400">
                <MapPin className="h-3 w-3 text-cyan-300/85" />
                주요 위치
              </div>
              <div className="text-slate-100 font-medium">{selectedEvent.location.name}</div>
              <div className="font-mono text-[10px] text-slate-500 tabular-nums">
                {selectedEvent.location.lat.toFixed(4)}°N, {selectedEvent.location.lng.toFixed(4)}°E
              </div>
            </>
          )}
        </div>

        {/* Full description */}
        <section className="space-y-2">
          <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-400">
            기록 상세
          </h3>
          <p className="text-sm leading-relaxed text-slate-300">
            <RichTermText text={selectedEvent.description} onSelectTerm={onSelectTerm} />
          </p>
        </section>

        {/* Related Submarines (Level 2 trigger) */}
        {relatedSubmarines.length > 0 && (
          <section className="space-y-2.5 border-t border-slate-800/90 pt-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-400">
                관련 잠수함 · 도감 보기
              </h3>
              <span className="text-[10px] text-slate-500">클릭 시 제원·실루엣 표시</span>
            </div>
            <div className="space-y-2">
              {relatedSubmarines.map((sub) => {
                const subClass = classById.get(sub.classId)
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => onSelectSubmarine(sub)}
                    className="group flex w-full items-center justify-between gap-3 rounded-md border border-slate-700/65 bg-slate-900/75 px-3.5 py-3 text-left hover:border-cyan-400/50 hover:bg-cyan-500/8 transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-cyan-300 tabular-nums">
                          {sub.hullNumber}
                        </span>
                        <span className="text-sm font-semibold text-slate-100 group-hover:text-white">
                          {sub.nameKo}
                        </span>
                      </div>
                      {subClass && (
                        <div className="mt-0.5 text-[11px] text-slate-400">
                          {subClass.nameKo} ({subClass.code}) · 수상 {subClass.displacementSurface}
                        </div>
                      )}
                    </div>
                    <ChevronRight className="h-4 w-4 text-slate-500 group-hover:text-cyan-300 transition-transform group-hover:translate-x-0.5" />
                  </button>
                )
              })}
            </div>
          </section>
        )}

        {/* Sources */}
        {selectedEvent.sources.length > 0 && (
          <section className="space-y-2 border-t border-slate-800/90 pt-4">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-400">
              공개 출처
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-400">
              {selectedEvent.sources.map((src) => (
                <li key={src.label} className="flex items-center gap-1.5">
                  <span className="h-1 w-1 rounded-full bg-slate-500" />
                  {src.url ? (
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-slate-300 hover:text-cyan-300 underline decoration-slate-600 underline-offset-2"
                    >
                      {src.label}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <span>{src.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </aside>
  )
}
