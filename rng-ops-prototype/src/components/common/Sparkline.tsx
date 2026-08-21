import { useMemo } from 'react'
import { seriesFor } from '@/data/trends'
import { instrumentById } from '@/data/instruments'
import { bandOf, BAND_TOKEN } from '@/lib/health'
import { toneVar } from '@/lib/tone'
import type { TrendWindow } from '@/types'

/** Tiny inline trend used on KPI cards and equipment rows. */
export function Sparkline({
  id, window = '8h', width = 96, height = 26, showBand = true,
}: {
  id: string; window?: TrendWindow; width?: number; height?: number; showBand?: boolean
}) {
  const inst = instrumentById(id)
  const pts = useMemo(() => seriesFor(id, window), [id, window])
  const geom = useMemo(() => {
    if (!pts.length) return null
    const vs = pts.map((p) => p.v)
    let min = Math.min(...vs)
    let max = Math.max(...vs)
    if (max - min < 1e-6) { max += 0.5; min -= 0.5 }
    const pad = (max - min) * 0.14
    min -= pad; max += pad
    const x = (i: number) => (i / (pts.length - 1)) * width
    const y = (v: number) => height - ((v - min) / (max - min)) * height
    const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(' ')
    const area = `${line} L${width},${height} L0,${height} Z`
    return { line, area, min, max, y }
  }, [pts, width, height])

  if (!inst || !geom) return null
  const tone = BAND_TOKEN[bandOf(inst)]
  const color = tone === 'ok' ? 'var(--accent)' : toneVar(tone)
  const gid = `spark-${id.replace(/[^a-zA-Z0-9]/g, '')}`

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible" aria-hidden>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {showBand && inst.hi !== undefined && inst.hi <= geom.max && inst.hi >= geom.min && (
        <line x1="0" x2={width} y1={geom.y(inst.hi)} y2={geom.y(inst.hi)}
          stroke="var(--warn)" strokeOpacity="0.5" strokeWidth="1" strokeDasharray="2 3" />
      )}
      {showBand && inst.lo !== undefined && inst.lo <= geom.max && inst.lo >= geom.min && (
        <line x1="0" x2={width} y1={geom.y(inst.lo)} y2={geom.y(inst.lo)}
          stroke="var(--warn)" strokeOpacity="0.5" strokeWidth="1" strokeDasharray="2 3" />
      )}
      <path d={geom.area} fill={`url(#${gid})`} />
      <path d={geom.line} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={width} cy={geom.y(pts[pts.length - 1].v)} r="2" fill={color} />
    </svg>
  )
}
