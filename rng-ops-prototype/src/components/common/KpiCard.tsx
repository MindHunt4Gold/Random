import clsx from 'clsx'
import { instrumentById } from '@/data/instruments'
import { useAppStore } from '@/store/useAppStore'
import { bandOf, BAND_TOKEN } from '@/lib/health'
import { readValue } from '@/lib/format'
import { toneVar } from '@/lib/tone'
import { Sparkline } from './Sparkline'
import { Dot } from './Primitives'

/** KPI tile bound to an instrument tag — value, unit, band colour and a sparkline. */
export function KpiCard({
  id, label, sub, onClick, compactCard,
}: {
  id: string; label?: string; sub?: string; onClick?: () => void; compactCard?: boolean
}) {
  const inst = instrumentById(id)
  const live = useAppStore((s) => s.live[id])
  if (!inst) return null
  const v = live ?? inst.value
  const band = bandOf(inst, v)
  const tone = BAND_TOKEN[band]
  const abnormal = band !== 'normal' || (inst.kind === 'discrete' && v >= 1)
  const color = abnormal ? toneVar(inst.kind === 'discrete' ? 'crit' : tone) : 'var(--text)'

  return (
    <button
      onClick={onClick}
      className={clsx(
        'card group flex w-full flex-col justify-between gap-2 text-left transition',
        compactCard ? 'p-2.5' : 'p-3',
        onClick && 'hover:border-[var(--line-strong)] hover:shadow-md',
      )}
      style={abnormal ? { borderColor: `color-mix(in oklab, ${color} 40%, var(--line))` } : undefined}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="truncate text-[10px] font-semibold tracking-[0.06em] text-[var(--text-3)] uppercase">
            {label ?? inst.name}
          </div>
          <div className="truncate font-mono text-[10px] text-[var(--text-3)]">{sub ?? inst.id}</div>
        </div>
        {abnormal && <Dot tone={inst.kind === 'discrete' ? 'crit' : tone} size={7} pulse={tone === 'crit'} />}
      </div>
      <div className="flex items-end justify-between gap-2">
        <div className="flex items-baseline gap-1">
          <span className="tnum text-[21px] leading-none font-semibold tracking-tight" style={{ color }}>
            {readValue(inst, v)}
          </span>
          {inst.kind !== 'discrete' && (
            <span className="text-[11px] font-medium text-[var(--text-3)]">{inst.unit}</span>
          )}
        </div>
        {inst.kind !== 'discrete' && <Sparkline id={id} width={compactCard ? 64 : 84} height={24} />}
      </div>
    </button>
  )
}

/** Non-instrument KPI (counts, plan deltas, states). */
export function StatCard({
  label, value, unit, tone, hint, onClick,
}: {
  label: string; value: string; unit?: string; tone?: 'ok' | 'warn' | 'crit' | 'high' | 'info' | 'idle'
  hint?: string; onClick?: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={clsx('card flex w-full flex-col gap-1.5 p-3 text-left transition', onClick && 'hover:border-[var(--line-strong)] hover:shadow-md')}
    >
      <div className="truncate text-[10px] font-semibold tracking-[0.06em] text-[var(--text-3)] uppercase">{label}</div>
      <div className="flex items-baseline gap-1">
        <span
          className="tnum text-[21px] leading-none font-semibold tracking-tight"
          style={{ color: tone ? toneVar(tone) : 'var(--text)' }}
        >
          {value}
        </span>
        {unit && <span className="text-[11px] font-medium text-[var(--text-3)]">{unit}</span>}
      </div>
      {hint && <div className="truncate text-[10.5px] text-[var(--text-3)]">{hint}</div>}
    </button>
  )
}
