import type { Instrument, TrendPoint, TrendWindow } from '@/types'
import { instrumentById } from './instruments'
import { DEMO_NOW } from './facility'

/* ------------------------------------------------------------------ *
 *  Deterministic mock historian.
 *
 *  Real trends come from a plant historian. Here we synthesise them from
 *  a hash of the tag name so that every reload — and every screen that
 *  asks for the same tag — sees exactly the same curve.
 * ------------------------------------------------------------------ */

/** mulberry32 — small, fast, seeded PRNG. */
function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export const WINDOW_MS: Record<TrendWindow, number> = {
  '1h': 60 * 60 * 1000,
  '8h': 8 * 60 * 60 * 1000,
  '24h': 24 * 60 * 60 * 1000,
  '7d': 7 * 24 * 60 * 60 * 1000,
}

const POINTS: Record<TrendWindow, number> = { '1h': 60, '8h': 96, '24h': 144, '7d': 168 }

/**
 * Build a series that ends at the instrument's current value.
 *
 * Shape = slow sine breathing + a random walk + the instrument's declared
 * `drift` played backwards from now, so a tag that is currently drifting
 * out of band visibly walks out of band on the chart.
 */
export function seriesFor(instrumentId: string, window: TrendWindow, endAt = DEMO_NOW.getTime()): TrendPoint[] {
  const inst = instrumentById(instrumentId)
  if (!inst) return []

  const n = POINTS[window]
  const span = WINDOW_MS[window]
  const step = span / n
  const rand = rng(hash(instrumentId + window))

  // discrete tags render as clean 0/1 step traces
  if (inst.kind === 'discrete') {
    const flipAt = n - Math.floor(n * 0.12)
    return Array.from({ length: n + 1 }, (_, i) => ({
      t: endAt - span + i * step,
      v: inst.value === 1 && i >= flipAt ? 1 : 0,
    }))
  }

  // `drift` is the total excursion an instrument has accumulated over the last
  // 8 hours, in engineering units. Shorter windows show a proportional slice;
  // longer ones show the same excursion spread over more history.
  const totalDrift = (inst.drift ?? 0) * Math.min(1, span / WINDOW_MS['8h'])

  let walk = 0
  const raw: number[] = []
  for (let i = 0; i <= n; i++) {
    const p = i / n
    walk += (rand() - 0.5) * inst.jitter * 0.55
    walk *= 0.86 // mean-reverting so the walk never runs away
    const breathe = Math.sin(p * Math.PI * 2 * (1.4 + (hash(instrumentId) % 5) * 0.3)) * inst.jitter * 0.5
    const micro = (rand() - 0.5) * inst.jitter * 0.35
    // drift ramps in over the last ~65 % of the window
    const driftShape = Math.max(0, (p - 0.35) / 0.65) ** 1.35
    raw.push(inst.nominal + walk + breathe + micro + totalDrift * driftShape)
  }

  // pin the final sample to the live value so charts agree with readouts
  const correction = inst.value - raw[raw.length - 1]
  return raw.map((v, i) => ({
    t: endAt - span + i * step,
    v: round(v + correction * (i / n) ** 2, inst.precision ?? 1),
  }))
}

function round(v: number, p: number) {
  const f = 10 ** p
  return Math.round(v * f) / f
}

/** Min / max / mean of a series — used by the trend header strip. */
export function statsFor(points: TrendPoint[]) {
  if (!points.length) return { min: 0, max: 0, avg: 0, delta: 0 }
  let min = Infinity
  let max = -Infinity
  let sum = 0
  for (const p of points) {
    if (p.v < min) min = p.v
    if (p.v > max) max = p.v
    sum += p.v
  }
  return { min, max, avg: sum / points.length, delta: points[points.length - 1].v - points[0].v }
}

/** Alarm limits worth drawing as reference lines on a chart. */
export function limitLinesFor(inst: Instrument) {
  return [
    inst.hiHi !== undefined && { value: inst.hiHi, label: 'HiHi', tone: 'crit' as const },
    inst.hi !== undefined && { value: inst.hi, label: 'Hi', tone: 'warn' as const },
    inst.lo !== undefined && { value: inst.lo, label: 'Lo', tone: 'warn' as const },
    inst.loLo !== undefined && { value: inst.loLo, label: 'LoLo', tone: 'crit' as const },
  ].filter(Boolean) as { value: number; label: string; tone: 'crit' | 'warn' }[]
}
