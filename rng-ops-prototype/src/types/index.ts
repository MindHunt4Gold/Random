/* ------------------------------------------------------------------ *
 *  Domain model for the Prairie Horizon RNG operations prototype.
 *
 *  Facility ─┬─ Area ─┬─ Asset ─┬─ Instrument ── TrendSeries
 *            │        │         └─ Alarm
 *            │        └─ Alarm (area-level)
 *            └─ Event (audit / history stream)
 *
 *  Everything here is fictional and read-only. No write path exists.
 * ------------------------------------------------------------------ */

export type Severity = 'critical' | 'high' | 'medium' | 'low' | 'advisory'

/** Health roll-up used for areas, assets and the facility banner. */
export type HealthState = 'normal' | 'advisory' | 'warning' | 'alarm' | 'critical' | 'offline'

export type AlarmState = 'active-unack' | 'active-ack' | 'cleared-unack' | 'normal'

export type AssetKind =
  | 'digester' | 'tank' | 'pump' | 'valve' | 'blower' | 'compressor'
  | 'heat-exchanger' | 'analyzer' | 'flare' | 'dryer' | 'membrane'
  | 'boiler' | 'container' | 'skid' | 'loading-bay' | 'manifold' | 'agitator'

export type RunState = 'running' | 'stopped' | 'standby' | 'fault' | 'maintenance' | 'blocked'

export type Unit =
  | '°F' | 'psig' | 'psia' | 'scfm' | '%' | 'gal' | 'gal/hr' | 'ft' | 'A'
  | 'rpm' | 'hrs' | 'ppm' | 'mmBtu/hr' | 'kW' | '°F dp' | 'MMSCFD' | 'scf'

export interface Instrument {
  id: string                  // fictional tag, e.g. TT-2103
  name: string                // "Digester DG-2110 Gas Hood Temperature"
  assetId: string
  areaId: string
  unit: Unit
  value: number
  /** operating envelope — drives the colour of every readout in the UI */
  loLo?: number
  lo?: number
  hi?: number
  hiHi?: number
  /** typical band used to seed believable trend noise */
  nominal: number
  jitter: number
  /** slow drift applied by the simulator; used to stage the demo scenarios */
  drift?: number
  precision?: number
  kind: 'temperature' | 'pressure' | 'level' | 'flow' | 'analysis' | 'position'
      | 'speed' | 'current' | 'runtime' | 'dewpoint' | 'discrete'
  /** discrete instruments (smoke detectors, e-stops) read as text not numbers */
  discreteStates?: [normal: string, abnormal: string]
}

export interface Asset {
  id: string                  // DG-2110, PMP-1102 …
  name: string                // "Digester 1 Recirculation Pump A"
  kind: AssetKind
  areaId: string
  /** parent asset — lets the UI render a real equipment hierarchy */
  parentId?: string
  runState: RunState
  /** ids of assets immediately upstream / downstream in the process */
  upstream?: string[]
  downstream?: string[]
  manufacturerRef?: string
  runtimeHrs?: number
  lastService?: string
  /** placeholder document references — non-functional in the prototype */
  documents?: { label: string; kind: 'P&ID' | 'Datasheet' | 'O&M' | 'Loop' }[]
}

export interface Alarm {
  id: string
  tag: string                 // instrument or asset tag the alarm is bound to
  label: string               // operator-friendly description
  severity: Severity
  state: AlarmState
  areaId: string
  assetId: string
  instrumentId?: string
  /** ISO strings, all relative to the frozen demo "now" */
  activeSince: string
  ackAt?: string
  ackBy?: string
  clearedAt?: string
  /** condition text shown in the detail view, e.g. "94.7 °F > 92.0 °F for 5 min" */
  condition: string
  impact: string
  /** generic, fictional operator guidance — this prototype never commands equipment */
  checks: string[]
  /** other alarms believed to share a root cause */
  relatedAlarmIds?: string[]
  /** instrument tags worth trending alongside this alarm */
  relatedInstrumentIds?: string[]
  /** groups alarms into a single operator-facing incident */
  clusterId?: string
}

/** A correlated group of alarms presented to the operator as one situation. */
export interface AlarmCluster {
  id: string
  title: string
  summary: string
  areaId: string
  severity: Severity
  rootCauseHypothesis: string
  alarmIds: string[]
}

export interface PlantEvent {
  id: string
  at: string
  areaId: string
  assetId?: string
  alarmId?: string
  kind: 'alarm-raised' | 'alarm-ack' | 'alarm-cleared' | 'state-change'
      | 'setpoint' | 'operator-note' | 'maintenance' | 'batch'
  text: string
  actor?: string
  severity?: Severity
}

export interface Area {
  id: string
  name: string
  short: string
  /** route segment under /process */
  slug: string
  blurb: string
  /** ordering along the primary gas / slurry path, used by the overview flow */
  flowIndex: number
  kpis: { label: string; instrumentId?: string; value?: string; unit?: string }[]
  /** 3D anchor — where the camera flies to when this area is selected */
  anchor3d: [number, number, number]
}

export interface TrendPoint { t: number; v: number }
export type TrendWindow = '1h' | '8h' | '24h' | '7d'

export interface Facility {
  name: string
  operator: string
  location: string
  commissioned: string
  designCapacity: string
}
