import clsx from 'clsx'
import type { ReactNode, CSSProperties } from 'react'
import { toneChip, toneSolid, toneVar, type Tone } from '@/lib/tone'
import { HEALTH_LABEL, HEALTH_TOKEN, SEVERITY_LABEL, SEVERITY_TOKEN } from '@/lib/health'
import type { HealthState, Severity } from '@/types'

/* ---------------- surfaces ---------------- */

export function Panel({
  title, subtitle, actions, children, className, bodyClass, dense,
}: {
  title?: ReactNode; subtitle?: ReactNode; actions?: ReactNode
  children: ReactNode; className?: string; bodyClass?: string; dense?: boolean
}) {
  return (
    <section className={clsx('card flex flex-col overflow-hidden', className)}>
      {(title || actions) && (
        <header className="flex items-center justify-between gap-3 border-b px-4 py-2.5">
          <div className="min-w-0">
            {title && <h2 className="truncate text-[13px] font-semibold tracking-tight text-[var(--text)]">{title}</h2>}
            {subtitle && <p className="truncate text-[11px] text-[var(--text-3)]">{subtitle}</p>}
          </div>
          {actions && <div className="flex shrink-0 items-center gap-1.5">{actions}</div>}
        </header>
      )}
      <div className={clsx('min-h-0 flex-1', dense ? 'p-0' : 'p-4', bodyClass)}>{children}</div>
    </section>
  )
}

/* ---------------- status vocabulary ---------------- */

export function Dot({ tone, pulse, size = 8 }: { tone: Tone; pulse?: boolean; size?: number }) {
  return (
    <span
      className={clsx('inline-block shrink-0 rounded-full', pulse && 'pulse-ring')}
      style={{
        width: size, height: size, background: toneVar(tone),
        ['--ring-color' as string]: `color-mix(in oklab, ${toneVar(tone)} 55%, transparent)`,
      }}
    />
  )
}

export function Chip({
  tone = 'idle', children, solid, className, style, icon, onClick, title,
}: {
  tone?: Tone; children: ReactNode; solid?: boolean; className?: string
  style?: CSSProperties; icon?: ReactNode; onClick?: () => void; title?: string
}) {
  const Tag = onClick ? 'button' : 'span'
  return (
    <Tag
      onClick={onClick}
      title={title}
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-md border px-1.5 py-0.5 text-[11px] font-medium whitespace-nowrap',
        onClick && 'transition hover:brightness-110',
        className,
      )}
      style={{ ...(solid ? toneSolid(tone) : toneChip(tone)), ...style }}
    >
      {icon}
      {children}
    </Tag>
  )
}

export function SeverityBadge({ severity, solid }: { severity: Severity; solid?: boolean }) {
  const tone = SEVERITY_TOKEN[severity]
  return (
    <Chip tone={tone} solid={solid && severity === 'critical'}>
      <Dot tone={tone} size={6} pulse={severity === 'critical'} />
      {SEVERITY_LABEL[severity]}
    </Chip>
  )
}

export function HealthBadge({ health, showDot = true }: { health: HealthState; showDot?: boolean }) {
  const tone = HEALTH_TOKEN[health]
  return (
    <Chip tone={tone}>
      {showDot && <Dot tone={tone} size={6} pulse={health === 'critical'} />}
      {HEALTH_LABEL[health]}
    </Chip>
  )
}

/** Monospace tag pill — the thing operators actually search on. */
export function Tag({ id, onClick, className }: { id: string; onClick?: () => void; className?: string }) {
  const Cmp = onClick ? 'button' : 'span'
  return (
    <Cmp
      onClick={onClick}
      className={clsx(
        'rounded border border-[var(--line)] bg-[var(--surface-2)] px-1.5 py-px font-mono text-[11px] tracking-tight text-[var(--text-2)]',
        onClick && 'transition hover:border-[var(--accent)] hover:text-[var(--accent-text)]',
        className,
      )}
    >
      {id}
    </Cmp>
  )
}

export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={clsx('text-[10px] font-semibold tracking-[0.08em] text-[var(--text-3)] uppercase', className)}>
      {children}
    </div>
  )
}

export function Empty({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-full min-h-24 items-center justify-center px-4 py-8 text-center text-[12px] text-[var(--text-3)]">
      {children}
    </div>
  )
}

export function Divider({ className }: { className?: string }) {
  return <div className={clsx('h-px w-full bg-[var(--line)]', className)} />
}

/** Small ghost button used across headers and detail panels. */
export function Btn({
  children, onClick, tone, active, className, title, disabled, size = 'md',
}: {
  children: ReactNode; onClick?: () => void; tone?: Tone; active?: boolean
  className?: string; title?: string; disabled?: boolean; size?: 'sm' | 'md'
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      disabled={disabled}
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-md border font-medium whitespace-nowrap transition',
        size === 'sm' ? 'px-1.5 py-0.5 text-[11px]' : 'px-2.5 py-1 text-[12px]',
        disabled
          ? 'cursor-not-allowed border-[var(--line)] text-[var(--text-3)] opacity-60'
          : active
            ? 'border-[color-mix(in_oklab,var(--accent)_50%,transparent)] bg-[var(--accent-soft)] text-[var(--accent-text)]'
            : 'border-[var(--line)] bg-[var(--surface-2)] text-[var(--text-2)] hover:border-[var(--line-strong)] hover:text-[var(--text)]',
        className,
      )}
      style={tone && !active ? { color: toneVar(tone) } : undefined}
    >
      {children}
    </button>
  )
}
