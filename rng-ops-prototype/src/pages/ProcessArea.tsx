import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { areaBySlug } from '@/data/facility'
import { assetsInArea } from '@/data/assets'
import { alarmsInArea, isActive } from '@/data/alarms'
import { instrumentsInArea, instrumentById } from '@/data/instruments'
import { eventsForArea } from '@/data/events'
import { areaHealth, assetHealth, HEALTH_TOKEN, offNormalInstruments, SEVERITY_RANK, SEVERITY_TOKEN } from '@/lib/health'
import { since, stamp } from '@/lib/format'
import { useAppStore } from '@/store/useAppStore'
import { DIAGRAMS } from '@/components/process/diagrams'
import { AlarmRow } from '@/components/alarms/AlarmTable'
import { Readout } from '@/components/common/Readout'
import { Sparkline } from '@/components/common/Sparkline'
import { TrendChart, WindowPicker } from '@/components/trends/TrendChart'
import { Btn, Chip, Dot, Empty, HealthBadge, Panel, Tag } from '@/components/common/Primitives'
import { IconCube, IconSpark } from '@/components/common/Icons'
import type { RunState, TrendWindow } from '@/types'

const RUN_TONE: Record<RunState, 'ok' | 'idle' | 'warn' | 'crit' | 'info'> = {
  running: 'ok', standby: 'info', stopped: 'idle', fault: 'crit', maintenance: 'warn', blocked: 'warn',
}

export function ProcessArea() {
  const { slug = '' } = useParams()
  const nav = useNavigate()
  const { openAsset, setFocusArea, locate } = useAppStore()
  const [win, setWin] = useState<TrendWindow>('8h')

  const area = areaBySlug(slug)
  if (!area) {
    return <div className="p-8 text-[13px] text-[var(--text-2)]">Unknown process area “{slug}”.</div>
  }

  const Diagram = DIAGRAMS[slug]
  const health = areaHealth(area.id)
  const alarms = alarmsInArea(area.id).filter(isActive)
    .sort((a, b) => SEVERITY_RANK[b.severity] - SEVERITY_RANK[a.severity])
  const assets = assetsInArea(area.id)
  const abnormal = offNormalInstruments(area.id)
  const events = eventsForArea(area.id).slice(0, 8)
  const trendable = instrumentsInArea(area.id).filter((i) => i.kind !== 'discrete' && i.kind !== 'runtime')
  const featured = area.kpis.map((k) => k.instrumentId).filter(Boolean) as string[]

  return (
    <div className="mx-auto max-w-[1720px] space-y-4 p-4">
      {/* ---- header ---- */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <h1 className="text-[20px] font-semibold tracking-tight">{area.name}</h1>
            <HealthBadge health={health} />
            {alarms.length > 0 && (
              <div className="flex gap-1">
                {(['critical', 'high', 'medium', 'low', 'advisory'] as const).map((s) => {
                  const n = alarms.filter((a) => a.severity === s).length
                  return n ? <Chip key={s} tone={SEVERITY_TOKEN[s]}>{n} {s}</Chip> : null
                })}
              </div>
            )}
          </div>
          <p className="mt-0.5 max-w-3xl text-[12.5px] text-[var(--text-2)]">{area.blurb}</p>
        </div>
        <div className="flex gap-2">
          <Btn onClick={() => { setFocusArea(area.id); nav('/plant-3d') }}><IconCube size={13} />View in 3D</Btn>
          <Btn onClick={() => nav(`/trends?tags=${trendable.slice(0, 4).map((i) => i.id).join(',')}`)}>
            <IconSpark size={13} />Area trends
          </Btn>
        </div>
      </div>

      {/* ---- KPI strip ---- */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {area.kpis.map((k, i) => (
          <div key={i} className="card flex items-center justify-between gap-2 p-2.5">
            {k.instrumentId ? (
              <>
                <Readout id={k.instrumentId} label={k.label} showTag size="lg" />
                {instrumentById(k.instrumentId)?.kind !== 'discrete' && (
                  <Sparkline id={k.instrumentId} width={62} height={26} />
                )}
              </>
            ) : (
              <div>
                <div className="text-[10px] font-medium tracking-wide text-[var(--text-3)] uppercase">{k.label}</div>
                <div className="tnum mt-0.5 text-[19px] font-semibold">
                  {k.value}<span className="ml-1 text-[11px] font-medium text-[var(--text-3)]">{k.unit}</span>
                </div>
              </div>
            )}
          </div>
        ))}
        <div className="card flex flex-col justify-center p-2.5">
          <div className="text-[10px] font-medium tracking-wide text-[var(--text-3)] uppercase">Equipment</div>
          <div className="tnum mt-0.5 text-[19px] font-semibold">{assets.length}</div>
        </div>
        <div className="card flex flex-col justify-center p-2.5">
          <div className="text-[10px] font-medium tracking-wide text-[var(--text-3)] uppercase">Off-normal tags</div>
          <div className="tnum mt-0.5 text-[19px] font-semibold"
            style={{ color: abnormal.length ? 'var(--warn)' : 'var(--text)' }}>{abnormal.length}</div>
        </div>
      </div>

      {/* ---- diagram + rail ---- */}
      <div className="grid gap-4 2xl:grid-cols-[minmax(0,1fr)_380px]">
        <Panel
          title="Process diagram"
          subtitle="Click any symbol to open its equipment detail"
          bodyClass="p-2"
          className="2xl:self-start"
        >
          {Diagram ? <Diagram /> : <Empty>No diagram is defined for this area yet.</Empty>}
        </Panel>

        <div className="space-y-4">
          <Panel title={`Area alarms (${alarms.length})`} dense
            actions={<Btn size="sm" onClick={() => nav(`/alarms?area=${area.id}`)}>Alarm centre</Btn>}>
            {alarms.length === 0
              ? <Empty>No active alarms in this area.</Empty>
              : alarms.map((a) => <AlarmRow key={a.id} alarm={a} compact />)}
          </Panel>

          <Panel title="Equipment" subtitle={`${assets.length} assets in ${area.name}`} dense>
            <div className="max-h-[280px] overflow-auto">
              {assets.map((a) => (
                <button
                  key={a.id}
                  onClick={() => openAsset(a.id)}
                  className="flex w-full items-center gap-2.5 border-b border-[var(--line)] px-3 py-1.5 text-left transition last:border-b-0 hover:bg-[var(--surface-2)]"
                >
                  <Dot tone={HEALTH_TOKEN[assetHealth(a.id)]} size={6} />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[11.5px] font-medium">{a.name}</div>
                    <div className="font-mono text-[10px] text-[var(--text-3)]">{a.id}</div>
                  </div>
                  <Chip tone={RUN_TONE[a.runState]} className="!px-1 !py-0 !text-[9.5px] capitalize">
                    {a.runState}
                  </Chip>
                </button>
              ))}
            </div>
          </Panel>

          <Panel title="Readings off normal">
            {abnormal.length === 0 ? (
              <Empty>Every tag in this area is inside its band.</Empty>
            ) : (
              <div className="space-y-1">
                {abnormal.map((i) => (
                  <button key={i.id} onClick={() => { locate(i.assetId); openAsset(i.assetId) }}
                    className="flex w-full items-center gap-2.5 rounded-md px-1.5 py-1 text-left transition hover:bg-[var(--surface-2)]">
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[11.5px] text-[var(--text-2)]">{i.name}</div>
                      <Tag id={i.id} className="!px-1 !py-0 !text-[9.5px]" />
                    </div>
                    <Sparkline id={i.id} width={54} height={18} />
                    <Readout id={i.id} size="sm" align="right" className="w-[74px]" />
                  </button>
                ))}
              </div>
            )}
          </Panel>
        </div>
      </div>

      {/* ---- trends + events ---- */}
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_420px]">
        <Panel
          title="Area trends"
          subtitle="Headline variables for this area"
          actions={<WindowPicker value={win} onChange={setWin} />}
        >
          <div className="grid gap-4 md:grid-cols-2">
            {featured.filter((f) => instrumentById(f)?.kind !== 'discrete').slice(0, 4).map((f) => (
              <div key={f}>
                <div className="mb-1 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Tag id={f} />
                    <span className="truncate text-[11.5px] text-[var(--text-2)]">{instrumentById(f)?.name}</span>
                  </div>
                  <Readout id={f} size="sm" align="right" />
                </div>
                <TrendChart id={f} window={win} height={140} showAxisLabels={false}
                  markers={alarms.filter((a) => a.instrumentId === f)} />
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Area event log" subtitle="Most recent first">
          {events.length === 0 ? <Empty>No recorded events for this area.</Empty> : (
            <ol className="space-y-2.5">
              {events.map((e) => (
                <li key={e.id} className="flex gap-2.5">
                  <div className="flex flex-col items-center pt-1">
                    <Dot tone={e.severity ? SEVERITY_TOKEN[e.severity] : 'idle'} size={6} />
                    <div className="mt-1 w-px flex-1 bg-[var(--line)]" />
                  </div>
                  <div className="min-w-0 flex-1 pb-1">
                    <div className="text-[12px] leading-snug text-[var(--text-2)]">{e.text}</div>
                    <div className="tnum mt-0.5 text-[10.5px] text-[var(--text-3)]">
                      {stamp(e.at)} · {since(e.at)} ago{e.actor && ` · ${e.actor}`}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </Panel>
      </div>
    </div>
  )
}
