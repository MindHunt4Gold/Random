import { useMemo } from 'react'
import {
  Area, AreaChart, CartesianGrid, ReferenceArea, ReferenceLine, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from 'recharts'
import { instrumentById } from '@/data/instruments'
import { seriesFor, statsFor, WINDOW_MS } from '@/data/trends'
import { DEMO_NOW } from '@/data/facility'
import { bandOf, BAND_TOKEN } from '@/lib/health'
import { toneVar } from '@/lib/tone'
import { clockShort, PLANT_TZ, readValue } from '@/lib/format'
import type { Alarm, TrendWindow } from '@/types'

/**
 * One process variable over time, with its alarm limits drawn as reference
 * lines and any alarm activations marked on the axis.
 */
export function TrendChart({
  id, window: win, height = 190, markers = [], overlayIds = [], showAxisLabels = true,
}: {
  id: string
  window: TrendWindow
  height?: number
  markers?: Alarm[]
  overlayIds?: string[]
  showAxisLabels?: boolean
}) {
  const inst = instrumentById(id)
  const data = useMemo(() => {
    const base = seriesFor(id, win)
    const overlays = overlayIds.map((oid) => seriesFor(oid, win))
    return base.map((p, i) => {
      const row: Record<string, number> = { t: p.t, v: p.v }
      overlays.forEach((o, k) => { row[`o${k}`] = o[i]?.v ?? NaN })
      return row
    })
  }, [id, win, overlayIds])

  const stats = useMemo(() => statsFor(data.map((d) => ({ t: d.t, v: d.v }))), [data])
  if (!inst) return null

  const tone = BAND_TOKEN[bandOf(inst)]
  const color = tone === 'ok' ? 'var(--accent)' : toneVar(tone)
  const gid = `grad-${id.replace(/[^a-zA-Z0-9]/g, '')}-${win}`

  // y-domain generous enough to always show the limits that matter
  const candidates = [stats.min, stats.max, inst.hi, inst.lo, inst.hiHi, inst.loLo].filter(
    (n): n is number => typeof n === 'number',
  )
  const lo = Math.min(...candidates)
  const hi = Math.max(...candidates)
  const pad = (hi - lo || 1) * 0.12
  const domain: [number, number] = [lo - pad, hi + pad]

  const start = DEMO_NOW.getTime() - WINDOW_MS[win]
  const overlayColors = ['var(--info)', 'var(--warn)', 'var(--ok)']

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 8, right: 10, bottom: 4, left: showAxisLabels ? 0 : -28 }}>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.24} />
            <stop offset="100%" stopColor={color} stopOpacity={0.01} />
          </linearGradient>
        </defs>

        {/* out-of-band shading reads faster than a line alone */}
        {inst.hi !== undefined && (
          <ReferenceArea y1={inst.hi} y2={domain[1]} fill="var(--warn)" fillOpacity={0.055} strokeOpacity={0} />
        )}
        {inst.lo !== undefined && (
          <ReferenceArea y1={domain[0]} y2={inst.lo} fill="var(--warn)" fillOpacity={0.055} strokeOpacity={0} />
        )}

        <CartesianGrid stroke="var(--line)" strokeOpacity={0.55} vertical={false} />
        <XAxis
          dataKey="t" type="number" scale="time" domain={[start, DEMO_NOW.getTime()]}
          tickFormatter={(t) => (win === '7d'
            ? new Date(t).toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', timeZone: PLANT_TZ })
            : clockShort(t))}
          tick={{ fill: 'var(--text-3)', fontSize: 10 }} stroke="var(--line)" minTickGap={44}
        />
        <YAxis
          domain={domain} width={showAxisLabels ? 48 : 34}
          tick={{ fill: 'var(--text-3)', fontSize: 10 }} stroke="var(--line)"
          tickFormatter={(v: number) => v.toFixed(inst.precision === 0 ? 0 : 1)}
        />

        {inst.hiHi !== undefined && <ReferenceLine y={inst.hiHi} stroke="var(--crit)" strokeDasharray="4 4" strokeOpacity={0.75}
          label={{ value: 'HiHi', position: 'insideTopRight', fill: 'var(--crit)', fontSize: 9 }} />}
        {inst.hi !== undefined && <ReferenceLine y={inst.hi} stroke="var(--warn)" strokeDasharray="4 4" strokeOpacity={0.8}
          label={{ value: 'Hi', position: 'insideTopRight', fill: 'var(--warn)', fontSize: 9 }} />}
        {inst.lo !== undefined && <ReferenceLine y={inst.lo} stroke="var(--warn)" strokeDasharray="4 4" strokeOpacity={0.8}
          label={{ value: 'Lo', position: 'insideBottomRight', fill: 'var(--warn)', fontSize: 9 }} />}
        {inst.loLo !== undefined && <ReferenceLine y={inst.loLo} stroke="var(--crit)" strokeDasharray="4 4" strokeOpacity={0.75}
          label={{ value: 'LoLo', position: 'insideBottomRight', fill: 'var(--crit)', fontSize: 9 }} />}

        {/* alarm activations as event markers */}
        {markers.map((m) => {
          const t = new Date(m.activeSince).getTime()
          if (t < start) return null
          return (
            <ReferenceLine
              key={m.id} x={t} stroke={toneVar(m.severity === 'critical' ? 'crit' : m.severity === 'high' ? 'high' : 'warn')}
              strokeWidth={1.5} strokeOpacity={0.8}
              label={{ value: '▲', position: 'insideBottom', fontSize: 9, fill: toneVar(m.severity === 'critical' ? 'crit' : 'warn') }}
            />
          )
        })}

        {overlayIds.map((oid, k) => (
          <Area key={oid} type="monotone" dataKey={`o${k}`} stroke={overlayColors[k % 3]}
            strokeWidth={1.2} strokeDasharray="3 3" fill="none" dot={false} isAnimationActive={false} name={oid} />
        ))}

        <Area type="monotone" dataKey="v" stroke={color} strokeWidth={1.8} fill={`url(#${gid})`}
          dot={false} isAnimationActive={false} name={inst.id} />

        <Tooltip
          contentStyle={{
            background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 8,
            fontSize: 11, boxShadow: 'var(--shadow-card)', color: 'var(--text)',
          }}
          labelFormatter={(t) => new Date(Number(t)).toLocaleString('en-CA', {
            dateStyle: 'short', timeStyle: 'short', hour12: false, timeZone: PLANT_TZ,
          })}
          formatter={(value, name) => {
            const i2 = instrumentById(String(name))
            const n = Number(value)
            return [i2 && Number.isFinite(n) ? `${readValue(i2, n)} ${i2.unit}` : String(value), String(name)]
          }}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}

export function WindowPicker({ value, onChange }: { value: TrendWindow; onChange: (w: TrendWindow) => void }) {
  const opts: TrendWindow[] = ['1h', '8h', '24h', '7d']
  return (
    <div className="flex items-center rounded-md border border-[var(--line)] bg-[var(--surface-2)] p-0.5">
      {opts.map((o) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          className={
            'tnum rounded px-2 py-0.5 text-[11px] font-medium transition ' +
            (o === value
              ? 'bg-[var(--surface)] text-[var(--text)] shadow-sm'
              : 'text-[var(--text-3)] hover:text-[var(--text-2)]')
          }
        >
          {o}
        </button>
      ))}
    </div>
  )
}
