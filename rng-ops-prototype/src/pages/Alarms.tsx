import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import clsx from 'clsx'
import { ALARMS, CLUSTERS, isActive } from '@/data/alarms'
import { AREAS, areaById } from '@/data/facility'
import { alarmCounts, SEVERITY_LABEL, SEVERITY_ORDER, SEVERITY_TOKEN } from '@/lib/health'
import { since } from '@/lib/format'
import { useAppStore } from '@/store/useAppStore'
import { toneVar } from '@/lib/tone'
import {
  AlarmGroupedList, AlarmRow, AlarmTableHeader, DEFAULT_FILTERS, filterAlarms,
  type AlarmFilters, type AlarmSort,
} from '@/components/alarms/AlarmTable'
import { Btn, Chip, Dot, Empty, Panel } from '@/components/common/Primitives'
import { IconArrowRight, IconFilter, IconSearch, IconWarn } from '@/components/common/Icons'
import type { Severity } from '@/types'

type Mode = 'list' | 'area' | 'cluster'

export function Alarms() {
  const [params] = useSearchParams()
  const openAlarm = useAppStore((s) => s.openAlarm)

  const [filters, setFilters] = useState<AlarmFilters>({
    ...DEFAULT_FILTERS,
    severities: params.get('severity') ? [params.get('severity') as Severity] : [],
    areaIds: params.get('area') ? [params.get('area')!] : [],
  })
  const [sort, setSort] = useState<AlarmSort>('time')
  const [mode, setMode] = useState<Mode>(params.get('group') === 'cluster' ? 'cluster' : 'list')

  const rows = useMemo(() => filterAlarms(ALARMS, filters, sort), [filters, sort])
  const { counts, total, unacked, acked } = alarmCounts()
  const set = (patch: Partial<AlarmFilters>) => setFilters((f) => ({ ...f, ...patch }))

  const toggleSeverity = (s: Severity) =>
    set({ severities: filters.severities.includes(s) ? filters.severities.filter((x) => x !== s) : [...filters.severities, s] })
  const toggleArea = (id: string) =>
    set({ areaIds: filters.areaIds.includes(id) ? filters.areaIds.filter((x) => x !== id) : [...filters.areaIds, id] })

  const filtersActive = filters.severities.length || filters.areaIds.length || filters.query || filters.onlyUnacked || filters.includeCleared

  return (
    <div className="mx-auto max-w-[1720px] space-y-4 p-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[20px] font-semibold tracking-tight">Alarm Centre</h1>
          <p className="text-[12.5px] text-[var(--text-2)]">
            {total} active across {AREAS.length} areas · {unacked} unacknowledged · {acked} acknowledged
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-md border border-[var(--line)] bg-[var(--surface-2)] p-0.5">
          {([['list', 'Flat list'], ['area', 'By area'], ['cluster', 'By situation']] as [Mode, string][]).map(([m, l]) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={clsx('rounded px-2.5 py-1 text-[11.5px] font-medium transition',
                mode === m ? 'bg-[var(--surface)] text-[var(--text)] shadow-sm' : 'text-[var(--text-3)] hover:text-[var(--text-2)]')}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* ---- severity summary ---- */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {SEVERITY_ORDER.map((s) => {
          const on = filters.severities.includes(s)
          return (
            <button
              key={s}
              onClick={() => toggleSeverity(s)}
              className={clsx('card p-3 text-left transition hover:shadow-md', on && 'ring-2')}
              style={{
                borderColor: counts[s] ? `color-mix(in oklab, ${toneVar(SEVERITY_TOKEN[s])} 36%, var(--line))` : undefined,
                ...(on ? { ['--tw-ring-color' as string]: toneVar(SEVERITY_TOKEN[s]) } : {}),
              }}
            >
              <div className="flex items-center gap-1.5">
                <Dot tone={SEVERITY_TOKEN[s]} size={7} pulse={s === 'critical' && counts[s] > 0} />
                <span className="text-[10px] font-semibold tracking-[0.06em] text-[var(--text-3)] uppercase">
                  {SEVERITY_LABEL[s]}
                </span>
              </div>
              <div className="tnum mt-1 text-[22px] leading-none font-semibold"
                style={{ color: counts[s] ? toneVar(SEVERITY_TOKEN[s]) : 'var(--text-3)' }}>
                {counts[s]}
              </div>
            </button>
          )
        })}
        <div className="card p-3">
          <div className="text-[10px] font-semibold tracking-[0.06em] text-[var(--text-3)] uppercase">Situations</div>
          <div className="tnum mt-1 text-[22px] leading-none font-semibold">{CLUSTERS.length}</div>
        </div>
      </div>

      {/* ---- filter bar ---- */}
      <div className="card flex flex-wrap items-center gap-2 p-2.5">
        <div className="flex min-w-[240px] flex-1 items-center gap-2 rounded-md border border-[var(--line)] bg-[var(--surface-2)] px-2.5 py-1.5">
          <IconSearch size={13} className="text-[var(--text-3)]" />
          <input
            value={filters.query}
            onChange={(e) => set({ query: e.target.value })}
            placeholder="Filter by tag, description, area or condition…"
            className="flex-1 bg-transparent text-[12.5px] outline-none placeholder:text-[var(--text-3)]"
          />
        </div>

        <Btn active={filters.onlyUnacked} onClick={() => set({ onlyUnacked: !filters.onlyUnacked })}>
          Unacknowledged only
        </Btn>
        <Btn active={filters.includeCleared} onClick={() => set({ includeCleared: !filters.includeCleared })}>
          Include cleared
        </Btn>

        <div className="flex items-center gap-1.5">
          <IconFilter size={13} className="text-[var(--text-3)]" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as AlarmSort)}
            className="rounded-md border border-[var(--line)] bg-[var(--surface-2)] px-2 py-1 text-[11.5px] text-[var(--text-2)] outline-none"
          >
            <option value="time">Newest first</option>
            <option value="duration">Longest active</option>
            <option value="severity">Severity</option>
            <option value="area">Area</option>
          </select>
        </div>

        {filtersActive ? (
          <Btn onClick={() => setFilters(DEFAULT_FILTERS)}>Clear filters</Btn>
        ) : null}

        <span className="tnum ml-auto text-[11.5px] text-[var(--text-3)]">
          {rows.length} of {ALARMS.length} shown
        </span>
      </div>

      {/* ---- area chips ---- */}
      <div className="flex flex-wrap gap-1.5">
        {AREAS.map((a) => {
          const n = ALARMS.filter((x) => x.areaId === a.id && isActive(x)).length
          const on = filters.areaIds.includes(a.id)
          return (
            <Chip key={a.id} tone={on ? 'accent' : n ? 'warn' : 'idle'} onClick={() => toggleArea(a.id)}
              className={clsx(!n && 'opacity-60')}>
              {a.name}{n > 0 && <span className="tnum opacity-80">{n}</span>}
            </Chip>
          )
        })}
      </div>

      {/* ---- results ---- */}
      {mode === 'cluster' ? (
        <div className="space-y-4">
          {CLUSTERS.map((c) => {
            const list = c.alarmIds.map((id) => ALARMS.find((a) => a.id === id)!).filter(Boolean)
            const tone = SEVERITY_TOKEN[c.severity]
            return (
              <Panel
                key={c.id}
                title={
                  <span className="flex items-center gap-2">
                    <Dot tone={tone} size={8} pulse={c.severity === 'critical'} />
                    {c.title}
                  </span>
                }
                subtitle={`${areaById(c.areaId)?.name} · ${list.length} correlated alarms · oldest ${since(list[list.length - 1]?.activeSince ?? c.id)}`}
                actions={<Btn size="sm" onClick={() => openAlarm(c.alarmIds[0])}>Open first alarm <IconArrowRight size={12} /></Btn>}
                dense
              >
                <div className="border-b px-4 py-3" style={{ background: `color-mix(in oklab, var(--${tone}-soft) 35%, transparent)` }}>
                  <p className="text-[12.5px] leading-relaxed text-[var(--text-2)]">{c.summary}</p>
                  <div className="mt-2 flex items-start gap-2 rounded-md border border-[var(--line)] bg-[var(--surface)] p-2.5">
                    <IconWarn size={14} className="mt-px shrink-0" style={{ color: toneVar(tone) }} />
                    <div>
                      <div className="text-[10px] font-semibold tracking-[0.06em] text-[var(--text-3)] uppercase">
                        Working hypothesis
                      </div>
                      <p className="mt-0.5 text-[12px] leading-relaxed text-[var(--text-2)]">{c.rootCauseHypothesis}</p>
                    </div>
                  </div>
                </div>
                <AlarmTableHeader />
                {list.map((a) => <AlarmRow key={a.id} alarm={a} />)}
              </Panel>
            )
          })}

          <Panel title="Uncorrelated alarms" subtitle="Not part of a modelled situation" dense>
            {(() => {
              const solo = rows.filter((a) => !a.clusterId)
              return solo.length ? (
                <><AlarmTableHeader />{solo.map((a) => <AlarmRow key={a.id} alarm={a} />)}</>
              ) : <Empty>Every matching alarm belongs to a correlated situation.</Empty>
            })()}
          </Panel>
        </div>
      ) : (
        <Panel dense className="overflow-hidden">
          {mode === 'area' ? (
            <AlarmGroupedList alarms={rows} />
          ) : rows.length === 0 ? (
            <Empty>No alarms match the current filters.</Empty>
          ) : (
            <><AlarmTableHeader />{rows.map((a) => <AlarmRow key={a.id} alarm={a} />)}</>
          )}
        </Panel>
      )}
    </div>
  )
}
