import rawClasses from './classes.json'
import rawEvents from './events.json'
import rawSubmarines from './submarines.json'
import type { ArchiveDataset, Submarine, SubmarineClass, TimelineEvent } from '../types/archive'

export const archiveData: ArchiveDataset = {
  classes: rawClasses as SubmarineClass[],
  submarines: rawSubmarines as Submarine[],
  events: rawEvents as TimelineEvent[],
}

export const classById = new Map<string, SubmarineClass>(
  archiveData.classes.map((cls) => [cls.id, cls]),
)

export const submarineById = new Map<string, Submarine>(
  archiveData.submarines.map((sub) => [sub.id, sub]),
)

export const eventById = new Map<string, TimelineEvent>(
  archiveData.events.map((evt) => [evt.id, evt]),
)
