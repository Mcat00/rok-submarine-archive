import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import maplibregl, { type GeoJSONSource } from 'maplibre-gl'
import { LocateFixed } from 'lucide-react'
import type { TimelineEvent } from '../types/archive'
import { buildRouteArc, computeEventsBounds, normalizeRouteEndpoints } from '../utils/geo'
import { createDarkNavalStyle } from '../utils/mapStyle'

interface ArchiveMapProps {
  events: TimelineEvent[]
  selectedEventId: string | null
  onSelectEvent: (event: TimelineEvent) => void
  panelOpen: boolean
  bucketId: string
}

interface TooltipState {
  event: TimelineEvent
  x: number
  y: number
}

const DARK_NAVAL_STYLE = createDarkNavalStyle()

export function ArchiveMap({
  events,
  selectedEventId,
  onSelectEvent,
  panelOpen,
  bucketId,
}: ArchiveMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<maplibregl.Map | null>(null)
  const markersRef = useRef<maplibregl.Marker[]>([])
  const [mapReady, setMapReady] = useState(false)
  const [tooltip, setTooltip] = useState<TooltipState | null>(null)
  const [hoveredEventId, setHoveredEventId] = useState<string | null>(null)

  const eventsRef = useRef(events)
  eventsRef.current = events
  const onSelectRef = useRef(onSelectEvent)
  onSelectRef.current = onSelectEvent
  const panelOpenRef = useRef(panelOpen)
  panelOpenRef.current = panelOpen

  const routes = useMemo(() => {
    return events
      .filter((evt): evt is TimelineEvent & { origin: NonNullable<TimelineEvent['origin']> } =>
        Boolean(evt.origin),
      )
      .map((evt) => ({
        event: evt,
        arc: buildRouteArc(evt.origin, evt.location, evt.waypoints),
      }))
  }, [events])

  const fitCurrentEvents = useCallback(
    (animate = true) => {
      const map = mapRef.current
      if (!map || eventsRef.current.length === 0) return

      const { bounds, isSinglePoint, center } = computeEventsBounds(eventsRef.current)
      const isDesktop = window.innerWidth >= 1024
      const rightPad = panelOpenRef.current && isDesktop ? 460 : 72

      if (isSinglePoint) {
        map.easeTo({
          center,
          zoom: 6.4,
          padding: { top: 90, bottom: 155, left: 72, right: rightPad },
          duration: animate ? 850 : 0,
        })
      } else {
        map.fitBounds(bounds, {
          padding: { top: 105, bottom: 165, left: 84, right: rightPad },
          maxZoom: 7.2,
          duration: animate ? 950 : 0,
        })
      }
    },
    [],
  )

  // Initialize MapLibre map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: DARK_NAVAL_STYLE,
      center: [128.4, 35.6],
      zoom: 5.8,
      minZoom: 1.4,
      maxZoom: 12,
      renderWorldCopies: true,
      attributionControl: false,
    })

    map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-left')
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'bottom-left')

    map.on('load', () => {
      map.addSource('routes', {
        type: 'geojson',
        data: { type: 'FeatureCollection', features: [] },
      })

      // Soft tactical glow under route arc
      map.addLayer({
        id: 'routes-glow',
        type: 'line',
        source: 'routes',
        layout: {
          'line-cap': 'round',
          'line-join': 'round',
        },
        paint: {
          'line-color': [
            'case',
            ['==', ['get', 'highlighted'], true],
            '#38bdf8',
            '#22d3ee',
          ],
          'line-width': [
            'case',
            ['==', ['get', 'highlighted'], true],
            9,
            6,
          ],
          'line-opacity': [
            'case',
            ['==', ['get', 'highlighted'], true],
            0.28,
            0.16,
          ],
          'line-blur': 4,
        },
      })

      // Crisp dashed/solid trajectory arc
      map.addLayer({
        id: 'routes-line',
        type: 'line',
        source: 'routes',
        layout: {
          'line-cap': 'round',
          'line-join': 'round',
        },
        paint: {
          'line-color': [
            'case',
            ['==', ['get', 'highlighted'], true],
            '#7dd3fc',
            '#38bdf8',
          ],
          'line-width': [
            'case',
            ['==', ['get', 'highlighted'], true],
            2.6,
            1.8,
          ],
          'line-dasharray': [2.2, 1.8],
          'line-opacity': 0.92,
        },
      })

      // Invisible wide hit layer for effortless hover & click on route lines
      map.addLayer({
        id: 'routes-hit',
        type: 'line',
        source: 'routes',
        layout: {
          'line-cap': 'round',
          'line-join': 'round',
        },
        paint: {
          'line-color': '#ffffff',
          'line-width': 20,
          'line-opacity': 0,
        },
      })

      map.on('mousemove', 'routes-hit', (e) => {
        const feature = e.features?.[0]
        const eventId = feature?.properties?.eventId as string | undefined
        if (!eventId) return
        const evt = eventsRef.current.find((item) => item.id === eventId)
        if (!evt) return
        map.getCanvas().style.cursor = 'pointer'
        setHoveredEventId(eventId)
        setTooltip({
          event: evt,
          x: e.point.x,
          y: e.point.y,
        })
      })

      map.on('mouseleave', 'routes-hit', () => {
        map.getCanvas().style.cursor = ''
        setHoveredEventId(null)
        setTooltip(null)
      })

      map.on('click', 'routes-hit', (e) => {
        const feature = e.features?.[0]
        const eventId = feature?.properties?.eventId as string | undefined
        if (!eventId) return
        const evt = eventsRef.current.find((item) => item.id === eventId)
        if (evt) {
          onSelectRef.current(evt)
        }
      })

      setMapReady(true)
    })

    mapRef.current = map

    return () => {
      markersRef.current.forEach((m) => m.remove())
      markersRef.current = []
      map.remove()
      mapRef.current = null
    }
  }, [])

  // Update route GeoJSON whenever routes, selection, or hover changes
  useEffect(() => {
    const map = mapRef.current
    if (!map || !mapReady) return
    const src = map.getSource('routes') as GeoJSONSource | undefined
    if (!src) return

    src.setData({
      type: 'FeatureCollection',
      features: routes.map(({ event, arc }) => ({
        type: 'Feature',
        properties: {
          eventId: event.id,
          highlighted: event.id === selectedEventId || event.id === hoveredEventId,
        },
        geometry: {
          type: 'LineString',
          coordinates: arc.coordinates,
        },
      })),
    })
  }, [routes, selectedEventId, hoveredEventId, mapReady])

  // Render markers (origin dots, directional arrowheads, and major/minor event markers)
  useEffect(() => {
    const map = mapRef.current
    if (!map || !mapReady) return

    markersRef.current.forEach((m) => m.remove())
    markersRef.current = []

    const showTooltipAtElement = (evt: TimelineEvent, el: HTMLElement) => {
      const rect = el.getBoundingClientRect()
      const containerRect = containerRef.current?.getBoundingClientRect()
      if (!containerRect) return
      setTooltip({
        event: evt,
        x: rect.left - containerRect.left + rect.width / 2,
        y: rect.top - containerRect.top,
      })
    }

    // 1. Origin dots and directional arrowheads for route events
    for (const { event, arc } of routes) {
      const isHighlighted = event.id === selectedEventId || event.id === hoveredEventId

      // Origin marker (hollow departing ring)
      const originEl = document.createElement('div')
      originEl.className = 'group relative flex items-center justify-center cursor-pointer'
      originEl.style.width = '22px'
      originEl.style.height = '22px'
      originEl.innerHTML = `
        <div class="h-2.5 w-2.5 rounded-full border-2 ${
          isHighlighted
            ? 'border-cyan-200 bg-[#070c14] shadow-[0_0_10px_rgba(56,189,248,0.8)]'
            : 'border-cyan-400/80 bg-[#070c14]'
        } transition-transform duration-200 group-hover:scale-125"></div>
        <span class="pointer-events-none absolute top-5 whitespace-nowrap rounded bg-[#070c14]/85 px-1.5 py-0.5 text-[10px] font-medium text-slate-300 border border-slate-700/60 backdrop-blur-sm">
          출발 · ${event.origin.name}
        </span>
      `

      originEl.addEventListener('mouseenter', () => {
        setHoveredEventId(event.id)
        showTooltipAtElement(event, originEl)
      })
      originEl.addEventListener('mouseleave', () => {
        setHoveredEventId(null)
        setTooltip(null)
      })
      originEl.addEventListener('click', (e) => {
        e.stopPropagation()
        onSelectRef.current(event)
      })

      const originMarker = new maplibregl.Marker({ element: originEl, anchor: 'center' })
        .setLngLat(arc.originLngLat)
        .addTo(map)
      markersRef.current.push(originMarker)

      // Intermediate waypoint markers (e.g. Guam on Jinhae -> Guam -> Hawaii)
      for (const wp of arc.waypointNodes) {
        const wpEl = document.createElement('div')
        wpEl.className = 'group relative flex items-center justify-center cursor-pointer'
        wpEl.style.width = '20px'
        wpEl.style.height = '20px'
        wpEl.innerHTML = `
          <div class="h-2.5 w-2.5 rotate-45 border ${
            isHighlighted
              ? 'border-amber-200 bg-amber-300/30 shadow-[0_0_8px_rgba(251,191,36,0.75)]'
              : 'border-amber-400/80 bg-[#070c14]'
          } transition-transform duration-200 group-hover:scale-125"></div>
          <span class="pointer-events-none absolute top-5 whitespace-nowrap rounded bg-[#070c14]/85 px-1.5 py-0.5 text-[10px] font-medium text-amber-200/90 border border-amber-400/35 backdrop-blur-sm">
            경유 · ${wp.name}
          </span>
        `
        wpEl.addEventListener('mouseenter', () => {
          setHoveredEventId(event.id)
          showTooltipAtElement(event, wpEl)
        })
        wpEl.addEventListener('mouseleave', () => {
          setHoveredEventId(null)
          setTooltip(null)
        })
        wpEl.addEventListener('click', (e) => {
          e.stopPropagation()
          onSelectRef.current(event)
        })

        const wpMarker = new maplibregl.Marker({ element: wpEl, anchor: 'center' })
          .setLngLat(wp.lngLat)
          .addTo(map)
        markersRef.current.push(wpMarker)
      }

      // Arrowhead marker placed at ~93% along curve so it clearly points into destination
      const arrowPoint = arc.coordinates[Math.floor(arc.coordinates.length * 0.93)]
      const arrowEl = document.createElement('div')
      arrowEl.className = 'pointer-events-none flex items-center justify-center'
      arrowEl.style.width = '20px'
      arrowEl.style.height = '20px'
      arrowEl.innerHTML = `
        <svg viewBox="0 0 16 16" width="16" height="16" style="transform: rotate(${arc.endBearingDeg}deg); filter: drop-shadow(0 0 6px rgba(56,189,248,0.85));">
          <path d="M2 3 L14 8 L2 13 L5.2 8 Z" fill="${isHighlighted ? '#bae6fd' : '#38bdf8'}" />
        </svg>
      `
      const arrowMarker = new maplibregl.Marker({ element: arrowEl, anchor: 'center' })
        .setLngLat(arrowPoint)
        .addTo(map)
      markersRef.current.push(arrowMarker)
    }

    // 2. Primary event destination markers (major vs minor visual differentiation)
    for (const evt of events) {
      const isMajor = evt.importance === 'major'
      const isSelected = evt.id === selectedEventId
      const isHovered = evt.id === hoveredEventId
      const isOperation = evt.category === 'operation'

      // Match unwrapped destination longitude if this event has a trans-Pacific route
      const lngLat: [number, number] = evt.origin
        ? normalizeRouteEndpoints(evt.origin, evt.location, evt.waypoints).destLngLat
        : [evt.location.lng, evt.location.lat]

      const el = document.createElement('button')
      el.type = 'button'
      el.setAttribute('aria-label', `${evt.displayDate} ${evt.title}`)
      el.className =
        'group relative flex items-center justify-center cursor-pointer focus:outline-none'
      el.style.width = isMajor ? '34px' : '24px'
      el.style.height = isMajor ? '34px' : '24px'

      if (isMajor) {
        const ringColor = isOperation
          ? 'border-amber-400/70'
          : 'border-cyan-400/75'
        const coreColor = isOperation
          ? 'bg-amber-300 shadow-[0_0_16px_rgba(251,191,36,0.9)]'
          : 'bg-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.9)]'
        const pulseColor = isOperation ? 'border-amber-400/60' : 'border-cyan-400/60'

        el.innerHTML = `
          ${
            isSelected || isHovered
              ? `<span class="sonar-ring pointer-events-none absolute h-7 w-7 rounded-full border ${pulseColor}"></span>`
              : `<span class="pointer-events-none absolute h-6 w-6 rounded-full border ${ringColor} opacity-45 group-hover:opacity-85 transition-opacity"></span>`
          }
          <span class="relative flex h-4 w-4 items-center justify-center rounded-full border ${
            isSelected ? 'border-white scale-115' : ringColor
          } bg-[#070c14]/90 transition-transform duration-150 group-hover:scale-115">
            <span class="h-2 w-2 rounded-full ${coreColor}"></span>
          </span>
          <span class="pointer-events-none absolute top-7 whitespace-nowrap rounded border ${
            isSelected
              ? 'border-cyan-400/50 bg-[#0b1526]/95 text-cyan-100'
              : 'border-slate-700/60 bg-[#070c14]/85 text-slate-200'
          } px-2 py-0.5 text-[11px] font-medium backdrop-blur-sm shadow-md">
            ${evt.location.name}
          </span>
        `
      } else {
        // Minor event: noticeably smaller, calmer slate/muted marker
        el.innerHTML = `
          <span class="relative flex h-3 w-3 items-center justify-center rounded-full border ${
            isSelected
              ? 'border-slate-200 bg-slate-300 scale-125'
              : 'border-slate-400/75 bg-slate-900/90 group-hover:border-slate-200 group-hover:scale-120'
          } transition-transform duration-150">
            <span class="h-1.5 w-1.5 rounded-full ${isSelected ? 'bg-[#070c14]' : 'bg-slate-400'}"></span>
          </span>
          <span class="pointer-events-none absolute top-6 whitespace-nowrap rounded border border-slate-700/50 bg-[#070c14]/75 px-1.5 py-0.5 text-[10px] text-slate-400 backdrop-blur-sm">
            ${evt.location.name}
          </span>
        `
      }

      el.addEventListener('mouseenter', () => {
        setHoveredEventId(evt.id)
        showTooltipAtElement(evt, el)
      })
      el.addEventListener('mouseleave', () => {
        setHoveredEventId(null)
        setTooltip(null)
      })
      el.addEventListener('click', (e) => {
        e.stopPropagation()
        onSelectRef.current(evt)
      })

      const marker = new maplibregl.Marker({ element: el, anchor: 'center' })
        .setLngLat(lngLat)
        .addTo(map)
      markersRef.current.push(marker)
    }
  }, [events, routes, selectedEventId, hoveredEventId, mapReady])

  // Smoothly refit camera whenever the time bucket changes
  useEffect(() => {
    if (!mapReady) return
    setTooltip(null)
    setHoveredEventId(null)
    fitCurrentEvents(true)
  }, [bucketId, mapReady, fitCurrentEvents])

  // Also subtly adjust padding when the right detail panel opens/closes
  useEffect(() => {
    if (!mapReady) return
    fitCurrentEvents(true)
  }, [panelOpen, mapReady, fitCurrentEvents])

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#070c14]">
      <div ref={containerRef} className="h-full w-full" />

      {/* Subtle editorial edge vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_64%,rgba(4,8,15,0.42)_100%)]" />

      {/* Compact tactical legend & refit control (top-left below header) */}
      <div className="fixed left-4 sm:left-6 top-[78px] z-10 flex flex-col gap-2">
        <div className="flex items-center gap-3 rounded-md border border-slate-700/45 bg-[#09101d]/80 px-3 py-1.5 text-[11px] text-slate-300 backdrop-blur-md">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border border-cyan-400 bg-cyan-300/80 shadow-[0_0_8px_rgba(34,211,238,0.7)]" />
            <span>핵심 사건</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-400">
            <span className="h-2 w-2 rounded-full border border-slate-400 bg-slate-500" />
            <span>세부 기록</span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-slate-400">
            <span className="inline-block w-4 border-t border-dashed border-cyan-400" />
            <span>이동 경로</span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => fitCurrentEvents(true)}
          className="self-start inline-flex items-center gap-1.5 rounded-md border border-slate-700/50 bg-[#09101d]/80 px-2.5 py-1.5 text-[11px] text-slate-300 hover:border-cyan-400/45 hover:text-cyan-200 backdrop-blur-md transition-colors cursor-pointer"
        >
          <LocateFixed className="h-3.5 w-3.5" />
          현재 위치로 이동
        </button>
      </div>

      {/* Hover Tooltip (Level 0: Title + Exact Date) */}
      {tooltip && (
        <div
          className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-[calc(100%+14px)] max-w-[290px]"
          style={{ left: tooltip.x, top: tooltip.y }}
        >
          <div className="rounded-md border border-slate-600/70 bg-[#0a1324]/95 px-3 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.6)] backdrop-blur-md">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] font-mono font-medium text-cyan-300 tabular-nums">
                {tooltip.event.displayDate}
              </span>
              <span
                className={`text-[10px] font-mono uppercase tracking-wider ${
                  tooltip.event.importance === 'major' ? 'text-amber-300/90' : 'text-slate-400'
                }`}
              >
                {tooltip.event.importance === 'major' ? 'MAJOR' : 'MINOR'}
              </span>
            </div>
            <p className="mt-1 text-xs font-semibold leading-snug text-slate-100">
              {tooltip.event.title}
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              {tooltip.event.origin
                ? [
                    tooltip.event.origin.name,
                    ...(tooltip.event.waypoints ?? []).map((w) => w.name),
                    tooltip.event.location.name,
                  ].join(' → ')
                : tooltip.event.location.name}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
