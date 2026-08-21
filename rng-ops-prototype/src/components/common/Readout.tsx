import clsx from 'clsx'
import { useAppStore } from '@/store/useAppStore'
import { instrumentById } from '@/data/instruments'
import { bandOf, BAND_TOKEN } from '@/lib/health'
import { readValue } from '@/lib/format'
import { toneVar } from '@/lib/tone'
import { Dot } from './Primitives'

/**
 * The single readout component used everywhere a process value appears.
 * Colour always comes from the instrument's own alarm band — never ad hoc.
 */
export function Readout({
  id, label, size = 'md', showTag, className, onClick, align = 'left',
}: {
  id: string
  label?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showTag?: boolean
  className?: string
  onClick?: () => void
  align?: 'left' | 'right'
}) {
  const inst = instrumentById(id)
  const value = useAppStore((s) => s.live[id])
  if (!inst) return null

  const v = value ?? inst.value
  const band = bandOf(inst, v)
  const tone = BAND_TOKEN[band]
  const off = band !== 'normal'
  const discreteAbnormal = inst.kind === 'discrete' && v >= 1
  const alert = off || discreteAbnormal

  const sizes = {
    sm: 'text-[12px]', md: 'text-[15px]', lg: 'text-[19px]', xl: 'text-[26px]',
  } as const

  const Cmp = onClick ? 'button' : 'div'
  return (
    <Cmp
      onClick={onClick}
      title={`${inst.id} · ${inst.name}`}
      className={clsx(
        'group flex flex-col gap-0.5',
        align === 'right' && 'items-end text-right',
        onClick && 'cursor-pointer',
        className,
      )}
    >
      {(label || showTag) && (
        <div className={clsx('flex items-center gap-1.5', align === 'right' && 'flex-row-reverse')}>
          {label && (
            <span className="truncate text-[10px] font-medium tracking-wide text-[var(--text-3)] uppercase">
              {label}
            </span>
          )}
          {showTag && <span className="font-mono text-[10px] text-[var(--text-3)]">{inst.id}</span>}
        </div>
      )}
      <div className={clsx('flex items-baseline gap-1', align === 'right' && 'flex-row-reverse')}>
        {alert && <Dot tone={discreteAbnormal ? 'crit' : tone} size={6} pulse={tone === 'crit' || discreteAbnormal} />}
        <span
          className={clsx('tnum font-semibold tracking-tight', sizes[size], onClick && 'group-hover:underline')}
          style={{ color: alert ? toneVar(discreteAbnormal ? 'crit' : tone) : 'var(--text)' }}
        >
          {readValue(inst, v)}
        </span>
        {inst.kind !== 'discrete' && (
          <span className="text-[11px] font-medium text-[var(--text-3)]">{inst.unit}</span>
        )}
      </div>
    </Cmp>
  )
}

/** Compact inline value used inside process diagrams (SVG foreignObject-free). */
export function ValueTile({ id, caption, onClick }: { id: string; caption?: string; onClick?: () => void }) {
  const inst = instrumentById(id)
  const value = useAppStore((s) => s.live[id])
  if (!inst) return null
  const v = value ?? inst.value
  const band = bandOf(inst, v)
  const tone = BAND_TOKEN[band]
  const abnormal = band !== 'normal' || (inst.kind === 'discrete' && v >= 1)

  return (
    <button
      onClick={onClick}
      title={`${inst.id} · ${inst.name}`}
      className={clsx(
        'flex w-full flex-col rounded-md border bg-[var(--surface)] px-2 py-1 text-left transition',
        'hover:border-[var(--accent)] hover:shadow-sm',
      )}
      style={{
        borderColor: abnormal
          ? `color-mix(in oklab, ${toneVar(inst.kind === 'discrete' ? 'crit' : tone)} 55%, transparent)`
          : 'var(--line)',
        background: abnormal
          ? `color-mix(in oklab, var(--${inst.kind === 'discrete' ? 'crit' : tone}-soft) 60%, var(--surface))`
          : 'var(--surface)',
      }}
    >
      <span className="truncate font-mono text-[9px] leading-tight text-[var(--text-3)]">{caption ?? inst.id}</span>
      <span
        className="tnum truncate text-[13px] leading-tight font-semibold"
        style={{ color: abnormal ? toneVar(inst.kind === 'discrete' ? 'crit' : tone) : 'var(--text)' }}
      >
        {readValue(inst, v)}
        {inst.kind !== 'discrete' && <span className="ml-1 text-[10px] font-medium text-[var(--text-3)]">{inst.unit}</span>}
      </span>
    </button>
  )
}
