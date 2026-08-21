import { useMemo, useState } from 'react'
import clsx from 'clsx'
import { ASSETS } from '@/data/assets'
import { AREAS, areaById } from '@/data/facility'
import { instrumentsForAsset } from '@/data/instruments'
import { alarmsForAsset, isActive } from '@/data/alarms'
import { nodeById } from '@/data/layout3d'
import { assetHealth, HEALTH_LABEL, HEALTH_TOKEN } from '@/lib/health'
import { useAppStore } from '@/store/useAppStore'
import { Chip, Dot, Empty, Panel } from '@/components/common/Primitives'
import { IconSearch } from '@/components/common/Icons'
import type { AssetKind, RunState } from '@/types'

const RUN_TONE: Record<RunState, 'ok' | 'idle' | 'warn' | 'crit' | 'info'> = {
  running: 'ok', standby: 'info', stopped: 'idle', fault: 'crit', maintenance: 'warn', blocked: 'warn',
}

export function Assets() {
  const openAsset = useAppStore((s) => s.openAsset)
  const [q, setQ] = useState('')
  const [kind, setKind] = useState<AssetKind | 'all'>('all')
  const [areaId, setAreaId] = useState<string | 'all'>('all')

  const kinds = useMemo(() => [...new Set(ASSETS.map((a) => a.kind))].sort(), [])

  const rows = useMemo(() => {
    const term = q.trim().toLowerCase()
    return ASSETS.filter((a) => {
      if (kind !== 'all' && a.kind !== kind) return false
      if (areaId !== 'all' && a.areaId !== areaId) return false
      if (term && !`${a.id} ${a.name} ${a.kind}`.toLowerCase().includes(term)) return false
      return true
    })
  }, [q, kind, areaId])

  const grouped = useMemo(() => {
    const m = new Map<string, typeof rows>()
    for (const a of rows) m.set(a.areaId, [...(m.get(a.areaId) ?? []), a])
    return m
  }, [rows])

  return (
    <div className="mx-auto max-w-[1720px] space-y-4 p-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[20px] font-semibold tracking-tight">Asset Register</h1>
          <p className="text-[12.5px] text-[var(--text-2)]">
            {ASSETS.length} modelled assets · click any row for its detail panel, live values and relationships
          </p>
        </div>
      </div>

      <div className="card flex flex-wrap items-center gap-2 p-2.5">
        <div className="flex min-w-[240px] flex-1 items-center gap-2 rounded-md border border-[var(--line)] bg-[var(--surface-2)] px-2.5 py-1.5">
          <IconSearch size={13} className="text-[var(--text-3)]" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search asset tag or name…"
            className="flex-1 bg-transparent text-[12.5px] outline-none placeholder:text-[var(--text-3)]" />
        </div>
        <select value={areaId} onChange={(e) => setAreaId(e.target.value)}
          className="rounded-md border border-[var(--line)] bg-[var(--surface-2)] px-2 py-1.5 text-[11.5px] text-[var(--text-2)] outline-none">
          <option value="all">All areas</option>
          {AREAS.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
        </select>
        <select value={kind} onChange={(e) => setKind(e.target.value as AssetKind | 'all')}
          className="rounded-md border border-[var(--line)] bg-[var(--surface-2)] px-2 py-1.5 text-[11.5px] text-[var(--text-2)] capitalize outline-none">
          <option value="all">All types</option>
          {kinds.map((k) => <option key={k} value={k}>{k.replace('-', ' ')}</option>)}
        </select>
        <span className="tnum ml-auto text-[11.5px] text-[var(--text-3)]">{rows.length} assets</span>
      </div>

      {rows.length === 0 ? (
        <Panel><Empty>No assets match the current filters.</Empty></Panel>
      ) : (
        <div className="space-y-4">
          {AREAS.filter((a) => grouped.has(a.id)).map((area) => (
            <Panel key={area.id} title={area.name} subtitle={`${grouped.get(area.id)!.length} assets`} dense>
              <div
                className="grid items-center gap-3 border-b bg-[var(--surface-2)] px-3 py-1.5 text-[10px] font-semibold tracking-[0.06em] text-[var(--text-3)] uppercase"
                style={{ gridTemplateColumns: '8px 108px minmax(0,1fr) 116px 96px 76px 72px 72px' }}
              >
                <div /><div>Tag</div><div>Description</div><div>Type</div><div>State</div>
                <div>Health</div><div className="text-right">Tags</div><div className="text-right">Runtime</div>
              </div>
              {grouped.get(area.id)!.map((a) => {
                const health = assetHealth(a.id)
                const alarms = alarmsForAsset(a.id).filter(isActive)
                return (
                  <button
                    key={a.id}
                    onClick={() => openAsset(a.id)}
                    className="grid w-full items-center gap-3 border-b border-[var(--line)] px-3 py-1.5 text-left transition last:border-b-0 hover:bg-[var(--surface-2)]"
                    style={{ gridTemplateColumns: '8px 108px minmax(0,1fr) 116px 96px 76px 72px 72px' }}
                  >
                    <Dot tone={HEALTH_TOKEN[health]} size={7} pulse={health === 'critical'} />
                    <span className="font-mono text-[11.5px] text-[var(--text-2)]">{a.id}</span>
                    <span className="min-w-0 truncate text-[12.5px] font-medium">
                      {a.name}
                      {alarms.length > 0 && (
                        <Chip tone="high" className="ml-2 !px-1 !py-0 !text-[9.5px]">{alarms.length} alarm{alarms.length > 1 ? 's' : ''}</Chip>
                      )}
                      {!nodeById(a.id) && (
                        <span className="ml-2 text-[10px] text-[var(--text-3)]">not in 3D model</span>
                      )}
                    </span>
                    <span className="text-[11.5px] text-[var(--text-3)] capitalize">{a.kind.replace('-', ' ')}</span>
                    <Chip tone={RUN_TONE[a.runState]} className="!text-[10px] capitalize">{a.runState}</Chip>
                    <span className={clsx('text-[11px] font-medium')}
                      style={{ color: health === 'normal' ? 'var(--text-3)' : `var(--${HEALTH_TOKEN[health]})` }}>
                      {HEALTH_LABEL[health]}
                    </span>
                    <span className="tnum text-right text-[11.5px] text-[var(--text-3)]">{instrumentsForAsset(a.id).length}</span>
                    <span className="tnum text-right text-[11.5px] text-[var(--text-3)]">
                      {a.runtimeHrs ? `${(a.runtimeHrs / 1000).toFixed(1)}k` : '—'}
                    </span>
                  </button>
                )
              })}
            </Panel>
          ))}
        </div>
      )}

      <Panel title="Asset relationship graph" subtitle="Future capability placeholder">
        <div className="rounded-lg border border-dashed border-[var(--line-strong)] p-4 text-[12px] text-[var(--text-3)]">
          A force-directed view of upstream/downstream relationships would sit here, letting an operator trace a
          disturbance from {areaById('AR-MH')?.name} through to the injection header. The relationship data already
          exists on every asset record — only the rendering is out of scope for this prototype.
        </div>
      </Panel>
    </div>
  )
}
