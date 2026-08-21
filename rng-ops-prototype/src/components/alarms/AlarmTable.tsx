import { useMemo, useState } from 'react'
import clsx from 'clsx'
import type { Alarm, Severity } from '@/types'
import { ALARMS, CLUSTERS, isActive } from '@/data/alarms'
import { areaById } from '@/data/facility'
import { assetById } from '@/data/assets'
import { SEVERITY_LABEL, SEVERITY_RANK, SEVERITY_TOKEN } from '@/lib/health'
import { since, stamp } from '@/lib/format'
import { useAppStore } from '@/store/useAppStore'
import { Chip, Dot, Empty } from '@/components/common/Primitives'
import { toneVar } from '@/lib/tone'
import { IconChevron } from '@/components/common/Icons'

const STATE_LABEL: Record<Alarm['state'], string> = {
  'active-unack': 'Active · Unacked',
  'active-ack': 'Active · Acked',
  'cleared-unack': 'Cleared · Unacked',
  normal: 'Normal',
}

export type AlarmSort = 'time' | 'severity' | 'area' | 'duration'

export function AlarmRow({ alarm, compact }: { alarm: Alarm; compact?: boolean }) {
  const openAlarm = useAppStore((s) => s.openAlarm)
  const selected = useAppStore((s) => s.selectedAlarmId === alarm.id)
  const tone = SEVERITY_TOKEN[alarm.severity]
  const area = areaById(alarm.areaId)
  const asset = assetById(alarm.assetId)
  const unacked = alarm.state === 'active-unack'
  const cleared = !isActive(alarm)

  return (
    <button
      onClick={() => openAlarm(alarm.id)}
      className={clsx(
        'group grid w-full items-center gap-3 border-b border-[var(--line)] px-3 text-left transition',
        compact ? 'py-1.5' : 'py-2',
        selected ? 'bg-[var(--accent-soft)]' : 'hover:bg-[var(--surface-2)]',
        cleared && 'opacity-55',
      )}
      style={{
        gridTemplateColumns: compact
          ? 'auto minmax(0,1fr) auto'
          : '4px 84px minmax(0,1fr) 128px 116px 92px 64px',
        borderLeft: `3px solid ${unacked ? toneVar(tone) : 'transparent'}`,
      }}
    >
      {!compact && <Dot tone={tone} size={7} pulse={alarm.severity === 'critical' && unacked} />}

      {!compact && (
        <Chip tone={tone} className="justify-center">
          {SEVERITY_LABEL[alarm.severity]}
        </Chip>
      )}

      <div className="min-w-0">
        <div className="flex items-center gap-2">
          {compact && <Dot tone={tone} size={6} pulse={alarm.severity === 'critical' && unacked} />}
          <span className={clsx('truncate text-[12.5px]', unacked ? 'font-semibold text-[var(--text)]' : 'font-medium text-[var(--text-2)]')}>
            {alarm.label}
          </span>
        </div>
        <div className="mt-0.5 flex items-center gap-2 text-[10.5px] text-[var(--text-3)]">
          <span className="font-mono">{alarm.tag}</span>
          <span>·</span>
          <span className="truncate">{area?.name}</span>
          {!compact && asset && (<><span>·</span><span className="truncate">{asset.name}</span></>)}
          {alarm.clusterId && (
            <Chip tone="idle" className="!px-1 !py-0 !text-[9.5px]">
              {CLUSTERS.find((c) => c.id === alarm.clusterId)?.alarmIds.length}-alarm cluster
            </Chip>
          )}
        </div>
      </div>

      {!compact && (
        <div className="text-[11px]">
          <div className={clsx('font-medium', unacked ? 'text-[var(--text)]' : 'text-[var(--text-2)]')}>
            {STATE_LABEL[alarm.state]}
          </div>
          {alarm.ackBy && <div className="text-[10px] text-[var(--text-3)]">by {alarm.ackBy}</div>}
        </div>
      )}

      {!compact && (
        <div className="tnum text-[11px] text-[var(--text-2)]">
          <div>{stamp(alarm.activeSince).split(' · ')[1]}</div>
          <div className="text-[10px] text-[var(--text-3)]">{stamp(alarm.activeSince).split(' · ')[0]}</div>
        </div>
      )}

      {!compact && <div className="tnum text-[11.5px] font-medium text-[var(--text-2)]">{since(alarm.activeSince)}</div>}

      {compact ? (
        <span className="tnum shrink-0 text-[10.5px] text-[var(--text-3)]">{since(alarm.activeSince)}</span>
      ) : (
        <div className="flex justify-end text-[var(--text-3)] transition group-hover:text-[var(--accent-text)]">
          <IconChevron size={14} />
        </div>
      )}
    </button>
  )
}

export function AlarmTableHeader() {
  const cols = ['', 'Priority', 'Alarm / Source', 'State', 'Active Time', 'Duration', '']
  return (
    <div
      className="grid items-center gap-3 border-b bg-[var(--surface-2)] px-3 py-1.5 text-[10px] font-semibold tracking-[0.06em] text-[var(--text-3)] uppercase"
      style={{ gridTemplateColumns: '4px 84px minmax(0,1fr) 128px 116px 92px 64px' }}
    >
      {cols.map((c, i) => <div key={i} className={i === 6 ? 'text-right' : ''}>{c}</div>)}
    </div>
  )
}

export interface AlarmFilters {
  severities: Severity[]
  areaIds: string[]
  query: string
  onlyUnacked: boolean
  includeCleared: boolean
}

export const DEFAULT_FILTERS: AlarmFilters = {
  severities: [], areaIds: [], query: '', onlyUnacked: false, includeCleared: false,
}

export function filterAlarms(all: Alarm[], f: AlarmFilters, sort: AlarmSort = 'time') {
  const q = f.query.trim().toLowerCase()
  const out = all.filter((a) => {
    if (!f.includeCleared && !isActive(a)) return false
    if (f.onlyUnacked && a.state !== 'active-unack') return false
    if (f.severities.length && !f.severities.includes(a.severity)) return false
    if (f.areaIds.length && !f.areaIds.includes(a.areaId)) return false
    if (q) {
      const hay = `${a.tag} ${a.label} ${a.assetId} ${areaById(a.areaId)?.name ?? ''} ${a.condition}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
  return out.sort((a, b) => {
    if (sort === 'severity') {
      const d = SEVERITY_RANK[b.severity] - SEVERITY_RANK[a.severity]
      if (d) return d
    }
    if (sort === 'area') {
      const d = (areaById(a.areaId)?.name ?? '').localeCompare(areaById(b.areaId)?.name ?? '')
      if (d) return d
    }
    if (sort === 'duration') {
      return new Date(a.activeSince).getTime() - new Date(b.activeSince).getTime()
    }
    return new Date(b.activeSince).getTime() - new Date(a.activeSince).getTime()
  })
}

/** Grouped-by-area presentation used by the alarm centre's "Group by area" mode. */
export function AlarmGroupedList({ alarms }: { alarms: Alarm[] }) {
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})
  const groups = useMemo(() => {
    const m = new Map<string, Alarm[]>()
    for (const a of alarms) {
      const arr = m.get(a.areaId) ?? []
      arr.push(a)
      m.set(a.areaId, arr)
    }
    return [...m.entries()].sort((x, y) => {
      const rank = (l: Alarm[]) => Math.max(...l.map((a) => SEVERITY_RANK[a.severity]))
      return rank(y[1]) - rank(x[1])
    })
  }, [alarms])

  if (!alarms.length) return <Empty>No alarms match the current filters.</Empty>

  return (
    <div>
      {groups.map(([areaId, list]) => {
        const area = areaById(areaId)
        const open = !collapsed[areaId]
        const worst = list.reduce<Severity>((w, a) => (SEVERITY_RANK[a.severity] > SEVERITY_RANK[w] ? a.severity : w), 'advisory')
        return (
          <div key={areaId}>
            <button
              onClick={() => setCollapsed((c) => ({ ...c, [areaId]: !c[areaId] }))}
              className="flex w-full items-center gap-2 border-b bg-[var(--surface-2)] px-3 py-1.5 text-left transition hover:bg-[var(--surface-3)]"
            >
              <IconChevron size={13} className={clsx('text-[var(--text-3)] transition', open && 'rotate-90')} />
              <Dot tone={SEVERITY_TOKEN[worst]} size={7} />
              <span className="text-[12px] font-semibold">{area?.name}</span>
              <span className="tnum text-[11px] text-[var(--text-3)]">{list.length}</span>
              <div className="ml-auto flex gap-1">
                {(['critical', 'high', 'medium', 'low', 'advisory'] as const).map((s) => {
                  const n = list.filter((a) => a.severity === s).length
                  return n ? <Chip key={s} tone={SEVERITY_TOKEN[s]} className="!px-1 !py-0 !text-[10px]">{n}</Chip> : null
                })}
              </div>
            </button>
            {open && list.map((a) => <AlarmRow key={a.id} alarm={a} />)}
          </div>
        )
      })}
    </div>
  )
}

export const ALL_ALARMS = ALARMS
