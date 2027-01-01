import type { GeoPoint, TimelineEvent } from '../types/archive'

export interface NormalizedWaypoint {
  name: string
  lngLat: [number, number]
}

export interface NormalizedRoute {
  originLngLat: [number, number]
  destLngLat: [number, number]
  waypointNodes: NormalizedWaypoint[]
  coordinates: [number, number][]
  midpoint: [number, number]
  endBearingDeg: number
}

function unwrapNextLongitude(prevLng: number, nextLng: number): number {
  let lng = nextLng
  while (lng - prevLng < -180) lng += 360
  while (lng - prevLng > 180) lng -= 360
  return lng
}

/**
 * Unwraps longitudes sequentially across origin -> waypoints -> destination
 * so trans-Pacific routes travel smoothly eastward across the Pacific.
 */
export function normalizeRouteSequence(
  origin: GeoPoint,
  destination: GeoPoint,
  waypoints: GeoPoint[] = [],
): {
  originLngLat: [number, number]
  waypointNodes: NormalizedWaypoint[]
  destLngLat: [number, number]
} {
  const originLngLat: [number, number] = [origin.lng, origin.lat]
  let prevLng = origin.lng

  const waypointNodes: NormalizedWaypoint[] = waypoints.map((wp) => {
    const unwrappedLng = unwrapNextLongitude(prevLng, wp.lng)
    prevLng = unwrappedLng
    return {
      name: wp.name,
      lngLat: [unwrappedLng, wp.lat],
    }
  })

  const destLng = unwrapNextLongitude(prevLng, destination.lng)
  const destLngLat: [number, number] = [destLng, destination.lat]

  return { originLngLat, waypointNodes, destLngLat }
}

/**
 * Backward-compatible helper for getting unwrapped origin/destination pair.
 */
export function normalizeRouteEndpoints(
  origin: GeoPoint,
  destination: GeoPoint,
  waypoints: GeoPoint[] = [],
): { originLngLat: [number, number]; destLngLat: [number, number] } {
  const { originLngLat, destLngLat } = normalizeRouteSequence(origin, destination, waypoints)
  return { originLngLat, destLngLat }
}

function buildSingleLegArc(
  start: [number, number],
  end: [number, number],
  steps: number,
  skipFirst: boolean,
): [number, number][] {
  const [x0, y0] = start
  const [x2, y2] = end
  const dx = x2 - x0
  const dy = y2 - y0
  const dist = Math.hypot(dx, dy)

  const midX = (x0 + x2) / 2
  const midY = (y0 + y2) / 2

  let nx = -dy / (dist || 1)
  let ny = dx / (dist || 1)
  if (ny < 0) {
    nx = -nx
    ny = -ny
  }

  const arcHeight = Math.min(Math.max(dist * 0.16, 0.25), 11)
  const cx = midX + nx * arcHeight
  const cy = Math.min(Math.max(midY + ny * arcHeight, -72), 72)

  const coords: [number, number][] = []
  const startStep = skipFirst ? 1 : 0
  for (let i = startStep; i <= steps; i++) {
    const t = i / steps
    const oneMinusT = 1 - t
    const lng = oneMinusT * oneMinusT * x0 + 2 * oneMinusT * t * cx + t * t * x2
    const lat = oneMinusT * oneMinusT * y0 + 2 * oneMinusT * t * cy + t * t * y2
    coords.push([lng, lat])
  }
  return coords
}

/**
 * Builds a smooth curved route polyline supporting single-leg and multi-leg (waypoint) trajectories.
 */
export function buildRouteArc(
  origin: GeoPoint,
  destination: GeoPoint,
  waypoints: GeoPoint[] = [],
  stepsPerLeg = 48,
): NormalizedRoute {
  const { originLngLat, waypointNodes, destLngLat } = normalizeRouteSequence(
    origin,
    destination,
    waypoints,
  )

  const chain: [number, number][] = [
    originLngLat,
    ...waypointNodes.map((w) => w.lngLat),
    destLngLat,
  ]

  const coordinates: [number, number][] = []
  for (let i = 0; i < chain.length - 1; i++) {
    const legCoords = buildSingleLegArc(chain[i], chain[i + 1], stepsPerLeg, i > 0)
    coordinates.push(...legCoords)
  }

  const midIdx = Math.floor(coordinates.length / 2)
  const midpoint = coordinates[midIdx]

  const pPrev = coordinates[Math.max(0, coordinates.length - 4)]
  const pEnd = coordinates[coordinates.length - 1]
  const avgLatRad = (((pPrev[1] + pEnd[1]) / 2) * Math.PI) / 180
  const vx = (pEnd[0] - pPrev[0]) * Math.cos(avgLatRad)
  const vy = pEnd[1] - pPrev[1]
  const endBearingDeg = (-Math.atan2(vy, vx) * 180) / Math.PI

  return {
    originLngLat,
    destLngLat,
    waypointNodes,
    coordinates,
    midpoint,
    endBearingDeg,
  }
}

export function computeEventsBounds(
  events: TimelineEvent[],
): {
  bounds: [[number, number], [number, number]]
  isSinglePoint: boolean
  center: [number, number]
} {
  if (events.length === 0) {
    return {
      bounds: [
        [124, 33],
        [132, 39],
      ],
      isSinglePoint: false,
      center: [128.0, 35.8],
    }
  }

  const points: [number, number][] = []

  for (const evt of events) {
    if (evt.origin) {
      const { originLngLat, waypointNodes, destLngLat } = normalizeRouteSequence(
        evt.origin,
        evt.location,
        evt.waypoints,
      )
      points.push(originLngLat, ...waypointNodes.map((w) => w.lngLat), destLngLat)
    } else {
      points.push([evt.location.lng, evt.location.lat])
    }
  }

  let minLng = Infinity
  let maxLng = -Infinity
  let minLat = Infinity
  let maxLat = -Infinity

  for (const [lng, lat] of points) {
    if (lng < minLng) minLng = lng
    if (lng > maxLng) maxLng = lng
    if (lat < minLat) minLat = lat
    if (lat > maxLat) maxLat = lat
  }

  const lngSpan = maxLng - minLng
  const latSpan = maxLat - minLat
  const isSinglePoint = lngSpan < 0.05 && latSpan < 0.05

  return {
    bounds: [
      [minLng, minLat],
      [maxLng, maxLat],
    ],
    isSinglePoint,
    center: [(minLng + maxLng) / 2, (minLat + maxLat) / 2],
  }
}
