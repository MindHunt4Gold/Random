import { useMemo, useState } from 'react'
import clsx from 'clsx'
import { EVENTS } from '@/data/events'
import { AREAS, areaById } from '@/data/facility'
import { assetById } from '@/data/assets'
import { SEVERITY_TOKEN } from '@/lib/health'
import { dayLabel, since, stamp } from '@/lib/format'
import { useAppStore } from '@/store/useAppStore'
import { toneVar } from '@/lib/tone'
import { Chip, Dot, Empty, Panel } from '@/components/common/Primitives'
import { IconSearch } from '@/components/common/Icons'
import type { PlantEvent } from '@/types'

const KIND_LABEL: Record<PlantEvent['kind'], string> = {
  'alarm-raised': 'Alarm raised', 'alarm-ack': 'Acknowledged', 'alarm-cleared': 'Cleared',
  'state-change': 'State change', setpoint: 'Set point', 'operator-note': 'Operator note',
  maintenance: 'Maintenance', batch: 'Sequence',
}

const KIND_TONE: Record<PlantEvent['kind'], 'crit' | 'ok' | 'info' | 'idle' | 'warn'> = {
  'alarm-raised': 'crit', 'alarm-ack': 'info', 'alarm-cleared': 'ok', 'state-change': 'idle',
  setpoint: 'idle', 'operator-note': 'info', maintenance: 'warn', batch: 'idle',
}

export function Events() {
  const { openAlarm, openAsset } = useAppStore()
  const [q, setQ] = useState('')
  const [areaId, setAreaId] = useState<string | 'all'>('all')
  const [kinds, setKinds] = useState<PlantEvent['kind'][]>([])

  const rows = useMemo(() => {
    const term = q.trim().toLowerCase()
    return EVENTS.filter((e) => {
      if (areaId !== 'all' && e.areaId !== areaId) return false
      if (kinds.length && !kinds.includes(e.kind)) return false
      if (term && !`${e.text} ${e.assetId ?? ''} ${areaById(e.areaId)?.name ?? ''}`.toLowerCase().includes(term)) return false
      return true
    })
  }, [q, areaId, kinds])

  const days = useMemo(() => {
    const m = new Map<string, PlantEvent[]>()
    for (const e of rows) {
      const k = dayLabel(e.at)
      m.set(k, [...(m.get(k) ?? []), e])
    }
    return [...m.entries()]
  }, [rows])

  const toggleKind = (k: PlantEvent['kind']) =>
    setKinds((cur) => (cur.includes(k) ? cur.filter((x) => x !== k) : [...cur, k]))

  return (
    <div className="mx-auto max-w-[1180px] space-y-4 p-4">
      <div>
        <h1 className="text-[20px] font-semibold tracking-tight">History &amp; Events</h1>
        <p className="text-[12.5px] text-[var(--text-2)]">
          Alarm activations, acknowledgements, sequence steps and operator notes across the facility
        </p>
      </div>

      <div className="card flex flex-wrap items-center gap-2 p-2.5">
        <div className="flex min-w-[220px] flex-1 items-center gap-2 rounded-md border border-[var(--line)] bg-[var(--surface-2)] px-2.5 py-1.5">
          <IconSearch size={13} className="text-[var(--text-3)]" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search event text…"
            className="flex-1 bg-transparent text-[12.5px] outline-none placeholder:text-[var(--text-3)]" />
        </div>
        <select value={areaId} onChange={(e) => setAreaId(e.target.value)}
          className="rounded-md border border-[var(--line)] bg-[var(--surface-2)] px-2 py-1.5 text-[11.5px] text-[var(--text-2)] outline-none">
          <option value="all">All areas</option>
          {AREAS.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
        </select>
        <span className="tnum ml-auto text-[11.5px] text-[var(--text-3)]">{rows.length} events</span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(KIND_LABEL) as PlantEvent['kind'][]).map((k) => (
          <Chip key={k} tone={kinds.includes(k) ? 'accent' : 'idle'} onClick={() => toggleKind(k)}>
            {KIND_LABEL[k]}
          </Chip>
        ))}
      </div>

      {rows.length === 0 ? (
        <Panel><Empty>No events match the current filters.</Empty></Panel>
      ) : (
        days.map(([day, list]) => (
          <Panel key={day} title={day} subtitle={`${list.length} events`} dense>
            <ol>
              {list.map((e) => {
                const asset = e.assetId ? assetById(e.assetId) : undefined
                const tone = e.severity ? SEVERITY_TOKEN[e.severity] : KIND_TONE[e.kind]
                return (
                  <li key={e.id}>
                    <button
                      onClick={() => (e.alarmId ? openAlarm(e.alarmId) : e.assetId ? openAsset(e.assetId) : undefined)}
                      disabled={!e.alarmId && !e.assetId}
                      className={clsx('grid w-full items-start gap-3 border-b border-[var(--line)] px-3 py-2 text-left transition',
                        (e.alarmId || e.assetId) && 'hover:bg-[var(--surface-2)]')}
                      style={{ gridTemplateColumns: '84px 8px minmax(0,1fr) 132px 96px' }}
                    >
                      <span className="tnum pt-px text-[11px] text-[var(--text-3)]">{stamp(e.at).split(' · ')[1]}</span>
                      <span className="pt-1.5"><Dot tone={tone} size={7} /></span>
                      <span className="min-w-0">
                        <span className="block text-[12.5px] leading-snug text-[var(--text)]">{e.text}</span>
                        <span className="mt-0.5 block text-[10.5px] text-[var(--text-3)]">
                          {areaById(e.areaId)?.name}{asset && ` · ${asset.name}`}{e.actor && ` · ${e.actor}`}
                        </span>
                      </span>
                      <span className="text-[11px] font-medium" style={{ color: toneVar(tone) }}>{KIND_LABEL[e.kind]}</span>
                      <span className="tnum text-right text-[11px] text-[var(--text-3)]">{since(e.at)} ago</span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </Panel>
        ))
      )}
    </div>
  )
}
