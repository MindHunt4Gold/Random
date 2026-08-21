import type { AssetKind } from '@/types'

/* ------------------------------------------------------------------ *
 *  Simplified site plan for the digital-twin view.
 *
 *  This is a *navigational* model, not an engineering model: block
 *  geometry placed on a real-ish site grid so an operator can answer
 *  "where is that, and what is next to it?" in one look.
 *
 *  Axes: +X east, +Z south (toward camera at default heading), +Y up.
 *  1 unit ≈ 1 metre.
 * ------------------------------------------------------------------ */

export type Shape = 'cylinder' | 'dome-tank' | 'box' | 'stack' | 'canopy' | 'skid'

export interface Node3D {
  /** matching Asset id where one exists, so clicks resolve to real assets */
  id: string
  areaId: string
  label: string
  kind: AssetKind
  shape: Shape
  position: [number, number, number]
  /** box: [w,h,d] · cylinder/stack/dome-tank: [radius, height] */
  size: [number, number, number] | [number, number]
  /** drawn slightly larger and labelled at all zoom levels */
  major?: boolean
  rotationY?: number
}

export const NODES: Node3D[] = [
  /* ---- Manure handling ---- */
  { id: 'TK-1109', areaId: 'AR-MH', label: 'Day Tank TK-1109', kind: 'tank', shape: 'dome-tank', position: [-44, 0, 12], size: [5, 8], major: true },
  { id: 'PMP-1101', areaId: 'AR-MH', label: 'PMP-1101', kind: 'pump', shape: 'skid', position: [-36, 0, 16], size: [2.4, 1.6, 2] },
  { id: 'MAN-1100', areaId: 'AR-MM', label: 'Substrate Manifold', kind: 'manifold', shape: 'box', position: [-32, 0, 8], size: [7, 2.2, 3], major: true },
  { id: 'PMP-1102', areaId: 'AR-MM', label: 'PMP-1102', kind: 'pump', shape: 'skid', position: [-32, 0, 13], size: [2.4, 1.6, 2] },

  /* ---- Digesters ---- */
  { id: 'DG-2110', areaId: 'AR-DG1', label: 'Digester 1 · DG-2110', kind: 'digester', shape: 'dome-tank', position: [-16, 0, 0], size: [10, 9], major: true },
  { id: 'BLW-2101', areaId: 'AR-DG1', label: 'BLW-2101', kind: 'blower', shape: 'box', position: [-22, 12.1, -4], size: [1.6, 1.4, 1.6] },
  { id: 'BLW-2102', areaId: 'AR-DG1', label: 'BLW-2102', kind: 'blower', shape: 'box', position: [-16, 12.6, -6], size: [1.6, 1.4, 1.6] },
  { id: 'BLW-2103', areaId: 'AR-DG1', label: 'BLW-2103', kind: 'blower', shape: 'box', position: [-10, 12.1, -4], size: [1.6, 1.4, 1.6] },
  { id: 'PMP-1103', areaId: 'AR-DG1', label: 'PMP-1103', kind: 'pump', shape: 'skid', position: [-24, 0, 9], size: [2.6, 1.8, 2.2] },
  { id: 'PMP-1104', areaId: 'AR-DG1', label: 'PMP-1104', kind: 'pump', shape: 'skid', position: [-20, 0, 10], size: [2.6, 1.8, 2.2] },

  { id: 'DG-2210', areaId: 'AR-DG2', label: 'Digester 2 · DG-2210', kind: 'digester', shape: 'dome-tank', position: [10, 0, 0], size: [10, 9], major: true },
  { id: 'BLW-2201', areaId: 'AR-DG2', label: 'BLW-2201', kind: 'blower', shape: 'box', position: [5, 12.4, -4], size: [1.6, 1.4, 1.6] },
  { id: 'BLW-2202', areaId: 'AR-DG2', label: 'BLW-2202', kind: 'blower', shape: 'box', position: [15, 12.4, -4], size: [1.6, 1.4, 1.6] },
  { id: 'PMP-1203', areaId: 'AR-DG2', label: 'PMP-1203', kind: 'pump', shape: 'skid', position: [3, 0, 9], size: [2.6, 1.8, 2.2] },

  /* ---- Utilities: the containers that carry the Scenario A story ---- */
  { id: 'CNT-4101', areaId: 'AR-UT', label: 'Technical Container A', kind: 'container', shape: 'box', position: [-16, 0, 15], size: [12, 3.2, 3.2], major: true },
  { id: 'CNT-4102', areaId: 'AR-UT', label: 'Boiler Container', kind: 'container', shape: 'box', position: [-2, 0, 15], size: [10, 3.2, 3.2], major: true },
  { id: 'FAN-4110', areaId: 'AR-UT', label: 'FAN-4110', kind: 'blower', shape: 'box', position: [-10.6, 3.2, 15], size: [1.4, 1.2, 1.4] },
  { id: 'SKD-4350', areaId: 'AR-UT', label: 'Instrument Air', kind: 'skid', shape: 'skid', position: [8, 0, 16], size: [3.6, 2.2, 2.6] },

  /* ---- Flare ---- */
  { id: 'FL-3510', areaId: 'AR-FL', label: 'Flare FL-3510', kind: 'flare', shape: 'stack', position: [-16, 0, -30], size: [2.4, 16], major: true },
  { id: 'AN-3508', areaId: 'AR-FL', label: 'AN-3508', kind: 'analyzer', shape: 'skid', position: [-10, 0, -28], size: [1.8, 2, 1.6] },

  /* ---- Gas upgrade ---- */
  { id: 'MEM-5510', areaId: 'AR-GU', label: 'Upgrading Skid MEM-5510', kind: 'membrane', shape: 'box', position: [30, 0, -12], size: [13, 4.6, 6], major: true },
  { id: 'CMP-5505', areaId: 'AR-GU', label: 'CMP-5505', kind: 'compressor', shape: 'skid', position: [30, 0, -5], size: [5, 2.6, 3.2] },
  { id: 'XV-5530', areaId: 'AR-GU', label: 'XV-5530', kind: 'valve', shape: 'box', position: [35.5, 4.6, -12], size: [1.2, 1.2, 1.2] },

  /* ---- Dehydration ---- */
  { id: 'DRY-6301', areaId: 'AR-GD', label: 'Tower 1 · DRY-6301', kind: 'dryer', shape: 'cylinder', position: [42, 0, 2], size: [1.7, 9], major: true },
  { id: 'DRY-6302', areaId: 'AR-GD', label: 'Tower 2 · DRY-6302', kind: 'dryer', shape: 'cylinder', position: [46, 0, 2], size: [1.7, 9] },
  { id: 'SKD-6305', areaId: 'AR-GD', label: 'Regen Package', kind: 'skid', shape: 'box', position: [44, 0, 8], size: [6, 3, 4], major: true },
  { id: 'AN-6310', areaId: 'AR-GD', label: 'AN-6310', kind: 'analyzer', shape: 'skid', position: [39, 0, 7], size: [1.6, 2, 1.4] },

  /* ---- Compression ---- */
  { id: 'CMP-8102', areaId: 'AR-CP', label: 'Compressor CMP-8102', kind: 'compressor', shape: 'box', position: [42, 0, 22], size: [12, 5, 8], major: true },
  { id: 'HX-8130', areaId: 'AR-CP', label: 'HX-8130', kind: 'heat-exchanger', shape: 'box', position: [42, 5, 22], size: [8, 1.2, 5] },
  { id: 'SKD-8140', areaId: 'AR-CP', label: 'Lube Oil Skid', kind: 'skid', shape: 'skid', position: [35, 0, 24], size: [3, 2.2, 2.6] },

  /* ---- Chromatographs ---- */
  { id: 'AN-7201', areaId: 'AR-CH', label: 'Custody GC AN-7201', kind: 'analyzer', shape: 'box', position: [28, 0, 26], size: [4, 2.8, 3], major: true },
  { id: 'AN-7202', areaId: 'AR-CH', label: 'Process GC AN-7202', kind: 'analyzer', shape: 'box', position: [28, 0, 31], size: [4, 2.8, 3] },

  /* ---- Truck loading ---- */
  { id: 'BAY-9101', areaId: 'AR-TL', label: 'Loading Bay 1', kind: 'loading-bay', shape: 'canopy', position: [12, 0, 38], size: [14, 5, 8], major: true },
  { id: 'BAY-9102', areaId: 'AR-TL', label: 'Loading Bay 2', kind: 'loading-bay', shape: 'canopy', position: [-4, 0, 38], size: [14, 5, 8] },
]

/** Simplified pipe corridors — enough to read the process path from the air. */
export interface Pipe3D {
  from: [number, number, number]
  to: [number, number, number]
  kind: 'gas' | 'slurry' | 'hot' | 'cold'
  radius?: number
}

export const PIPES: Pipe3D[] = [
  // substrate: day tank → manifold → both digesters
  { from: [-40, 1.2, 14], to: [-32, 1.2, 12], kind: 'slurry' },
  { from: [-32, 1.2, 12], to: [-32, 1.2, 8], kind: 'slurry' },
  { from: [-30, 1.2, 6], to: [-24, 1.2, 2], kind: 'slurry' },
  { from: [-30, 1.2, 8], to: [4, 1.2, 8], kind: 'slurry' },
  { from: [4, 1.2, 8], to: [4, 1.2, 3], kind: 'slurry' },

  // heating loop: boiler container → technical container → digester 1
  { from: [-4, 2.2, 15], to: [-10, 2.2, 15], kind: 'hot' },
  { from: [-19, 2.2, 13.4], to: [-19, 2.2, 7], kind: 'hot' },
  { from: [-13, 2.2, 13.4], to: [-13, 2.2, 7], kind: 'cold' },

  // biogas headers: digesters → upgrading, and the flare relief leg
  { from: [-16, 10.5, -6], to: [-16, 10.5, -24], kind: 'gas' },
  { from: [-8, 10.5, -2], to: [24, 10.5, -10], kind: 'gas' },
  { from: [10, 10.5, -6], to: [24, 10.5, -11], kind: 'gas' },

  // product path: upgrade → dehydration → compression → loading
  { from: [36, 3.5, -10], to: [42, 3.5, 0], kind: 'gas' },
  { from: [44, 3.5, 6], to: [44, 3.5, 18], kind: 'gas' },
  { from: [38, 3.5, 24], to: [30, 3.5, 26], kind: 'gas' },
  { from: [28, 3.0, 29], to: [16, 3.0, 36], kind: 'gas' },
]

/** Ground-plane zone markers drawn under each area. */
export const ZONES: { areaId: string; center: [number, number]; size: [number, number]; label: string }[] = [
  { areaId: 'AR-MH', center: [-40, 13], size: [18, 16], label: 'Manure Handling' },
  { areaId: 'AR-MM', center: [-31, 9], size: [12, 14], label: 'Manifold' },
  { areaId: 'AR-DG1', center: [-18, 2], size: [26, 26], label: 'Digester 1' },
  { areaId: 'AR-DG2', center: [10, 2], size: [24, 24], label: 'Digester 2' },
  { areaId: 'AR-FL', center: [-14, -29], size: [18, 14], label: 'Flare' },
  { areaId: 'AR-GU', center: [30, -9], size: [20, 18], label: 'Gas Upgrade' },
  { areaId: 'AR-GD', center: [43, 5], size: [16, 18], label: 'Dehydration' },
  { areaId: 'AR-CP', center: [41, 23], size: [20, 16], label: 'Compression' },
  { areaId: 'AR-CH', center: [28, 29], size: [12, 16], label: 'Chromatographs' },
  { areaId: 'AR-TL', center: [4, 38], size: [36, 14], label: 'Truck Loading' },
  { areaId: 'AR-UT', center: [-6, 15], size: [34, 10], label: 'Utilities' },
]

export const nodeById = (id: string) => NODES.find((n) => n.id === id)
export const nodesInArea = (areaId: string) => NODES.filter((n) => n.areaId === areaId)
