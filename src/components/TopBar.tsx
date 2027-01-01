import { Compass } from 'lucide-react'

interface TopBarProps {
  includeMinor: boolean
  onToggleIncludeMinor: (next: boolean) => void
  visibleEventCount: number
  totalEventCount: number
  panelOpen: boolean
}

export function TopBar({
  includeMinor,
  onToggleIncludeMinor,
  visibleEventCount,
  totalEventCount,
  panelOpen,
}: TopBarProps) {
  return (
    <header
      className={`fixed top-0 left-0 z-20 pointer-events-none transition-[right] duration-300 ${
        panelOpen ? 'right-0 lg:right-[430px]' : 'right-0'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        {/* Left: Editorial Archive Wordmark */}
        <div className="pointer-events-auto flex items-center gap-3 rounded-md border border-slate-700/50 bg-[#09101d]/85 px-3.5 py-2 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.4)]">
          <div className="flex h-7 w-7 items-center justify-center rounded border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
            <Compass className="h-4 w-4 stroke-[1.75]" />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-cyan-300/85">
                ROK SUBMARINE ARCHIVE
              </span>
              <span className="rounded border border-cyan-400/25 bg-cyan-500/10 px-1.5 py-0.5 text-[9px] font-mono tracking-wider text-cyan-200/85 tabular-nums">
                1983–2026
              </span>
            </div>
            <h1 className="text-sm font-semibold tracking-tight text-slate-100">
              대한민국 잠수함 역사 아카이브
            </h1>
          </div>
        </div>

        {/* Right: Major / All Filter Toggle */}
        <div className="pointer-events-auto flex items-center gap-2 rounded-md border border-slate-700/50 bg-[#09101d]/85 p-1 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.4)]">
          <div
            className="inline-flex rounded bg-slate-900/90 p-0.5 border border-slate-800"
            role="group"
            aria-label="사건 표시 범위"
          >
            <button
              type="button"
              onClick={() => onToggleIncludeMinor(false)}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                !includeMinor
                  ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/35'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              핵심 사건만 보기
            </button>
            <button
              type="button"
              onClick={() => onToggleIncludeMinor(true)}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                includeMinor
                  ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/35'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              세부 기록 포함
            </button>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 text-[11px] text-slate-400 tabular-nums border-l border-slate-700/60">
            <span className="text-slate-200 font-medium">{visibleEventCount}</span>
            <span>/ {totalEventCount}건</span>
          </div>
        </div>
      </div>
    </header>
  )
}
