import { DEMO_NOW } from '@/data/facility'
import type { Instrument } from '@/types'

/** All relative times in the prototype are measured from the frozen demo clock. */
export function since(iso: string, now: Date = DEMO_NOW): string {
  const ms = now.getTime() - new Date(iso).getTime()
  if (ms < 0) return 'scheduled'
  const m = Math.floor(ms / 60000)
  if (m < 1) return 'just now'
  if (m < 60) return `${m}m`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}h ${m % 60}m`
  const d = Math.floor(h / 24)
  return `${d}d ${h % 24}h`
}

/** Long form used inside alarm detail: "8d 04h 07m". */
export function duration(iso: string, endIso?: string, now: Date = DEMO_NOW): string {
  const end = endIso ? new Date(endIso).getTime() : now.getTime()
  const ms = Math.max(0, end - new Date(iso).getTime())
  const m = Math.floor(ms / 60000)
  const d = Math.floor(m / 1440)
  const h = Math.floor((m % 1440) / 60)
  const mm = m % 60
  const pad = (n: number) => String(n).padStart(2, '0')
  return d > 0 ? `${d}d ${pad(h)}h ${pad(mm)}m` : h > 0 ? `${h}h ${pad(mm)}m` : `${mm}m`
}

/**
 * The plant runs on Central Time. Everything the operator reads is formatted in
 * plant-local time regardless of where the browser is, so the "CT" suffix in
 * the status bar is always truthful.
 */
export const PLANT_TZ = 'America/Chicago'

export function clock(iso: string | number | Date): string {
  return new Date(iso).toLocaleTimeString('en-US', {
    hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: PLANT_TZ,
  })
}

export function clockShort(iso: string | number | Date): string {
  return new Date(iso).toLocaleTimeString('en-US', {
    hour12: false, hour: '2-digit', minute: '2-digit', timeZone: PLANT_TZ,
  })
}

export function plantDate(iso: string | number | Date): string {
  return new Date(iso).toLocaleDateString('en-CA', { timeZone: PLANT_TZ })
}

export function stamp(iso: string): string {
  return `${plantDate(iso)} · ${clock(iso)}`
}

export function dayLabel(iso: string, now: Date = DEMO_NOW): string {
  const day = plantDate(iso)
  if (day === plantDate(now)) return 'Today'
  if (day === plantDate(new Date(now.getTime() - 86400000))) return 'Yesterday'
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: PLANT_TZ })
}

/** Render an instrument reading, honouring discrete tags and precision. */
export function readValue(inst: Instrument, value = inst.value): string {
  if (inst.kind === 'discrete') {
    const [normal, abnormal] = inst.discreteStates ?? ['Off', 'On']
    return value >= 1 ? abnormal : normal
  }
  const p = inst.precision ?? 1
  const v = value.toFixed(p)
  return Number(v).toLocaleString('en-US', { minimumFractionDigits: p, maximumFractionDigits: p })
}

export const compact = (n: number) =>
  n.toLocaleString('en-US', { notation: n >= 10000 ? 'compact' : 'standard', maximumFractionDigits: 1 })

export const pct = (n: number, p = 0) => `${n.toFixed(p)}%`
