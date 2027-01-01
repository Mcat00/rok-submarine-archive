import type { EventCategory, SubmarineStatus } from '../types/archive'

export const CATEGORY_META: Record<
  EventCategory,
  { label: string; code: string; accentClass: string }
> = {
  acquisition: {
    label: '도입 · 인수',
    code: 'ACQ',
    accentClass: 'text-sky-300 border-sky-400/30 bg-sky-500/10',
  },
  construction: {
    label: '건조 · 진수',
    code: 'BLD',
    accentClass: 'text-slate-200 border-slate-400/30 bg-slate-500/15',
  },
  operation: {
    label: '작전 · 훈련',
    code: 'OPS',
    accentClass: 'text-amber-300 border-amber-400/30 bg-amber-500/10',
  },
  organization: {
    label: '부대 창설',
    code: 'ORG',
    accentClass: 'text-indigo-300 border-indigo-400/30 bg-indigo-500/10',
  },
  export: {
    label: '해외 수출',
    code: 'EXP',
    accentClass: 'text-emerald-300 border-emerald-400/30 bg-emerald-500/10',
  },
  milestone: {
    label: '핵심 이정표',
    code: 'KEY',
    accentClass: 'text-cyan-300 border-cyan-400/35 bg-cyan-500/12',
  },
}

export const SUBMARINE_STATUS_META: Record<
  SubmarineStatus,
  { label: string; dotClass: string; badgeClass: string }
> = {
  active: {
    label: '현역 운용',
    dotClass: 'bg-cyan-400',
    badgeClass: 'text-cyan-200 border-cyan-400/30 bg-cyan-500/10',
  },
  decommissioned: {
    label: '퇴역',
    dotClass: 'bg-amber-400',
    badgeClass: 'text-amber-200 border-amber-400/30 bg-amber-500/10',
  },
  trials: {
    label: '시운전 · 시험평가',
    dotClass: 'bg-sky-400',
    badgeClass: 'text-sky-200 border-sky-400/30 bg-sky-500/10',
  },
  training: {
    label: '훈련함',
    dotClass: 'bg-slate-400',
    badgeClass: 'text-slate-200 border-slate-400/30 bg-slate-500/15',
  },
}
