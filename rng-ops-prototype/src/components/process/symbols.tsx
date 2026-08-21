import type { ReactNode } from 'react'
import clsx from 'clsx'
import { assetById } from '@/data/assets'
import { alarmsForAsset, isActive } from '@/data/alarms'
import { assetHealth, HEALTH_TOKEN, SEVERITY_RANK } from '@/lib/health'
import { toneVar } from '@/lib/tone'
import { useAppStore } from '@/store/useAppStore'
import { ValueTile } from '@/components/common/Readout'

/* ------------------------------------------------------------------ *
 *  P&ID symbol kit.
 *
 *  Deliberately *not* a faithful ISA symbol set — these are simplified,
 *  generously spaced shapes chosen for legibility on a control-room
 *  screen. Every symbol is bound to an asset id, so it carries that
 *  asset's live health and opens its detail drawer on click.
 * ------------------------------------------------------------------ */

export const PIPE = {
  gas: 'var(--pipe-gas)', slurry: 'var(--pipe-slurry)', hot: 'var(--pipe-hot)',
  cold: 'var(--pipe-cold)', water: 'var(--pipe-water)', idle: 'var(--line-strong)',
} as const
export type PipeKind = keyof typeof PIPE

/** Process line. `flowing` adds the marching-ants dash that shows live movement. */
export function Pipe({ d, kind = 'gas', flowing, width = 3, arrow = true, dashed }: {
  d: string; kind?: PipeKind; flowing?: boolean; width?: number; arrow?: boolean; dashed?: boolean
}) {
  return (
    <g>
      <path d={d} fill="none" stroke={PIPE[kind]} strokeWidth={width} strokeOpacity={dashed ? 0.3 : 0.45}
        strokeLinejoin="round" strokeLinecap="round" strokeDasharray={dashed ? '7 6' : undefined}
        markerEnd={arrow ? `url(#pid-arrow-${kind})` : undefined} />
      {flowing && (
        <path d={d} fill="none" stroke={PIPE[kind]} strokeWidth={width} strokeLinecap="round"
          className="flow-dash" strokeOpacity={0.95} />
      )}
    </g>
  )
}

export function PipeDefs() {
  return (
    <defs>
      {(Object.keys(PIPE) as PipeKind[]).map((k) => (
        <marker key={k} id={`pid-arrow-${k}`} markerWidth="8" markerHeight="8" refX="6" refY="3.4" orient="auto">
          <path d="M0,0.6 L6.8,3.4 L0,6.2 z" fill={PIPE[k]} fillOpacity="0.85" />
        </marker>
      ))}
      <linearGradient id="pid-vessel" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="var(--surface-3)" />
        <stop offset="42%" stopColor="var(--surface-2)" />
        <stop offset="100%" stopColor="var(--surface-3)" />
      </linearGradient>
      <linearGradient id="pid-liquid" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="var(--pipe-slurry)" stopOpacity="0.32" />
        <stop offset="50%" stopColor="var(--pipe-slurry)" stopOpacity="0.20" />
        <stop offset="100%" stopColor="var(--pipe-slurry)" stopOpacity="0.32" />
      </linearGradient>
    </defs>
  )
}

/* ---------------- interaction wrapper ---------------- */

/** Wraps any symbol: click → asset drawer, plus a health ring and alarm pip. */
export function AssetGroup({
  id, children, x = 0, y = 0, hitBox, labelBelow, badge = true,
}: {
  id: string; children: ReactNode; x?: number; y?: number
  hitBox?: { x: number; y: number; w: number; h: number }
  labelBelow?: string
  /** false when several symbols stand for one asset — badge it once, not N times */
  badge?: boolean
}) {
  const openAsset = useAppStore((s) => s.openAsset)
  const asset = assetById(id)
  const health = asset ? assetHealth(id) : 'normal'
  const alarms = alarmsForAsset(id).filter(isActive)
  const worst = alarms.reduce((w, a) => Math.max(w, SEVERITY_RANK[a.severity]), 0)
  const tone = HEALTH_TOKEN[health]

  return (
    <g transform={`translate(${x},${y})`} className="cursor-pointer" onClick={() => openAsset(id)}>
      <title>{asset ? `${asset.id} · ${asset.name}` : id}</title>
      {hitBox && (
        <rect x={hitBox.x} y={hitBox.y} width={hitBox.w} height={hitBox.h} fill="transparent" />
      )}
      <g className="transition-[filter] hover:brightness-115">{children}</g>
      {labelBelow && hitBox && (
        <text x={hitBox.x + hitBox.w / 2} y={hitBox.y + hitBox.h + 12} textAnchor="middle"
          fontSize="10" fill="var(--text-2)" fontFamily="var(--font-sans)" fontWeight="500">
          {labelBelow}
        </text>
      )}
      {badge && alarms.length > 0 && hitBox && (
        <g>
          <circle cx={hitBox.x + hitBox.w - 1} cy={hitBox.y + 1} r="7"
            fill={toneVar(worst >= 5 ? 'crit' : worst >= 4 ? 'high' : 'warn')} />
          <text x={hitBox.x + hitBox.w - 1} y={hitBox.y + 4.6} textAnchor="middle" fontSize="9"
            fontWeight="700" fill="var(--bg)" fontFamily="var(--font-sans)">{alarms.length}</text>
          {worst >= 5 && (
            <circle cx={hitBox.x + hitBox.w - 1} cy={hitBox.y + 1} r="7" fill="none"
              stroke={toneVar('crit')} strokeWidth="1.5">
              <animate attributeName="r" values="7;13;7" dur="2.2s" repeatCount="indefinite" />
              <animate attributeName="stroke-opacity" values="0.7;0;0.7" dur="2.2s" repeatCount="indefinite" />
            </circle>
          )}
        </g>
      )}
      {health !== 'normal' && hitBox && (
        <rect x={hitBox.x - 4} y={hitBox.y - 4} width={hitBox.w + 8} height={hitBox.h + 8} rx="8"
          fill="none" stroke={toneVar(tone)} strokeWidth="1.4" strokeOpacity="0.55" />
      )}
    </g>
  )
}

/* ---------------- vessels ---------------- */

/** Digester / tank with a dome roof and a live fill line. */
export function Vessel({
  id, x, y, w, h, label, sub, fillPct = 0, gasPct,
}: {
  id: string; x: number; y: number; w: number; h: number
  label: string; sub?: string; fillPct?: number; gasPct?: number
}) {
  const dome = Math.min(h * 0.3, w * 0.22)
  const bodyTop = y + dome
  const bodyH = h - dome
  const liquidH = (bodyH - 6) * (fillPct / 100)
  const gasH = gasPct !== undefined ? dome * (gasPct / 100) : 0

  return (
    <AssetGroup id={id} hitBox={{ x, y, w, h }}>
      {/* gas hood */}
      <path d={`M${x} ${bodyTop} A ${w / 2} ${dome} 0 0 1 ${x + w} ${bodyTop} Z`}
        fill="url(#pid-vessel)" stroke="var(--line-strong)" strokeWidth="1.5" />
      {gasPct !== undefined && (
        <path d={`M${x + 3} ${bodyTop} A ${w / 2 - 3} ${gasH} 0 0 1 ${x + w - 3} ${bodyTop} Z`}
          fill="var(--pipe-gas)" fillOpacity="0.20" stroke="var(--pipe-gas)" strokeOpacity="0.5" strokeWidth="1" />
      )}
      {/* shell */}
      <rect x={x} y={bodyTop} width={w} height={bodyH} rx="4" fill="url(#pid-vessel)"
        stroke="var(--line-strong)" strokeWidth="1.5" />
      {/* liquid */}
      <rect x={x + 3} y={bodyTop + bodyH - 3 - liquidH} width={w - 6} height={liquidH} rx="3"
        fill="url(#pid-liquid)" />
      <line x1={x + 3} x2={x + w - 3} y1={bodyTop + bodyH - 3 - liquidH} y2={bodyTop + bodyH - 3 - liquidH}
        stroke="var(--pipe-slurry)" strokeWidth="1.6" strokeOpacity="0.75" />
      {/* labels */}
      <text x={x + w / 2} y={bodyTop + 22} textAnchor="middle" fontSize="13" fontWeight="700"
        fill="var(--text)" fontFamily="var(--font-sans)">{label}</text>
      {sub && (
        <text x={x + w / 2} y={bodyTop + 36} textAnchor="middle" fontSize="10"
          fill="var(--text-3)" fontFamily="var(--font-mono)">{sub}</text>
      )}
    </AssetGroup>
  )
}

/** Vertical column — dryer towers, scrubbers. */
export function Column({ id, x, y, w, h, label, sub, active, badge }: {
  id: string; x: number; y: number; w: number; h: number
  label: string; sub?: string; active?: boolean; badge?: boolean
}) {
  return (
    <AssetGroup id={id} hitBox={{ x, y, w, h }} labelBelow={label} badge={badge}>
      <rect x={x} y={y} width={w} height={h} rx={w / 2.4} fill="url(#pid-vessel)"
        stroke={active ? 'var(--pipe-gas)' : 'var(--line-strong)'} strokeWidth="1.6" />
      <rect x={x + 4} y={y + 10} width={w - 8} height={h - 20} rx="3"
        fill={active ? 'var(--pipe-gas)' : 'var(--line-strong)'} fillOpacity={active ? 0.16 : 0.08} />
      {[0.3, 0.5, 0.7].map((f) => (
        <line key={f} x1={x + 5} x2={x + w - 5} y1={y + h * f} y2={y + h * f}
          stroke="var(--line-strong)" strokeWidth="0.8" strokeOpacity="0.6" />
      ))}
      {sub && (
        <text x={x + w / 2} y={y + h + 24} textAnchor="middle" fontSize="9"
          fill="var(--text-3)" fontFamily="var(--font-mono)">{sub}</text>
      )}
    </AssetGroup>
  )
}

/* ---------------- rotating equipment ---------------- */

export function Pump({ id, x, y, r = 17, label, running }: {
  id: string; x: number; y: number; r?: number; label?: string; running?: boolean
}) {
  return (
    <AssetGroup id={id} hitBox={{ x: x - r, y: y - r, w: r * 2, h: r * 2 }} labelBelow={label}>
      <circle cx={x} cy={y} r={r} fill="var(--surface-2)" stroke="var(--line-strong)" strokeWidth="1.6" />
      <path d={`M${x - r * 0.42} ${y - r * 0.55} L${x + r * 0.62} ${y} L${x - r * 0.42} ${y + r * 0.55} Z`}
        fill={running ? 'var(--ok)' : 'var(--text-3)'} fillOpacity={running ? 0.85 : 0.5} />
      {running && (
        <circle cx={x} cy={y} r={r + 3} fill="none" stroke="var(--ok)" strokeWidth="1" strokeOpacity="0.35">
          <animate attributeName="r" values={`${r + 2};${r + 6};${r + 2}`} dur="3s" repeatCount="indefinite" />
          <animate attributeName="stroke-opacity" values="0.35;0;0.35" dur="3s" repeatCount="indefinite" />
        </circle>
      )}
    </AssetGroup>
  )
}

export function Blower({ id, x, y, r = 15, label, running }: {
  id: string; x: number; y: number; r?: number; label?: string; running?: boolean
}) {
  return (
    <AssetGroup id={id} hitBox={{ x: x - r, y: y - r, w: r * 2, h: r * 2 }} labelBelow={label}>
      <circle cx={x} cy={y} r={r} fill="var(--surface-2)" stroke="var(--line-strong)" strokeWidth="1.6" />
      <g transform={`translate(${x},${y})`} stroke={running ? 'var(--ok)' : 'var(--text-3)'} strokeWidth="2"
        strokeLinecap="round" fill="none" opacity={running ? 0.9 : 0.55}>
        {[0, 120, 240].map((a) => (
          <path key={a} d={`M0 0 L0 ${-r * 0.62}`} transform={`rotate(${a})`} />
        ))}
        {running && (
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="1.6s" repeatCount="indefinite" additive="sum" />
        )}
      </g>
    </AssetGroup>
  )
}

export function Agitator({ id, x, y, label, running, faulted }: {
  id: string; x: number; y: number; label?: string; running?: boolean; faulted?: boolean
}) {
  const r = 14
  return (
    <AssetGroup id={id} hitBox={{ x: x - r, y: y - r, w: r * 2, h: r * 2 }} labelBelow={label}>
      <circle cx={x} cy={y} r={r} fill="var(--surface-2)"
        stroke={faulted ? 'var(--crit)' : 'var(--line-strong)'} strokeWidth="1.6" />
      <text x={x} y={y + 4.5} textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-sans)"
        fill={faulted ? 'var(--crit)' : running ? 'var(--ok)' : 'var(--text-3)'}>M</text>
    </AssetGroup>
  )
}

export function Compressor({ id, x, y, w = 92, h = 54, label, sub, running }: {
  id: string; x: number; y: number; w?: number; h?: number; label: string; sub?: string; running?: boolean
}) {
  return (
    <AssetGroup id={id} hitBox={{ x, y, w, h }}>
      <rect x={x} y={y} width={w} height={h} rx="6" fill="url(#pid-vessel)" stroke="var(--line-strong)" strokeWidth="1.6" />
      {[0.22, 0.44, 0.66, 0.88].map((f, i) => (
        <rect key={i} x={x + w * f - 7} y={y + 8} width="14" height={h - 16} rx="3"
          fill={running ? 'var(--accent)' : 'var(--text-3)'} fillOpacity={running ? 0.22 : 0.12}
          stroke="var(--line-strong)" strokeWidth="0.9" />
      ))}
      <text x={x + w / 2} y={y - 7} textAnchor="middle" fontSize="11" fontWeight="600"
        fill="var(--text)" fontFamily="var(--font-sans)">{label}</text>
      {sub && <text x={x + w / 2} y={y + h + 13} textAnchor="middle" fontSize="9"
        fill="var(--text-3)" fontFamily="var(--font-mono)">{sub}</text>}
    </AssetGroup>
  )
}

export function HeatX({ id, x, y, r = 16, label }: { id: string; x: number; y: number; r?: number; label?: string }) {
  return (
    <AssetGroup id={id} hitBox={{ x: x - r, y: y - r, w: r * 2, h: r * 2 }} labelBelow={label}>
      <circle cx={x} cy={y} r={r} fill="var(--surface-2)" stroke="var(--line-strong)" strokeWidth="1.6" />
      <path d={`M${x - r * 0.7} ${y} l${r * 0.35} ${-r * 0.45} l${r * 0.35} ${r * 0.9} l${r * 0.35} ${-r * 0.9} l${r * 0.35} ${r * 0.45}`}
        fill="none" stroke="var(--pipe-hot)" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
    </AssetGroup>
  )
}

/* ---------------- valves ---------------- */

export function Valve({ id, x, y, s = 13, label, open, control, vertical }: {
  id: string; x: number; y: number; s?: number; label?: string; open?: boolean; control?: boolean; vertical?: boolean
}) {
  const color = open ? 'var(--ok)' : 'var(--text-3)'
  return (
    <AssetGroup
      id={id}
      hitBox={{ x: x - s, y: y - s - 10, w: s * 2, h: s * 2 + 10 }}
      labelBelow={vertical ? undefined : label}
    >
      {vertical && label && (
        <text x={x + s + 9} y={y + 4} fontSize="10" fill="var(--text-2)"
          fontFamily="var(--font-sans)" fontWeight="500">{label}</text>
      )}
      <g transform={vertical ? `rotate(90 ${x} ${y})` : undefined}>
        <path d={`M${x - s} ${y - s * 0.75} L${x} ${y} L${x - s} ${y + s * 0.75} Z`} fill={color} fillOpacity="0.35"
          stroke="var(--line-strong)" strokeWidth="1.4" />
        <path d={`M${x + s} ${y - s * 0.75} L${x} ${y} L${x + s} ${y + s * 0.75} Z`} fill={color} fillOpacity="0.35"
          stroke="var(--line-strong)" strokeWidth="1.4" />
      </g>
      <line x1={x} x2={x} y1={y - s * 0.55} y2={y - s - 3} stroke="var(--line-strong)" strokeWidth="1.4" />
      {control
        ? <circle cx={x} cy={y - s - 8} r="5.5" fill="var(--surface-2)" stroke="var(--line-strong)" strokeWidth="1.4" />
        : <rect x={x - 6} y={y - s - 12} width="12" height="8" rx="1.5" fill="var(--surface-2)" stroke="var(--line-strong)" strokeWidth="1.4" />}
    </AssetGroup>
  )
}

/* ---------------- enclosures ---------------- */

/** Dashed enclosure used for containers, skids and rooms. */
export function Enclosure({
  id, x, y, w, h, label, tone, children,
}: {
  id?: string; x: number; y: number; w: number; h: number; label: string
  tone?: 'crit' | 'warn' | 'ok' | 'idle'; children?: ReactNode
}) {
  const stroke = tone ? toneVar(tone) : 'var(--line-strong)'
  const body = (
    <>
      <rect x={x} y={y} width={w} height={h} rx="8" fill="var(--surface)" fillOpacity="0.45"
        stroke={stroke} strokeWidth="1.4" strokeDasharray="6 4" strokeOpacity={tone ? 0.85 : 0.6} />
      <rect x={x + 10} y={y - 8} width={label.length * 6.9 + 16} height="16" rx="4"
        fill="var(--bg)" stroke={stroke} strokeWidth="1" strokeOpacity={tone ? 0.8 : 0.5} />
      <text x={x + 17} y={y + 3.5} fontSize="10" fontWeight="600" fill={tone ? stroke : 'var(--text-2)'}
        fontFamily="var(--font-sans)" letterSpacing="0.02em">{label}</text>
      {children}
    </>
  )
  return id ? <AssetGroup id={id} hitBox={{ x, y, w, h: 0 }}>{body}</AssetGroup> : <g>{body}</g>
}

/* ---------------- instrument bubbles + live tiles ---------------- */

/** Classic ISA balloon with a leader line to the process point. */
export function Bubble({ tag, x, y, leaderTo }: { tag: string; x: number; y: number; leaderTo?: [number, number] }) {
  const [a, b] = tag.split('-')
  return (
    <g>
      {leaderTo && (
        <line x1={x} y1={y} x2={leaderTo[0]} y2={leaderTo[1]} stroke="var(--line-strong)"
          strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.8" />
      )}
      <circle cx={x} cy={y} r="15" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1.3" />
      <line x1={x - 15} x2={x + 15} y1={y} y2={y} stroke="var(--line-strong)" strokeWidth="0.9" />
      <text x={x} y={y - 3.5} textAnchor="middle" fontSize="8.5" fontWeight="600" fill="var(--text-2)" fontFamily="var(--font-mono)">{a}</text>
      <text x={x} y={y + 9} textAnchor="middle" fontSize="8.5" fill="var(--text-3)" fontFamily="var(--font-mono)">{b}</text>
    </g>
  )
}

/** Live value tile placed on the diagram. Uses foreignObject so the tile is a real React component. */
export function Tile({ id, x, y, w = 96, caption, onClick }: {
  id: string; x: number; y: number; w?: number; caption?: string; onClick?: () => void
}) {
  return (
    <foreignObject x={x} y={y} width={w} height={40} style={{ overflow: 'visible' }}>
      <ValueTile id={id} caption={caption} onClick={onClick} />
    </foreignObject>
  )
}

/** A stacked column of live tiles — the modern replacement for the legacy value tables. */
export function TileStack({ x, y, w = 190, rows, title }: {
  x: number; y: number; w?: number; title?: string
  rows: { id: string; label: string }[]
}) {
  const rowH = 21
  const h = rows.length * rowH + (title ? 22 : 6) + 8
  return (
    <foreignObject x={x} y={y} width={w} height={h} style={{ overflow: 'visible' }}>
      <div className="card overflow-hidden !rounded-lg">
        {title && (
          <div className="border-b bg-[var(--surface-2)] px-2 py-1 text-[9.5px] font-semibold tracking-[0.06em] text-[var(--text-3)] uppercase">
            {title}
          </div>
        )}
        <div className="divide-y divide-[var(--line)]">
          {rows.map((r) => <TileRow key={r.id} id={r.id} label={r.label} />)}
        </div>
      </div>
    </foreignObject>
  )
}

function TileRow({ id, label }: { id: string; label: string }) {
  return (
    <div className="flex items-center gap-2 px-2 py-[3px]">
      <span className="min-w-0 flex-1 truncate text-[9.5px] text-[var(--text-3)]">{label}</span>
      <InlineValue id={id} />
    </div>
  )
}

function InlineValue({ id }: { id: string }) {
  return <ValueInline id={id} />
}

/* small wrapper so the tile stack stays subscribed to live values */
import { instrumentById } from '@/data/instruments'
import { bandOf, BAND_TOKEN } from '@/lib/health'
import { readValue } from '@/lib/format'

function ValueInline({ id }: { id: string }) {
  const v = useAppStore((s) => s.live[id])
  const inst = instrumentById(id)
  if (!inst) return null
  const value = v ?? inst.value
  const band = bandOf(inst, value)
  const abnormal = band !== 'normal' || (inst.kind === 'discrete' && value >= 1)
  const tone = inst.kind === 'discrete' && value >= 1 ? 'crit' : BAND_TOKEN[band]
  return (
    <span className={clsx('tnum shrink-0 text-[10.5px] font-semibold')}
      style={{ color: abnormal ? toneVar(tone) : 'var(--text)' }}>
      {readValue(inst, value)}
      {inst.kind !== 'discrete' && <span className="ml-0.5 text-[9px] font-medium text-[var(--text-3)]">{inst.unit}</span>}
    </span>
  )
}

/** Diagram section caption. */
export function Caption({ x, y, children, anchor = 'start' }: {
  x: number; y: number; children: string; anchor?: 'start' | 'middle' | 'end'
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize="10" fill="var(--text-3)"
      fontFamily="var(--font-sans)" letterSpacing="0.04em" style={{ textTransform: 'uppercase' }}>
      {children}
    </text>
  )
}

/** Off-diagram source/sink marker. */
export function Terminal({ x, y, label, dir = 'right' }: {
  x: number; y: number; label: string; dir?: 'right' | 'left'
}) {
  const p = dir === 'right'
    ? `M${x} ${y - 9} L${x + 15} ${y} L${x} ${y + 9} Z`
    : `M${x} ${y - 9} L${x - 15} ${y} L${x} ${y + 9} Z`
  return (
    <g>
      <path d={p} fill="var(--surface-3)" stroke="var(--line-strong)" strokeWidth="1.3" />
      <text x={dir === 'right' ? x - 8 : x + 8} y={y + 3.5} textAnchor={dir === 'right' ? 'end' : 'start'}
        fontSize="10" fill="var(--text-2)" fontFamily="var(--font-sans)" fontWeight="500">{label}</text>
    </g>
  )
}

/** Generic labelled equipment block — skids, packages, boilers, bays. */
export function Unit({ id, x, y, w, h, label, sub, tone: t, icon }: {
  id: string; x: number; y: number; w: number; h: number
  label: string; sub?: string; tone?: 'ok' | 'warn' | 'crit' | 'idle'; icon?: ReactNode
}) {
  return (
    <AssetGroup id={id} hitBox={{ x, y, w, h }}>
      <rect x={x} y={y} width={w} height={h} rx="7" fill="url(#pid-vessel)"
        stroke={t ? toneVar(t) : 'var(--line-strong)'} strokeWidth="1.6" />
      <rect x={x} y={y} width={w} height="3" rx="1.5" fill={t ? toneVar(t) : 'var(--line-strong)'} fillOpacity="0.7" />
      <text x={x + w / 2} y={y + h / 2 + (sub ? -2 : 4)} textAnchor="middle" fontSize="11.5" fontWeight="600"
        fill="var(--text)" fontFamily="var(--font-sans)">{label}</text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" fontSize="9"
          fill="var(--text-3)" fontFamily="var(--font-mono)">{sub}</text>
      )}
      {icon}
    </AssetGroup>
  )
}

/** Truck-loading canopy. */
export function Bay({ id, x, y, w, h, label, sub, active }: {
  id: string; x: number; y: number; w: number; h: number; label: string; sub?: string; active?: boolean
}) {
  return (
    <AssetGroup id={id} hitBox={{ x, y, w, h }}>
      <path d={`M${x} ${y + 22} L${x + w / 2} ${y} L${x + w} ${y + 22} Z`} fill="var(--surface-3)"
        stroke="var(--line-strong)" strokeWidth="1.5" />
      <rect x={x + 6} y={y + 22} width={w - 12} height={h - 22} rx="5" fill="url(#pid-vessel)"
        stroke={active ? 'var(--ok)' : 'var(--line-strong)'} strokeWidth="1.5" />
      {/* trailer */}
      <rect x={x + 18} y={y + h - 34} width={w - 36} height="20" rx="3"
        fill={active ? 'var(--ok)' : 'var(--text-3)'} fillOpacity="0.18" stroke="var(--line-strong)" strokeWidth="1.1" />
      <circle cx={x + 30} cy={y + h - 12} r="4.5" fill="var(--surface-3)" stroke="var(--line-strong)" strokeWidth="1.1" />
      <circle cx={x + w - 30} cy={y + h - 12} r="4.5" fill="var(--surface-3)" stroke="var(--line-strong)" strokeWidth="1.1" />
      <text x={x + w / 2} y={y + 40} textAnchor="middle" fontSize="11.5" fontWeight="600"
        fill="var(--text)" fontFamily="var(--font-sans)">{label}</text>
      {sub && <text x={x + w / 2} y={y + 53} textAnchor="middle" fontSize="9"
        fill="var(--text-3)" fontFamily="var(--font-mono)">{sub}</text>}
    </AssetGroup>
  )
}

/** Flare stack with a live flame when the pilot is lit. */
export function FlareStack({ id, x, y, w, h, lit, label, sub }: {
  id: string; x: number; y: number; w: number; h: number; lit?: boolean; label: string; sub?: string
}) {
  return (
    <AssetGroup id={id} hitBox={{ x, y, w, h }}>
      <rect x={x} y={y} width={w} height={h} rx="5" fill="url(#pid-vessel)" stroke="var(--line-strong)" strokeWidth="1.6" />
      {[0.2, 0.4, 0.6, 0.8].map((f) => (
        <line key={f} x1={x} x2={x + w} y1={y + h * f} y2={y + h * f} stroke="var(--line-strong)" strokeWidth="0.9" strokeOpacity="0.5" />
      ))}
      {lit ? (
        <g>
          <path d={`M${x + w / 2 - 11} ${y} q 5 -22 11 -30 q 6 8 11 30 z`} fill="var(--warn)" fillOpacity="0.85">
            <animate attributeName="fill-opacity" values="0.85;0.55;0.85" dur="0.9s" repeatCount="indefinite" />
          </path>
          <path d={`M${x + w / 2 - 5} ${y} q 2 -12 5 -17 q 3 5 5 17 z`} fill="var(--crit)" fillOpacity="0.7" />
        </g>
      ) : (
        <text x={x + w / 2} y={y - 10} textAnchor="middle" fontSize="9.5" fill="var(--text-3)"
          fontFamily="var(--font-sans)">pilot off</text>
      )}
      <text x={x + w / 2} y={y + h + 16} textAnchor="middle" fontSize="11.5" fontWeight="600"
        fill="var(--text)" fontFamily="var(--font-sans)">{label}</text>
      {sub && <text x={x + w / 2} y={y + h + 29} textAnchor="middle" fontSize="9"
        fill="var(--text-3)" fontFamily="var(--font-mono)">{sub}</text>}
    </AssetGroup>
  )
}
