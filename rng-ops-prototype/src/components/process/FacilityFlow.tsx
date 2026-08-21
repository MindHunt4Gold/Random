import { useNavigate } from 'react-router-dom'
import { areaById } from '@/data/facility'
import { instrumentById } from '@/data/instruments'
import { alarmsInArea, isActive } from '@/data/alarms'
import { areaHealth, HEALTH_TOKEN, bandOf, BAND_TOKEN, SEVERITY_RANK } from '@/lib/health'
import { readValue } from '@/lib/format'
import { useAppStore } from '@/store/useAppStore'
import { toneVar } from '@/lib/tone'

/* ------------------------------------------------------------------ *
 *  Facility flow map.
 *
 *  Same information as the legacy overview mimic — process areas and the
 *  path between them — but every block carries its own health, its live
 *  headline value and an alarm count, so the operator can triage from
 *  this one screen instead of opening each area to find out.
 * ------------------------------------------------------------------ */

interface FlowNode {
  areaId: string
  x: number; y: number; w: number; h: number
  kpi?: string
  caption?: string
}

const W = 168
const H = 62

const NODES: FlowNode[] = [
  { areaId: 'AR-MH', x: 24, y: 236, w: W, h: H, kpi: 'LT-1105', caption: 'Day tank' },
  { areaId: 'AR-MM', x: 216, y: 236, w: W, h: H, kpi: 'PT-1112', caption: 'Distribution' },
  { areaId: 'AR-DG1', x: 408, y: 186, w: W, h: H, kpi: 'TT-2104', caption: 'DG-2110' },
  { areaId: 'AR-DG2', x: 408, y: 286, w: W, h: H, kpi: 'TT-2204', caption: 'DG-2210' },
  { areaId: 'AR-FL', x: 408, y: 56, w: W, h: H, kpi: 'XI-3502', caption: 'FL-3510' },
  { areaId: 'AR-GU', x: 616, y: 236, w: W, h: H, kpi: 'AT-5510', caption: 'MEM-5510' },
  { areaId: 'AR-GD', x: 808, y: 236, w: W, h: H, kpi: 'AT-6310', caption: 'DRY-6301/02' },
  { areaId: 'AR-CP', x: 1000, y: 236, w: W, h: H, kpi: 'PT-8110', caption: 'CMP-8102' },
  { areaId: 'AR-CH', x: 1000, y: 352, w: W, h: H, kpi: 'AT-7201', caption: 'AN-7201' },
  { areaId: 'AR-TL', x: 1000, y: 120, w: W, h: H, kpi: 'PT-9110', caption: 'Bay 1 / Bay 2' },
  { areaId: 'AR-UT', x: 216, y: 372, w: W, h: H, kpi: 'TT-4310', caption: 'Boiler · Containers' },
]

type EdgeKind = 'gas' | 'slurry' | 'hot'
interface Edge { d: string; kind: EdgeKind; animated?: boolean; label?: string; lx?: number; ly?: number }

const EDGES: Edge[] = [
  // substrate
  { d: 'M192 267 H216', kind: 'slurry' },
  { d: 'M384 267 H396 V217 H408', kind: 'slurry' },
  { d: 'M384 267 V317 H408', kind: 'slurry' },
  { d: 'M108 298 V412 H44', kind: 'slurry', label: 'to lagoon', lx: 114, ly: 407 },
  // biogas out of digesters
  { d: 'M576 217 H596 V267 H616', kind: 'gas', animated: true, label: 'biogas', lx: 578, ly: 258 },
  { d: 'M576 317 H596 V267', kind: 'gas', animated: true },
  // relief to flare
  { d: 'M492 186 V118', kind: 'gas', label: 'surplus / off-spec', lx: 500, ly: 150 },
  // product chain
  { d: 'M784 267 H808', kind: 'gas', animated: true },
  { d: 'M976 267 H1000', kind: 'gas', animated: true },
  { d: 'M1084 236 V182', kind: 'gas', animated: true, label: 'RNG', lx: 1092, ly: 212 },
  { d: 'M1084 298 V352', kind: 'gas', animated: true, label: 'sample', lx: 1092, ly: 328 },
  // heating loop
  { d: 'M300 372 V336 H492 V248', kind: 'hot', animated: true, label: 'heating loop', lx: 308, ly: 330 },
]

const EDGE_COLOR: Record<EdgeKind, string> = {
  gas: 'var(--pipe-gas)', slurry: 'var(--pipe-slurry)', hot: 'var(--pipe-hot)',
}

export function FacilityFlow() {
  const nav = useNavigate()
  const setFocusArea = useAppStore((s) => s.setFocusArea)
  const live = useAppStore((s) => s.live)

  return (
    <div className="eng-grid relative w-full overflow-x-auto rounded-xl border bg-[var(--bg-sunken)]">
      <svg viewBox="0 0 1176 442" className="h-auto w-full min-w-[900px]" role="img" aria-label="Facility process flow">
        <defs>
          {(['gas', 'slurry', 'hot'] as EdgeKind[]).map((k) => (
            <marker key={k} id={`ar-${k}`} markerWidth="7" markerHeight="7" refX="5.4" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 z" fill={EDGE_COLOR[k]} />
            </marker>
          ))}
        </defs>

        {EDGES.map((e, i) => (
          <g key={i}>
            <path d={e.d} fill="none" stroke={EDGE_COLOR[e.kind]} strokeWidth="2" strokeOpacity="0.42"
              markerEnd={`url(#ar-${e.kind})`} strokeLinejoin="round" />
            {e.animated && (
              <path d={e.d} fill="none" stroke={EDGE_COLOR[e.kind]} strokeWidth="2.4" className="flow-dash" strokeLinecap="round" />
            )}
            {e.label && (
              <text x={e.lx} y={e.ly} fontSize="9.5" fill="var(--text-3)" fontFamily="var(--font-sans)" letterSpacing="0.02em">
                {e.label}
              </text>
            )}
          </g>
        ))}

        {NODES.map((n) => {
          const area = areaById(n.areaId)!
          const health = areaHealth(n.areaId)
          const tone = HEALTH_TOKEN[health]
          const alarms = alarmsInArea(n.areaId).filter(isActive)
          const worst = alarms.reduce((w, a) => Math.max(w, SEVERITY_RANK[a.severity]), 0)
          const inst = n.kpi ? instrumentById(n.kpi) : undefined
          const v = inst ? (live[inst.id] ?? inst.value) : 0
          const band = inst ? bandOf(inst, v) : 'normal'
          const valueTone = inst?.kind === 'discrete' && v >= 1 ? 'crit' : BAND_TOKEN[band]
          const abnormal = band !== 'normal' || (inst?.kind === 'discrete' && v >= 1)
          const critical = health === 'critical'

          return (
            <g
              key={n.areaId}
              className="cursor-pointer"
              onClick={() => { setFocusArea(n.areaId); nav(`/process/${area.slug}`) }}
            >
              <rect
                x={n.x} y={n.y} width={n.w} height={n.h} rx="9"
                fill="var(--surface)"
                stroke={health === 'normal' ? 'var(--line-strong)' : toneVar(tone)}
                strokeWidth={health === 'normal' ? 1 : 1.8}
                className="transition-[filter] hover:brightness-110"
              />
              {critical && (
                <rect x={n.x - 3} y={n.y - 3} width={n.w + 6} height={n.h + 6} rx="12"
                  fill="none" stroke={toneVar('crit')} strokeWidth="1.2" strokeOpacity="0.45">
                  <animate attributeName="stroke-opacity" values="0.45;0.05;0.45" dur="2.2s" repeatCount="indefinite" />
                </rect>
              )}
              {/* health rail */}
              <rect x={n.x} y={n.y} width="4" height={n.h} rx="2" fill={toneVar(tone)} />

              <text x={n.x + 13} y={n.y + 19} fontSize="12" fontWeight="600" fill="var(--text)" fontFamily="var(--font-sans)">
                {area.name}
              </text>
              <text x={n.x + 13} y={n.y + 32} fontSize="9" fill="var(--text-3)" fontFamily="var(--font-mono)">
                {n.caption}
              </text>

              {inst && (
                <>
                  <text x={n.x + 13} y={n.y + 51} fontSize="15" fontWeight="600" fontFamily="var(--font-sans)"
                    fill={abnormal ? toneVar(valueTone) : 'var(--text)'} style={{ fontVariantNumeric: 'tabular-nums' }}>
                    {readValue(inst, v)}
                    {inst.kind !== 'discrete' && (
                      <tspan fontSize="9" fontWeight="500" fill="var(--text-3)" dx="3">{inst.unit}</tspan>
                    )}
                  </text>
                  <text x={n.x + n.w - 11} y={n.y + 51} fontSize="8.5" textAnchor="end" fill="var(--text-3)" fontFamily="var(--font-mono)">
                    {inst.id}
                  </text>
                </>
              )}

              {alarms.length > 0 && (
                <g>
                  <rect x={n.x + n.w - 34} y={n.y + 8} width="26" height="15" rx="7.5"
                    fill={toneVar(worst >= 5 ? 'crit' : worst >= 4 ? 'high' : 'warn')} />
                  <text x={n.x + n.w - 21} y={n.y + 19} fontSize="9.5" fontWeight="700" textAnchor="middle"
                    fill="var(--bg)" fontFamily="var(--font-sans)">
                    {alarms.length}
                  </text>
                </g>
              )}
            </g>
          )
        })}

        {/* endpoints */}
        <text x="1084" y="110" fontSize="10" fill="var(--text-3)" fontFamily="var(--font-sans)" textAnchor="middle">
          Virtual pipeline
        </text>
      </svg>

      <div className="pointer-events-none absolute right-3 bottom-3 flex gap-3 rounded-md border border-[var(--line)] bg-[var(--surface)]/90 px-2.5 py-1.5 text-[10px] text-[var(--text-3)] backdrop-blur">
        {([['gas', 'Biogas / RNG'], ['slurry', 'Substrate'], ['hot', 'Heating loop']] as [EdgeKind, string][]).map(([k, l]) => (
          <span key={k} className="flex items-center gap-1.5">
            <span className="h-0.5 w-4 rounded" style={{ background: EDGE_COLOR[k] }} />{l}
          </span>
        ))}
      </div>
    </div>
  )
}
