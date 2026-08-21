import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import clsx from 'clsx'
import { useAppStore } from '@/store/useAppStore'
import { alarmById, ALARMS, clusterById, isActive } from '@/data/alarms'
import { areaById } from '@/data/facility'
import { assetById } from '@/data/assets'
import { instrumentById } from '@/data/instruments'
import { eventsForAlarm, EVENTS } from '@/data/events'
import { nearbyAssets } from '@/lib/spatial'
import { SEVERITY_LABEL, SEVERITY_TOKEN } from '@/lib/health'
import { duration, since, stamp } from '@/lib/format'
import { toneVar } from '@/lib/tone'
import { Btn, Chip, Dot, Label, Panel, Tag } from '@/components/common/Primitives'
import { Readout } from '@/components/common/Readout'
import { TrendChart, WindowPicker } from '@/components/trends/TrendChart'
import { IconArrowRight, IconCheck, IconClose, IconPin, IconSpark, IconWarn } from '@/components/common/Icons'
import type { TrendWindow } from '@/types'

const STATE_TEXT = {
  'active-unack': 'Active · Unacknowledged',
  'active-ack': 'Active · Acknowledged',
  'cleared-unack': 'Cleared · Unacknowledged',
  normal: 'Normal',
} as const

export function AlarmDetailPanel() {
  const id = useAppStore((s) => s.selectedAlarmId)
  const openAlarm = useAppStore((s) => s.openAlarm)
  const openAsset = useAppStore((s) => s.openAsset)
  const locate = useAppStore((s) => s.locate)
  const setFocusArea = useAppStore((s) => s.setFocusArea)
  const nav = useNavigate()
  const [win, setWin] = useState<TrendWindow>('8h')

  const alarm = id ? alarmById(id) : undefined
  if (!alarm) return null

  const area = areaById(alarm.areaId)
  const asset = assetById(alarm.assetId)
  const cluster = alarm.clusterId ? clusterById(alarm.clusterId) : undefined
  const tone = SEVERITY_TOKEN[alarm.severity]
  const related = (alarm.relatedAlarmIds ?? []).map((r) => alarmById(r)).filter(Boolean)
  const near = nearbyAssets(alarm.assetId)
  const history = [
    ...eventsForAlarm(alarm.id),
    ...EVENTS.filter((e) => e.assetId === alarm.assetId && !e.alarmId).slice(0, 3),
  ].sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime()).slice(0, 8)

  // A smoke detector has no meaningful y-axis, so an alarm bound to a discrete
  // tag charts the analogue variables around it instead.
  const analogue = (id?: string) => !!id && instrumentById(id)?.kind !== 'discrete'
  const trendCandidates = [alarm.instrumentId, ...(alarm.relatedInstrumentIds ?? [])].filter(analogue) as string[]
  const primaryTrend = trendCandidates[0]
  const overlays = trendCandidates.slice(1, 3)

  const goProcess = () => {
    setFocusArea(alarm.areaId)
    nav(`/process/${area?.slug ?? ''}`)
    openAlarm(null)
  }
  const goLocate = () => {
    setFocusArea(alarm.areaId)
    locate(alarm.assetId)
    nav('/plant-3d')
    openAlarm(null)
  }
  const goTrend = () => {
    nav(`/trends?tags=${[alarm.instrumentId, ...(alarm.relatedInstrumentIds ?? [])].filter(Boolean).slice(0, 4).join(',')}`)
    openAlarm(null)
  }

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/35 backdrop-blur-[1px]" onClick={() => openAlarm(null)} />
      <aside className="slide-in fixed inset-y-0 right-0 z-50 flex w-[min(680px,94vw)] flex-col border-l bg-[var(--bg)] shadow-2xl">
        {/* header */}
        <header
          className="shrink-0 border-b px-5 py-3.5"
          style={{ background: `linear-gradient(180deg, color-mix(in oklab, ${toneVar(tone)} 12%, var(--surface)), var(--surface))` }}
        >
          <div className="flex items-start gap-3">
            <div className="mt-0.5"><Dot tone={tone} size={10} pulse={alarm.state === 'active-unack'} /></div>
            <div className="min-w-0 flex-1">
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <Chip tone={tone} solid={alarm.severity === 'critical'}>{SEVERITY_LABEL[alarm.severity]}</Chip>
                <Chip tone={alarm.state === 'active-unack' ? 'high' : isActive(alarm) ? 'idle' : 'ok'}>
                  {STATE_TEXT[alarm.state]}
                </Chip>
                <Tag id={alarm.tag} />
              </div>
              <h2 className="text-[16px] leading-snug font-semibold tracking-tight">{alarm.label}</h2>
              <p className="mt-1 font-mono text-[11px] text-[var(--text-2)]">{alarm.condition}</p>
            </div>
            <button onClick={() => openAlarm(null)} className="rounded-md p-1.5 text-[var(--text-3)] transition hover:bg-[var(--surface-3)] hover:text-[var(--text)]">
              <IconClose size={16} />
            </button>
          </div>

          <div className="mt-3 grid grid-cols-4 gap-3 border-t border-[var(--line)] pt-3">
            <Meta label="Active for" value={duration(alarm.activeSince, alarm.clearedAt)} strong />
            <Meta label="First occurrence" value={stamp(alarm.activeSince)} />
            <Meta label="Area" value={area?.name ?? '—'} />
            <Meta label="Acknowledged" value={alarm.ackAt ? `${since(alarm.ackAt)} ago · ${alarm.ackBy}` : 'Not acknowledged'} />
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <Btn onClick={goProcess}><IconArrowRight size={13} />Open {area?.name} screen</Btn>
            <Btn onClick={goLocate}><IconPin size={13} />Locate in 3D</Btn>
            <Btn onClick={goTrend}><IconSpark size={13} />Open in Trends</Btn>
            {asset && <Btn onClick={() => { openAsset(asset.id); openAlarm(null) }}>Asset detail</Btn>}
          </div>
        </header>

        {/* body */}
        <div className="min-h-0 flex-1 space-y-3 overflow-auto p-4">
          {cluster && (
            <div
              className="rounded-lg border p-3"
              style={{ borderColor: `color-mix(in oklab, ${toneVar(tone)} 35%, transparent)`, background: `var(--${tone}-soft)` }}
            >
              <div className="mb-1 flex items-center gap-2">
                <IconWarn size={14} style={{ color: toneVar(tone) }} />
                <span className="text-[12px] font-semibold" style={{ color: toneVar(tone) }}>
                  Correlated situation · {cluster.alarmIds.length} alarms
                </span>
              </div>
              <div className="text-[12.5px] font-medium">{cluster.title}</div>
              <p className="mt-1 text-[11.5px] leading-relaxed text-[var(--text-2)]">{cluster.rootCauseHypothesis}</p>
            </div>
          )}

          <Panel title="Likely impact">
            <p className="text-[12.5px] leading-relaxed text-[var(--text-2)]">{alarm.impact}</p>
          </Panel>

          <Panel title="Recommended operator checks" subtitle="Generic demonstration guidance — this console issues no commands">
            <ol className="space-y-2">
              {alarm.checks.map((c, i) => (
                <li key={i} className="flex gap-2.5 text-[12.5px] leading-relaxed text-[var(--text-2)]">
                  <span className="tnum mt-px grid size-[18px] shrink-0 place-items-center rounded-full bg-[var(--surface-3)] text-[10px] font-semibold text-[var(--text-2)]">
                    {i + 1}
                  </span>
                  {c}
                </li>
              ))}
            </ol>
          </Panel>

          {primaryTrend && (
            <Panel
              title="Related process variables"
              subtitle={overlays.length ? `${instrumentById(primaryTrend)?.id} with ${overlays.length} overlay${overlays.length > 1 ? 's' : ''}` : instrumentById(primaryTrend)?.name}
              actions={<WindowPicker value={win} onChange={setWin} />}
              bodyClass="pt-2"
            >
              <div className="mb-2 flex flex-wrap gap-4">
                {[primaryTrend, ...overlays].map((t) => (
                  <Readout key={t} id={t} label={instrumentById(t)?.name} showTag size="md" />
                ))}
              </div>
              <TrendChart id={primaryTrend} window={win} overlayIds={overlays} markers={[alarm, ...related.filter((r) => !!r)]} height={200} />
              <p className="mt-1.5 text-[10.5px] text-[var(--text-3)]">
                ▲ markers show alarm activations. Dashed lines are the configured Hi / Lo limits.
              </p>
            </Panel>
          )}

          {related.length > 0 && (
            <Panel title="Related alarms" subtitle="Same cluster or shared source">
              <div className="-mx-4 -my-4">
                {related.map((r) => r && (
                  <button
                    key={r.id}
                    onClick={() => openAlarm(r.id)}
                    className="flex w-full items-center gap-2.5 border-b border-[var(--line)] px-4 py-2 text-left transition last:border-b-0 hover:bg-[var(--surface-2)]"
                  >
                    <Dot tone={SEVERITY_TOKEN[r.severity]} size={7} />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[12px] font-medium">{r.label}</div>
                      <div className="font-mono text-[10px] text-[var(--text-3)]">{r.tag} · {areaById(r.areaId)?.name}</div>
                    </div>
                    <span className="tnum text-[11px] text-[var(--text-3)]">{since(r.activeSince)}</span>
                  </button>
                ))}
              </div>
            </Panel>
          )}

          <div className="grid grid-cols-2 gap-3">
            <Panel title="Nearby assets" subtitle="From the site model">
              <div className="space-y-1.5">
                {near.length === 0 && <p className="text-[12px] text-[var(--text-3)]">No modelled neighbours.</p>}
                {near.map((n) => (
                  <button
                    key={n.node.id}
                    onClick={() => { openAsset(n.node.id); openAlarm(null) }}
                    className="flex w-full items-center gap-2 rounded-md px-1.5 py-1 text-left transition hover:bg-[var(--surface-2)]"
                  >
                    <Dot tone={ALARMS.some((a) => a.assetId === n.node.id && isActive(a)) ? 'high' : 'ok'} size={6} />
                    <span className="min-w-0 flex-1 truncate text-[11.5px]">{n.node.label}</span>
                    <span className="tnum shrink-0 text-[10.5px] text-[var(--text-3)]">{n.distance} m</span>
                  </button>
                ))}
              </div>
            </Panel>

            <Panel title="Recent events" subtitle="This alarm and its source asset">
              <div className="space-y-2">
                {history.map((e) => (
                  <div key={e.id} className="flex gap-2 text-[11.5px]">
                    <span className="tnum shrink-0 text-[var(--text-3)]">{stamp(e.at).split(' · ')[1].slice(0, 5)}</span>
                    <span className="leading-snug text-[var(--text-2)]">{e.text}</span>
                  </div>
                ))}
              </div>
            </Panel>
          </div>

          {/* future capability — deliberately inert */}
          <div className="rounded-lg border border-dashed border-[var(--line-strong)] p-3">
            <div className="flex items-center gap-2">
              <IconSpark size={14} className="text-[var(--accent-text)]" />
              <span className="text-[12px] font-semibold">AI-assisted alarm explanation</span>
              <Chip tone="idle" className="ml-auto !text-[9.5px]">Not enabled</Chip>
            </div>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-[var(--text-3)]">
              With the historian and the P&amp;ID model connected, this panel would summarise what changed in the
              minutes before <span className="font-mono">{alarm.tag}</span> activated, rank the plausible causes
              against past occurrences, and draft the shift-log entry. Placeholder only — nothing is generated here.
            </p>
            <div className="mt-2 flex gap-2">
              <Btn size="sm" disabled>Explain this alarm</Btn>
              <Btn size="sm" disabled>Find similar past events</Btn>
            </div>
          </div>

          <div className="flex items-start gap-2 rounded-lg border border-dashed border-[var(--line-strong)] px-3 py-2.5 text-[11.5px] text-[var(--text-3)]">
            <IconCheck size={14} className="mt-px shrink-0" />
            <span>
              <span className="font-medium text-[var(--text-2)]">Read-only prototype.</span> Acknowledge, shelve and
              suppress actions are not wired — this console never writes to a PLC or SCADA system.
            </span>
          </div>
        </div>
      </aside>
    </>
  )
}

function Meta({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="min-w-0">
      <Label>{label}</Label>
      <div className={clsx('tnum mt-0.5 truncate text-[11.5px]', strong ? 'font-semibold text-[var(--text)]' : 'text-[var(--text-2)]')}>
        {value}
      </div>
    </div>
  )
}
