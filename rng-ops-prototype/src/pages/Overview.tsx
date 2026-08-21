import { useNavigate } from 'react-router-dom'
import { AREAS, FACILITY } from '@/data/facility'
import { ALARMS, CLUSTERS, isActive } from '@/data/alarms'
import { instrumentById } from '@/data/instruments'
import { alarmCounts, areaHealth, HEALTH_LABEL, HEALTH_TOKEN, offNormalInstruments, SEVERITY_RANK, SEVERITY_TOKEN } from '@/lib/health'
import { since } from '@/lib/format'
import { useAppStore } from '@/store/useAppStore'
import { toneVar } from '@/lib/tone'
import { FacilityFlow } from '@/components/process/FacilityFlow'
import { KpiCard, StatCard } from '@/components/common/KpiCard'
import { Readout } from '@/components/common/Readout'
import { Sparkline } from '@/components/common/Sparkline'
import { AlarmRow } from '@/components/alarms/AlarmTable'
import { Btn, Chip, Dot, Panel } from '@/components/common/Primitives'
import { IconArrowRight, IconCube, IconPin, IconSpark, IconWarn } from '@/components/common/Icons'

export function Overview() {
  const nav = useNavigate()
  const { openAlarm, setFocusArea, locate, live } = useAppStore()
  const { counts, total, unacked } = alarmCounts()

  const active = ALARMS.filter(isActive)
  const topIssues = [...active]
    .sort((a, b) => SEVERITY_RANK[b.severity] - SEVERITY_RANK[a.severity] ||
      new Date(b.activeSince).getTime() - new Date(a.activeSince).getTime())
    .slice(0, 3)

  const recent = [...active]
    .sort((a, b) => new Date(b.activeSince).getTime() - new Date(a.activeSince).getTime())
    .slice(0, 7)

  const abnormal = offNormalInstruments().slice(0, 6)

  const gasIn = (live['FT-2120'] ?? 612) + (live['FT-2220'] ?? 548)
  const rngOut = live['FT-8150'] ?? 782

  return (
    <div className="mx-auto max-w-[1720px] space-y-4 p-4">
      {/* ---- headline ---- */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[20px] font-semibold tracking-tight">Facility Overview</h1>
          <p className="text-[12.5px] text-[var(--text-2)]">
            {FACILITY.designCapacity} · commissioned {FACILITY.commissioned} · {AREAS.length} process areas
          </p>
        </div>
        <div className="flex gap-2">
          <Btn onClick={() => nav('/plant-3d')}><IconCube size={13} />Open 3D plant</Btn>
          <Btn onClick={() => nav('/alarms')}><IconWarn size={13} />Alarm centre</Btn>
        </div>
      </div>

      {/* ---- facility KPI strip ---- */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 xl:grid-cols-7">
        <StatCard label="Raw biogas in" value={Math.round(gasIn).toLocaleString()} unit="scfm" hint="DG-2110 + DG-2210" />
        <StatCard label="RNG injected" value={Math.round(rngOut).toLocaleString()} unit="scfm" hint="FT-8150 header" />
        <KpiCard id="AT-7201" label="Custody CH₄" onClick={() => nav('/trends?tags=AT-7201,AT-5510')} compactCard />
        <KpiCard id="AT-6310" label="Outlet dew point" onClick={() => nav('/trends?tags=AT-6310,TT-6305')} compactCard />
        <StatCard
          label="Active alarms" value={String(total)}
          tone={counts.critical ? 'crit' : counts.high ? 'high' : 'ok'}
          hint={`${unacked} unacknowledged`} onClick={() => nav('/alarms')}
        />
        <StatCard
          label="Critical" value={String(counts.critical)} tone={counts.critical ? 'crit' : 'ok'}
          hint={counts.critical ? 'Immediate attention' : 'None active'} onClick={() => nav('/alarms?severity=critical')}
        />
        <StatCard
          label="Correlated situations" value={String(CLUSTERS.length)} tone="warn"
          hint="Grouped alarm clusters" onClick={() => nav('/alarms?group=cluster')}
        />
      </div>

      {/* ---- flow + triage ---- */}
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_400px]">
        <Panel title="Process flow" subtitle="Click any area to open its process screen" bodyClass="p-3" className="xl:self-start">
          <FacilityFlow />
        </Panel>

        <div className="space-y-4">
          <Panel
            title="Needs attention now"
            subtitle="Ranked by severity, then recency"
            actions={<Btn size="sm" onClick={() => nav('/alarms')}>All alarms</Btn>}
          >
            <div className="space-y-2">
              {topIssues.map((a, i) => {
                const tone = SEVERITY_TOKEN[a.severity]
                const cluster = a.clusterId ? CLUSTERS.find((c) => c.id === a.clusterId) : undefined
                return (
                  <button
                    key={a.id}
                    onClick={() => openAlarm(a.id)}
                    className="w-full rounded-lg border p-2.5 text-left transition hover:shadow-md"
                    style={{
                      borderColor: `color-mix(in oklab, ${toneVar(tone)} 32%, var(--line))`,
                      background: `color-mix(in oklab, var(--${tone}-soft) 45%, var(--surface))`,
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <span className="tnum grid size-5 place-items-center rounded-full text-[10px] font-bold"
                        style={{ background: toneVar(tone), color: 'var(--bg)' }}>{i + 1}</span>
                      <Chip tone={tone}>{a.severity}</Chip>
                      <span className="tnum ml-auto text-[10.5px] text-[var(--text-3)]">{since(a.activeSince)}</span>
                    </div>
                    <div className="mt-1.5 text-[12.5px] leading-snug font-semibold">{a.label}</div>
                    <div className="mt-0.5 font-mono text-[10.5px] text-[var(--text-3)]">{a.tag}</div>
                    {cluster && (
                      <div className="mt-1.5 flex items-center gap-1.5 border-t border-[var(--line)] pt-1.5 text-[10.5px] text-[var(--text-2)]">
                        <IconWarn size={11} />
                        <span className="truncate">Part of: {cluster.title}</span>
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          </Panel>

          <Panel title="Correlated situations" subtitle="Alarms grouped into one operator story">
            <div className="space-y-2">
              {CLUSTERS.map((c) => {
                const tone = SEVERITY_TOKEN[c.severity]
                const area = AREAS.find((a) => a.id === c.areaId)
                return (
                  <button
                    key={c.id}
                    onClick={() => openAlarm(c.alarmIds[0])}
                    className="w-full rounded-lg border border-[var(--line)] bg-[var(--surface-2)] p-2.5 text-left transition hover:border-[var(--line-strong)]"
                  >
                    <div className="flex items-center gap-2">
                      <Dot tone={tone} size={7} pulse={c.severity === 'critical'} />
                      <span className="text-[12px] font-semibold">{c.title}</span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-[11.5px] leading-relaxed text-[var(--text-2)]">{c.summary}</p>
                    <div className="mt-1.5 flex items-center gap-2 text-[10.5px] text-[var(--text-3)]">
                      <Chip tone={tone} className="!px-1 !py-0 !text-[9.5px]">{c.alarmIds.length} alarms</Chip>
                      <span>{area?.name}</span>
                      <span className="ml-auto flex items-center gap-1 text-[var(--accent-text)]">
                        Investigate <IconArrowRight size={11} />
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </Panel>
        </div>
      </div>

      {/* ---- area cards ---- */}
      <Panel title="Process areas" subtitle="Health, headline values and active alarm counts" bodyClass="p-3">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {[...AREAS].sort((a, b) => a.flowIndex - b.flowIndex).map((area) => {
            const health = areaHealth(area.id)
            const tone = HEALTH_TOKEN[health]
            const areaAlarms = ALARMS.filter((a) => a.areaId === area.id && isActive(a))
            const kpiIds = area.kpis.map((k) => k.instrumentId).filter(Boolean) as string[]
            return (
              <div
                key={area.id}
                className="card group cursor-pointer overflow-hidden transition hover:shadow-lg"
                style={health !== 'normal' ? { borderColor: `color-mix(in oklab, ${toneVar(tone)} 38%, var(--line))` } : undefined}
                onClick={() => { setFocusArea(area.id); nav(`/process/${area.slug}`) }}
              >
                <div className="h-0.5 w-full" style={{ background: toneVar(tone) }} />
                <div className="p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="truncate text-[13px] font-semibold tracking-tight">{area.name}</div>
                      <div className="mt-0.5 line-clamp-1 text-[10.5px] text-[var(--text-3)]">{area.blurb}</div>
                    </div>
                    <Chip tone={tone}>
                      <Dot tone={tone} size={5} pulse={health === 'critical'} />
                      {HEALTH_LABEL[health]}
                    </Chip>
                  </div>

                  <div className="mt-2.5 grid grid-cols-3 gap-2 border-t border-[var(--line)] pt-2.5">
                    {area.kpis.slice(0, 3).map((k, i) => (
                      <div key={i} className="min-w-0">
                        {k.instrumentId ? (
                          <Readout id={k.instrumentId} label={k.label} size="sm" />
                        ) : (
                          <div>
                            <div className="truncate text-[10px] font-medium tracking-wide text-[var(--text-3)] uppercase">{k.label}</div>
                            <div className="tnum text-[12px] font-semibold">{k.value}<span className="ml-0.5 text-[10px] text-[var(--text-3)]">{k.unit}</span></div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      {areaAlarms.length === 0 ? (
                        <span className="text-[10.5px] text-[var(--text-3)]">No active alarms</span>
                      ) : (
                        (['critical', 'high', 'medium', 'low', 'advisory'] as const).map((s) => {
                          const n = areaAlarms.filter((a) => a.severity === s).length
                          return n ? <Chip key={s} tone={SEVERITY_TOKEN[s]} className="!px-1 !py-0 !text-[9.5px]">{n} {s}</Chip> : null
                        })
                      )}
                    </div>
                    {kpiIds[0] && instrumentById(kpiIds[0])?.kind !== 'discrete' && (
                      <Sparkline id={kpiIds[0]} width={56} height={18} showBand={false} />
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </Panel>

      {/* ---- future capability strip ---- */}
      <Panel
        title="Future capability"
        subtitle="Deliberately non-functional in this prototype — shown to frame what a production build would add"
        bodyClass="p-3"
      >
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { t: 'Live read-only integration', d: 'A one-way historian / OPC-UA subscription feeding the same value map the simulator writes to today. No write path, ever.' },
            { t: 'Document & P&ID linking', d: 'Every asset already carries document stubs. Production would resolve them to the real drawing set and deep-link to the sheet.' },
            { t: 'Maintenance records', d: 'Work orders and service history from the CMMS, shown next to runtime hours on each asset panel.' },
            { t: 'AI-assisted alarm explanation', d: 'Summarise what changed before an alarm activated, rank plausible causes against history, and draft the shift-log entry.' },
          ].map((c) => (
            <div key={c.t} className="rounded-lg border border-dashed border-[var(--line-strong)] p-3">
              <div className="flex items-center gap-2">
                <IconSpark size={13} className="text-[var(--text-3)]" />
                <span className="text-[12px] font-semibold">{c.t}</span>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[var(--text-3)]">{c.d}</p>
            </div>
          ))}
        </div>
      </Panel>

      {/* ---- bottom row ---- */}
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_420px]">
        <Panel
          title="Most recent alarms"
          subtitle="Newest first across the whole facility"
          actions={<Btn size="sm" onClick={() => nav('/alarms')}>Open alarm centre</Btn>}
          dense
        >
          {recent.map((a) => <AlarmRow key={a.id} alarm={a} />)}
        </Panel>

        <Panel title="Readings outside their band" subtitle="Live values off normal, worst first">
          <div className="space-y-1">
            {abnormal.map((i) => (
              <button
                key={i.id}
                onClick={() => { locate(i.assetId); setFocusArea(i.areaId) }}
                onDoubleClick={() => nav('/plant-3d')}
                className="flex w-full items-center gap-3 rounded-md px-1.5 py-1.5 text-left transition hover:bg-[var(--surface-2)]"
              >
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[12px] text-[var(--text-2)]">{i.name}</div>
                  <div className="font-mono text-[10px] text-[var(--text-3)]">{i.id}</div>
                </div>
                <Sparkline id={i.id} width={64} height={20} />
                <Readout id={i.id} size="sm" align="right" className="w-20" />
              </button>
            ))}
          </div>
          <div className="mt-2 flex items-center gap-1.5 border-t border-[var(--line)] pt-2 text-[10.5px] text-[var(--text-3)]">
            <IconPin size={11} /> Click to pre-select in the 3D view.
          </div>
        </Panel>
      </div>
    </div>
  )
}
