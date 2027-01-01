import type { TimelineBucket, TimelineEvent } from '../types/archive'

const YEAR_SPLIT_THRESHOLD = 3
const MONTH_CLUSTER_THRESHOLD = 2

function getYear(date: string): string {
  return date.slice(0, 4)
}

function getYearMonth(date: string): string | null {
  if (date.length >= 7 && date[4] === '-') {
    return date.slice(0, 7)
  }
  return null
}

/**
 * Adaptive timeline bucketing:
 * - Sparse years (< 3 events and no month with >= 2 events) stay grouped as YYYY.
 * - Dense years (>= 3 events or any month containing >= 2 events) split into YYYY-MM buckets.
 */
export function buildTimelineBuckets(events: TimelineEvent[]): TimelineBucket[] {
  const sorted = [...events].sort((a, b) => a.date.localeCompare(b.date))
  const byYear = new Map<string, TimelineEvent[]>()

  for (const evt of sorted) {
    const year = getYear(evt.date)
    const list = byYear.get(year) ?? []
    list.push(evt)
    byYear.set(year, list)
  }

  const buckets: TimelineBucket[] = []

  for (const [year, yearEvents] of byYear.entries()) {
    const byMonth = new Map<string, TimelineEvent[]>()
    let hasMonthCluster = false

    for (const evt of yearEvents) {
      const ym = getYearMonth(evt.date) ?? `${year}-01`
      const mList = byMonth.get(ym) ?? []
      mList.push(evt)
      byMonth.set(ym, mList)
      if (mList.length >= MONTH_CLUSTER_THRESHOLD) {
        hasMonthCluster = true
      }
    }

    const shouldSplitByMonth =
      (yearEvents.length >= YEAR_SPLIT_THRESHOLD || hasMonthCluster) &&
      byMonth.size > 0

    if (!shouldSplitByMonth) {
      buckets.push({
        id: year,
        granularity: 'year',
        year,
        label: year,
        events: yearEvents,
        hasMajor: yearEvents.some((e) => e.importance === 'major'),
        hasRoute: yearEvents.some((e) => Boolean(e.origin)),
      })
    } else {
      const sortedMonths = [...byMonth.entries()].sort(([a], [b]) => a.localeCompare(b))
      for (const [ym, monthEvents] of sortedMonths) {
        const month = ym.slice(5, 7)
        buckets.push({
          id: ym,
          granularity: 'month',
          year,
          month,
          label: `${year}.${month}`,
          events: monthEvents,
          hasMajor: monthEvents.some((e) => e.importance === 'major'),
          hasRoute: monthEvents.some((e) => Boolean(e.origin)),
        })
      }
    }
  }

  return buckets
}

/**
 * Finds the best matching bucket index after filter changes so the user never lands on an empty view.
 */
export function findBestBucketIndex(
  buckets: TimelineBucket[],
  preferredEventId: string | null,
  previousBucketId: string | null,
): number {
  if (buckets.length === 0) return 0

  if (preferredEventId) {
    const idx = buckets.findIndex((b) => b.events.some((e) => e.id === preferredEventId))
    if (idx !== -1) return idx
  }

  if (previousBucketId) {
    const exact = buckets.findIndex((b) => b.id === previousBucketId)
    if (exact !== -1) return exact

    const prevYear = previousBucketId.slice(0, 4)
    const sameYear = buckets.findIndex((b) => b.year === prevYear)
    if (sameYear !== -1) return sameYear

    const prevNum = Number(prevYear)
    if (!Number.isNaN(prevNum)) {
      let bestIdx = 0
      let bestDiff = Infinity
      buckets.forEach((b, i) => {
        const diff = Math.abs(Number(b.year) - prevNum)
        if (diff < bestDiff) {
          bestDiff = diff
          bestIdx = i
        }
      })
      return bestIdx
    }
  }

  return 0
}
