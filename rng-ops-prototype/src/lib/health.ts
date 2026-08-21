import type { Alarm, HealthState, Instrument, Severity } from '@/types'
import { ALARMS, isActive } from '@/data/alarms'
import { INSTRUMENTS } from '@/data/instruments'
import { ASSETS } from '@/data/assets'

/* ------------------------------------------------------------------ *
 *  Every colour in the UI resolves through this file.
 *
 *  One rule, applied consistently: an area/asset is as unhealthy as its
 *  worst active alarm. Nothing gets its colour from anywhere else.
 * ------------------------------------------------------------------ */

export const SEVERITY_ORDER: Severity[] = ['critical', 'high', 'medium', 'low', 'advisory']
export const SEVERITY_RANK: Record<Severity, number> = { critical: 5, high: 4, medium: 3, low: 2, advisory: 1 }

export const SEVERITY_LABEL: Record<Severity, string> = {
  critical: 'Critical', high: 'High', medium: 'Medium', low: 'Low', advisory: 'Advisory',
}

/** token names, not literal colours — the theme decides the actual value */
export const SEVERITY_TOKEN: Record<Severity, 'crit' | 'high' | 'warn' | 'info' | 'idle'> = {
  critical: 'crit', high: 'high', medium: 'warn', low: 'info', advisory: 'idle',
}

export const HEALTH_TOKEN: Record<HealthState, 'crit' | 'high' | 'warn' | 'info' | 'ok' | 'idle'> = {
  critical: 'crit', alarm: 'high', warning: 'warn', advisory: 'info', normal: 'ok', offline: 'idle',
}

export const HEALTH_LABEL: Record<HealthState, string> = {
  critical: 'Critical', alarm: 'Alarm', warning: 'Warning', advisory: 'Advisory', normal: 'Normal', offline: 'Offline',
}

export function severityToHealth(s: Severity): HealthState {
  switch (s) {
    case 'critical': return 'critical'
    case 'high': return 'alarm'
    case 'medium': return 'warning'
    case 'low': return 'advisory'
    case 'advisory': return 'advisory'
  }
}

export function worstSeverity(alarms: Alarm[]): Severity | null {
  let worst: Severity | null = null
  for (const a of alarms) {
    if (!isActive(a)) continue
    if (!worst || SEVERITY_RANK[a.severity] > SEVERITY_RANK[worst]) worst = a.severity
  }
  return worst
}

export function healthOf(alarms: Alarm[]): HealthState {
  const w = worstSeverity(alarms)
  return w ? severityToHealth(w) : 'normal'
}

export function areaHealth(areaId: string): HealthState {
  return healthOf(ALARMS.filter((a) => a.areaId === areaId))
}

export function assetHealth(assetId: string): HealthState {
  const direct = ALARMS.filter((a) => a.assetId === assetId)
  const kids = ASSETS.filter((a) => a.parentId === assetId).map((a) => a.id)
  const inherited = ALARMS.filter((a) => kids.includes(a.assetId))
  return healthOf([...direct, ...inherited])
}

export function facilityHealth(): HealthState {
  return healthOf(ALARMS)
}

/** Counts by severity across the active alarm set. */
export function alarmCounts(alarms: Alarm[] = ALARMS) {
  const active = alarms.filter(isActive)
  const counts = { critical: 0, high: 0, medium: 0, low: 0, advisory: 0 } as Record<Severity, number>
  for (const a of active) counts[a.severity]++
  return {
    counts,
    total: active.length,
    unacked: active.filter((a) => a.state === 'active-unack').length,
    acked: active.filter((a) => a.state === 'active-ack').length,
  }
}

/* ---------------- instrument value banding ---------------- */

export type Band = 'loLo' | 'lo' | 'normal' | 'hi' | 'hiHi'

export function bandOf(inst: Instrument, value = inst.value): Band {
  if (inst.hiHi !== undefined && value >= inst.hiHi) return 'hiHi'
  if (inst.loLo !== undefined && value <= inst.loLo) return 'loLo'
  if (inst.hi !== undefined && value >= inst.hi) return 'hi'
  if (inst.lo !== undefined && value <= inst.lo) return 'lo'
  return 'normal'
}

export const BAND_TOKEN: Record<Band, 'crit' | 'warn' | 'ok'> = {
  hiHi: 'crit', loLo: 'crit', hi: 'warn', lo: 'warn', normal: 'ok',
}

/** true when the reading is outside its normal operating envelope */
export const isOffNormal = (inst: Instrument, value = inst.value) => bandOf(inst, value) !== 'normal'

/** Instruments currently reading off-normal, worst first — powers "what's abnormal" panels. */
export function offNormalInstruments(areaId?: string) {
  return INSTRUMENTS.filter((i) => (areaId ? i.areaId === areaId : true))
    .filter((i) => i.kind !== 'discrete' && isOffNormal(i))
    .sort((a, b) => {
      const rank = (x: typeof a) => (BAND_TOKEN[bandOf(x)] === 'crit' ? 2 : 1)
      return rank(b) - rank(a)
    })
}
