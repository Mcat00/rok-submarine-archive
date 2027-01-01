export type EventCategory =
  | 'acquisition'
  | 'construction'
  | 'operation'
  | 'organization'
  | 'export'
  | 'milestone'

export type EventImportance = 'major' | 'minor'

export type SubmarineStatus = 'active' | 'decommissioned' | 'trials' | 'training'

export interface SubmarineClass {
  id: string
  nameKo: string
  code: string
  era: string
  displacementSurface: string
  displacementSubmerged: string
  length: string
  beam: string
  propulsion: string
  armament: string[]
  crew: string
  designSummary: string
  silhouetteId: string
}

export interface Submarine {
  id: string
  hullNumber: string
  nameKo: string
  classId: string
  builder: string
  launchedDate?: string
  commissionedDate?: string
  decommissionedDate?: string
  status: SubmarineStatus
  summary: string
}

export interface GeoPoint {
  name: string
  lat: number
  lng: number
}

export interface EventSource {
  label: string
  url?: string
}

export interface TimelineEvent {
  id: string
  date: string
  displayDate: string
  title: string
  summary: string
  description: string
  category: EventCategory
  importance: EventImportance
  operationName?: string
  location: GeoPoint
  origin?: GeoPoint
  waypoints?: GeoPoint[]
  submarineIds: string[]
  sources: EventSource[]
}

export interface ArchiveDataset {
  classes: SubmarineClass[]
  submarines: Submarine[]
  events: TimelineEvent[]
}

export interface TimelineBucket {
  id: string
  granularity: 'year' | 'month'
  year: string
  month?: string
  label: string
  events: TimelineEvent[]
  hasMajor: boolean
  hasRoute: boolean
}
