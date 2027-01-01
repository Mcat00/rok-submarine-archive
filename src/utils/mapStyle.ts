import type { FeatureCollection, LineString } from 'geojson'
import type { StyleSpecification } from 'maplibre-gl'

/**
 * Generates a subtle 15-degree nautical latitude/longitude graticule
 * to reinforce the modern electronic naval chart aesthetic.
 */
function createGraticuleGeoJSON(): FeatureCollection<LineString> {
  const features: FeatureCollection<LineString>['features'] = []

  // Meridians (every 15 deg longitude)
  for (let lng = -180; lng <= 180; lng += 15) {
    const coords: [number, number][] = []
    for (let lat = -80; lat <= 80; lat += 4) {
      coords.push([lng, lat])
    }
    features.push({
      type: 'Feature',
      properties: { kind: lng === 0 || Math.abs(lng) === 180 ? 'major' : 'minor' },
      geometry: { type: 'LineString', coordinates: coords },
    })
  }

  // Parallels (every 15 deg latitude)
  for (let lat = -75; lat <= 75; lat += 15) {
    const coords: [number, number][] = []
    for (let lng = -180; lng <= 180; lng += 5) {
      coords.push([lng, lat])
    }
    features.push({
      type: 'Feature',
      properties: { kind: lat === 0 ? 'major' : 'minor' },
      geometry: { type: 'LineString', coordinates: coords },
    })
  }

  return {
    type: 'FeatureCollection',
    features,
  }
}

const KOREAN_NAME_EXPR = [
  'coalesce',
  ['get', 'name:ko'],
  ['get', 'name:en'],
  ['get', 'name'],
]

/**
 * 100% Free, Zero-API-Key Dark Naval Tactical Vector Style
 * Powered by OpenFreeMap (open-source OpenMapTiles vector tiles) + custom graticule.
 */
export function createDarkNavalStyle(): StyleSpecification {
  return {
    version: 8,
    name: 'ROK Submarine Archive Dark Naval Chart',
    glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
    sources: {
      openmaptiles: {
        type: 'vector',
        url: 'https://tiles.openfreemap.org/planet',
        attribution: '&copy; OpenStreetMap contributors &copy; OpenFreeMap',
      },
      graticule: {
        type: 'geojson',
        data: createGraticuleGeoJSON(),
      },
    },
    layers: [
      // Land canvas base — clearly lifted slate tone for strong land/sea separation
      {
        id: 'land-base',
        type: 'background',
        paint: {
          'background-color': '#1d2b3e',
        },
      },
      // Subtle landcover shading for geographic depth
      {
        id: 'landcover-subtle',
        type: 'fill',
        source: 'openmaptiles',
        'source-layer': 'landcover',
        minzoom: 5,
        paint: {
          'fill-color': '#233349',
          'fill-opacity': 0.45,
        },
      },
      // Subtle urban footprint at higher zoom (e.g., Jinhae, Geoje, Ulsan, Kiel)
      {
        id: 'landuse-urban',
        type: 'fill',
        source: 'openmaptiles',
        'source-layer': 'landuse',
        minzoom: 7,
        filter: ['==', ['get', 'class'], 'residential'],
        paint: {
          'fill-color': '#2a3d57',
          'fill-opacity': 0.55,
        },
      },
      // Deep abyssal naval ocean & coastal water
      {
        id: 'water-fill',
        type: 'fill',
        source: 'openmaptiles',
        'source-layer': 'water',
        filter: [
          'all',
          ['match', ['geometry-type'], ['MultiPolygon', 'Polygon'], true, false],
          ['!=', ['get', 'brunnel'], 'tunnel'],
        ],
        paint: {
          'fill-color': '#07111f',
        },
      },
      // Subtle nautical lat/lng graticule over ocean & world
      {
        id: 'nautical-graticule',
        type: 'line',
        source: 'graticule',
        paint: {
          'line-color': '#2c4c73',
          'line-width': ['case', ['==', ['get', 'kind'], 'major'], 0.9, 0.55],
          'line-opacity': ['case', ['==', ['get', 'kind'], 'major'], 0.34, 0.2],
          'line-dasharray': [3, 4],
        },
      },
      // Soft illuminated coastal shelf halo so shorelines pop cleanly
      {
        id: 'water-coast-glow',
        type: 'line',
        source: 'openmaptiles',
        'source-layer': 'water',
        filter: [
          'all',
          ['match', ['geometry-type'], ['MultiPolygon', 'Polygon'], true, false],
          ['!=', ['get', 'brunnel'], 'tunnel'],
        ],
        paint: {
          'line-color': '#38bdf8',
          'line-width': ['interpolate', ['linear'], ['zoom'], 2, 2.6, 8, 4.8],
          'line-blur': 2.4,
          'line-opacity': 0.16,
        },
      },
      // Crisp electronic nautical chart coastline edge
      {
        id: 'water-coastline',
        type: 'line',
        source: 'openmaptiles',
        'source-layer': 'water',
        filter: [
          'all',
          ['match', ['geometry-type'], ['MultiPolygon', 'Polygon'], true, false],
          ['!=', ['get', 'brunnel'], 'tunnel'],
        ],
        paint: {
          'line-color': '#4b749e',
          'line-width': ['interpolate', ['linear'], ['zoom'], 2, 1.0, 8, 1.6],
          'line-opacity': 0.95,
        },
      },
      // Major rivers / waterways
      {
        id: 'waterway-line',
        type: 'line',
        source: 'openmaptiles',
        'source-layer': 'waterway',
        minzoom: 6,
        paint: {
          'line-color': '#0c1b2e',
          'line-width': ['interpolate', ['linear'], ['zoom'], 6, 0.75, 11, 2.0],
        },
      },
      // Subtle regional boundaries (provinces/states)
      {
        id: 'boundary-admin-regional',
        type: 'line',
        source: 'openmaptiles',
        'source-layer': 'boundary',
        minzoom: 5,
        filter: [
          'all',
          ['>=', ['get', 'admin_level'], 3],
          ['<=', ['get', 'admin_level'], 6],
          ['!=', ['get', 'maritime'], 1],
          ['!=', ['get', 'disputed'], 1],
        ],
        paint: {
          'line-color': '#314866',
          'line-width': 0.75,
          'line-dasharray': [3, 2],
        },
      },
      // National borders
      {
        id: 'boundary-admin-country',
        type: 'line',
        source: 'openmaptiles',
        'source-layer': 'boundary',
        filter: [
          'all',
          ['==', ['get', 'admin_level'], 2],
          ['!=', ['get', 'maritime'], 1],
          ['!=', ['get', 'disputed'], 1],
        ],
        paint: {
          'line-color': '#4a678c',
          'line-width': ['interpolate', ['linear'], ['zoom'], 2, 0.85, 7, 1.35],
        },
      },
      // Whisper-quiet major roads only when zoomed in near shipyards/bases
      {
        id: 'roads-major',
        type: 'line',
        source: 'openmaptiles',
        'source-layer': 'transportation',
        minzoom: 8,
        filter: ['match', ['get', 'class'], ['motorway', 'trunk', 'primary'], true, false],
        paint: {
          'line-color': '#2e435e',
          'line-width': ['interpolate', ['linear'], ['zoom'], 8, 0.6, 12, 1.6],
          'line-opacity': 0.7,
        },
      },
      // Ocean & Sea labels (Korean prioritized)
      {
        id: 'label-water',
        type: 'symbol',
        source: 'openmaptiles',
        'source-layer': 'water_name',
        filter: ['match', ['geometry-type'], ['MultiPoint', 'Point'], true, false],
        layout: {
          'text-field': KOREAN_NAME_EXPR as never,
          'text-font': ['Noto Sans Italic'],
          'text-size': ['interpolate', ['linear'], ['zoom'], 2, 10.5, 6, 13],
          'text-letter-spacing': 0.14,
          'text-max-width': 8,
        },
        paint: {
          'text-color': '#5c8cb8',
          'text-halo-color': '#07111f',
          'text-halo-width': 1.3,
          'text-opacity': 0.9,
        },
      },
      // Country labels
      {
        id: 'label-country',
        type: 'symbol',
        source: 'openmaptiles',
        'source-layer': 'place',
        minzoom: 2,
        maxzoom: 8,
        filter: ['==', ['get', 'class'], 'country'],
        layout: {
          'text-field': KOREAN_NAME_EXPR as never,
          'text-font': ['Noto Sans Regular'],
          'text-size': ['interpolate', ['linear'], ['zoom'], 2, 10.5, 5, 13],
          'text-letter-spacing': 0.12,
          'text-transform': 'uppercase',
          'text-max-width': 8,
        },
        paint: {
          'text-color': '#96b0ce',
          'text-halo-color': '#141f2f',
          'text-halo-width': 1.5,
        },
      },
      // Major city / capital labels
      {
        id: 'label-city',
        type: 'symbol',
        source: 'openmaptiles',
        'source-layer': 'place',
        minzoom: 4.5,
        filter: ['==', ['get', 'class'], 'city'],
        layout: {
          'text-field': KOREAN_NAME_EXPR as never,
          'text-font': ['Noto Sans Regular'],
          'text-size': ['interpolate', ['linear'], ['zoom'], 5, 10.5, 9, 13],
          'text-max-width': 7,
        },
        paint: {
          'text-color': '#adc3dc',
          'text-halo-color': '#141f2f',
          'text-halo-width': 1.4,
        },
      },
    ],
  }
}
