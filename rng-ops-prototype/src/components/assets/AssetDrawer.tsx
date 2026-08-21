import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import clsx from 'clsx'
import { useAppStore } from '@/store/useAppStore'
import { assetById, childAssets, ASSETS } from '@/data/assets'
import { instrumentsForAsset } from '@/data/instruments'
import { alarmsForAsset, isActive } from '@/data/alarms'
import { eventsForAsset } from '@/data/events'
import { areaById } from '@/data/facility'
import { nodeById } from '@/data/layout3d'
import { nearbyAssets } from '@/lib/spatial'
import { assetHealth, HEALTH_TOKEN, SEVERITY_TOKEN, bandOf, BAND_TOKEN } from '@/lib/health'
import { since, stamp } from '@/lib/format'
import { toneVar } from '@/lib/tone'
import { Btn, Chip, Dot, Empty, HealthBadge, Label, Panel, Tag } from '@/components/common/Primitives'
import { Readout } from '@/components/common/Readout'
import { Sparkline } from '@/components/common/Sparkline'
import { TrendChart, WindowPicker } from '@/components/trends/TrendChart'
import { IconArrowRight, IconClose, IconDoc, IconPin, IconSpark } from '@/components/common/Icons'
import type { RunState, TrendWindow } from '@/types'

const RUN_TONE: Record<RunState, 'ok' | 'idle' | 'warn' | 'crit' | 'info'> = {
  running: 'ok', standby: 'info', stopped: 'idle', fault: 'crit', maintenance: 'warn', blocked: 'warn',
}
const RUN_LABEL: Record<RunState, string> = {
  running: 'Running', standby: 'Standby', stopped: 'Stopped', fault: 'Fault',
  maintenance: 'Maintenance', blocked: 'Ext. Block',
}

export function AssetDrawer() {
  const id = useAppStore((s) => s.selectedAssetId)
  const openAsset = useAppStore((s) => s.openAsset)
  const openAlarm = useAppStore((s) => s.openAlarm)
  const locate = useAppStore((s) => s.locate)
  const setFocusArea = useAppStore((s) => s.setFocusArea)
  const nav = useNavigate()
  const [win, setWin] = useState<TrendWindow>('8h')
  const [tab, setTab] = useState<'live' | 'trend' | 'events'>('live')

  const asset = id ? assetById(id) : undefined
  if (!asset) return null

  const area = areaById(asset.areaId)
  const instruments = instrumentsForAsset(asset.id)
  const alarms = alarmsForAsset(asset.id).filter(isActive)
  const kids = childAssets(asset.id)
  const parent = asset.parentId ? assetById(asset.parentId) : undefined
  const health = assetHealth(asset.id)
  const events = eventsForAsset(asset.id).slice(0, 12)
  const near = nearbyAssets(asset.id, 20, 5)
  const mapped = !!nodeById(asset.id)
  const primary = instruments.find((i) => i.kind !== 'discrete' && i.kind !== 'runtime') ?? instruments[0]

  const upstream = (asset.upstream ?? []).map(assetById).filter(Boolean)
  const downstream = (asset.downstream ?? []).map(assetById).filter(Boolean)
  const feeders = ASSETS.filter((a) => a.downstream?.includes(asset.id))

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[1px]" onClick={() => openAsset(null)} />
      <aside className="slide-in fixed inset-y-0 right-0 z-50 flex w-[min(560px,94vw)] flex-col border-l bg-[var(--bg)] shadow-2xl">
        <header className="shrink-0 border-b bg-[var(--surface)] px-5 py-3.5">
          <div className="flex items-start gap-3">
            <div className="min-w-0 flex-1">
              <div className="mb-1.5 flex flex-wrap items-center gap-2">
                <Tag id={asset.id} />
                <Chip tone={RUN_TONE[asset.runState]}>
                  <Dot tone={RUN_TONE[asset.runState]} size={6} pulse={asset.runState === 'running'} />
                  {RUN_LABEL[asset.runState]}
                </Chip>
                <HealthBadge health={health} />
              </div>
              <h2 className="text-[16px] leading-tight font-semibold tracking-tight">{asset.name}</h2>
              <p className="mt-0.5 text-[11.5px] text-[var(--text-3)]">
                <span className="capitalize">{asset.kind.replace('-', ' ')}</span> · {area?.name}
                {parent && <> · part of <button onClick={() => openAsset(parent.id)} className="underline hover:text-[var(--accent-text)]">{parent.id}</button></>}
              </p>
            </div>
            <button onClick={() => openAsset(null)} className="rounded-md p-1.5 text-[var(--text-3)] transition hover:bg-[var(--surface-3)] hover:text-[var(--text)]">
              <IconClose size={16} />
            </button>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <Btn onClick={() => { setFocusArea(asset.areaId); nav(`/process/${area?.slug}`); openAsset(null) }}>
              <IconArrowRight size={13} />Process screen
            </Btn>
            <Btn disabled={!mapped} onClick={() => { setFocusArea(asset.areaId); locate(asset.id); nav('/plant-3d'); openAsset(null) }}>
              <IconPin size={13} />{mapped ? 'Locate in 3D' : 'Not in site model'}
            </Btn>
            {primary && (
              <Btn onClick={() => { nav(`/trends?tags=${instruments.slice(0, 4).map((i) => i.id).join(',')}`); openAsset(null) }}>
                <IconSpark size={13} />Trends
              </Btn>
            )}
          </div>
        </header>

        <div className="flex shrink-0 gap-0.5 border-b bg-[var(--surface-2)] px-3">
          {(['live', 'trend', 'events'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={clsx(
                'border-b-2 px-3 py-2 text-[12px] font-medium capitalize transition',
                tab === t ? 'border-[var(--accent)] text-[var(--text)]' : 'border-transparent text-[var(--text-3)] hover:text-[var(--text-2)]',
              )}
            >
              {t === 'live' ? 'Live values' : t === 'trend' ? 'Trends' : 'Events & notes'}
            </button>
          ))}
        </div>

        <div className="min-h-0 flex-1 space-y-3 overflow-auto p-4">
          {alarms.length > 0 && (
            <Panel title={`Active alarms (${alarms.length})`} dense>
              {alarms.map((a) => (
                <button
                  key={a.id}
                  onClick={() => { openAlarm(a.id); openAsset(null) }}
                  className="flex w-full items-center gap-2.5 border-b border-[var(--line)] px-3 py-2 text-left transition last:border-b-0 hover:bg-[var(--surface-2)]"
                  style={{ borderLeft: `3px solid ${toneVar(SEVERITY_TOKEN[a.severity])}` }}
                >
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[12px] font-medium">{a.label}</div>
                    <div className="font-mono text-[10px] text-[var(--text-3)]">{a.tag}</div>
                  </div>
                  <span className="tnum text-[11px] text-[var(--text-3)]">{since(a.activeSince)}</span>
                </button>
              ))}
            </Panel>
          )}

          {tab === 'live' && (
            <>
              <Panel title="Instruments" subtitle={`${instruments.length} tags bound to this asset`}>
                {instruments.length === 0 ? (
                  <Empty>No instruments are bound directly to this asset.</Empty>
                ) : (
                  <div className="space-y-1">
                    {instruments.map((i) => {
                      const tone = BAND_TOKEN[bandOf(i)]
                      return (
                        <div key={i.id} className="flex items-center gap-3 rounded-md px-1.5 py-1.5 transition hover:bg-[var(--surface-2)]">
                          <Dot tone={i.kind === 'discrete' && i.value >= 1 ? 'crit' : tone} size={6} />
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-[12px] text-[var(--text-2)]">{i.name}</div>
                            <div className="font-mono text-[10px] text-[var(--text-3)]">{i.id}</div>
                          </div>
                          {i.kind !== 'discrete' && <Sparkline id={i.id} width={70} height={20} showBand={false} />}
                          <Readout id={i.id} align="right" size="sm" className="w-24" />
                        </div>
                      )
                    })}
                  </div>
                )}
              </Panel>

              <div className="grid grid-cols-2 gap-3">
                <Panel title="Health summary">
                  <dl className="space-y-1.5 text-[11.5px]">
                    <Row k="Runtime" v={asset.runtimeHrs ? `${asset.runtimeHrs.toLocaleString()} hrs` : '—'} />
                    <Row k="Last service" v={asset.lastService ?? '—'} />
                    <Row k="Active alarms" v={String(alarms.length)} />
                    <Row k="Sub-assets" v={String(kids.length)} />
                    <Row k="Spec" v={asset.manufacturerRef ?? '—'} />
                  </dl>
                </Panel>

                <Panel title="Process relationships">
                  <div className="space-y-2 text-[11.5px]">
                    <RelList label="Upstream" items={[...feeders, ...upstream]} onPick={openAsset} />
                    <RelList label="Downstream" items={downstream} onPick={openAsset} />
                    {kids.length > 0 && <RelList label="Contains" items={kids} onPick={openAsset} />}
                  </div>
                </Panel>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Panel title="Nearby in the plant">
                  <div className="space-y-1">
                    {near.length === 0 && <p className="text-[11.5px] text-[var(--text-3)]">Not placed in the site model.</p>}
                    {near.map((n) => (
                      <button key={n.node.id} onClick={() => openAsset(n.node.id)}
                        className="flex w-full items-center gap-2 rounded px-1 py-0.5 text-left transition hover:bg-[var(--surface-2)]">
                        <Dot tone={HEALTH_TOKEN[assetHealth(n.node.id)]} size={6} />
                        <span className="min-w-0 flex-1 truncate text-[11.5px]">{n.node.label}</span>
                        <span className="tnum text-[10.5px] text-[var(--text-3)]">{n.distance} m</span>
                      </button>
                    ))}
                  </div>
                </Panel>

                <Panel title="Documents" subtitle="Placeholder links">
                  <div className="space-y-1.5">
                    {(asset.documents ?? []).length === 0 && (
                      <p className="text-[11.5px] text-[var(--text-3)]">No documents linked for this asset.</p>
                    )}
                    {(asset.documents ?? []).map((d) => (
                      <div key={d.label} className="flex items-center gap-2 rounded-md border border-dashed border-[var(--line-strong)] px-2 py-1.5">
                        <IconDoc size={13} className="shrink-0 text-[var(--text-3)]" />
                        <span className="min-w-0 flex-1 truncate text-[11.5px] text-[var(--text-2)]">{d.label}</span>
                        <Chip tone="idle" className="!px-1 !py-0 !text-[9.5px]">{d.kind}</Chip>
                      </div>
                    ))}
                    <p className="pt-1 text-[10.5px] text-[var(--text-3)]">
                      P&amp;ID / document linking is a future capability — these are non-functional placeholders.
                    </p>
                  </div>
                </Panel>
              </div>
            </>
          )}

          {tab === 'trend' && (
            <Panel
              title="Asset trends"
              subtitle={primary ? primary.name : 'No trendable instruments'}
              actions={<WindowPicker value={win} onChange={setWin} />}
            >
              {instruments.filter((i) => i.kind !== 'discrete').length === 0 ? (
                <Empty>No trendable instruments on this asset.</Empty>
              ) : (
                <div className="space-y-4">
                  {instruments.filter((i) => i.kind !== 'discrete').slice(0, 4).map((i) => (
                    <div key={i.id}>
                      <div className="mb-1 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Tag id={i.id} />
                          <span className="text-[11.5px] text-[var(--text-2)]">{i.name}</span>
                        </div>
                        <Readout id={i.id} size="sm" align="right" />
                      </div>
                      <TrendChart id={i.id} window={win} height={130} showAxisLabels={false}
                        markers={alarms.filter((a) => a.instrumentId === i.id)} />
                    </div>
                  ))}
                </div>
              )}
            </Panel>
          )}

          {tab === 'events' && (
            <>
              <Panel title="Recent events">
                {events.length === 0 ? <Empty>No recorded events for this asset.</Empty> : (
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
                            {stamp(e.at)}{e.actor && ` · ${e.actor}`}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
              </Panel>
              <Panel title="Maintenance" subtitle="Future capability placeholder">
                <div className="rounded-md border border-dashed border-[var(--line-strong)] p-3 text-[11.5px] text-[var(--text-3)]">
                  Work orders, service history and spare-part references would surface here once a CMMS
                  is linked. Last recorded service for {asset.id}: <span className="font-medium text-[var(--text-2)]">{asset.lastService ?? 'not recorded'}</span>.
                </div>
              </Panel>
            </>
          )}
        </div>
      </aside>
    </>
  )
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="shrink-0 text-[var(--text-3)]">{k}</dt>
      <dd className="truncate text-right font-medium text-[var(--text-2)]">{v}</dd>
    </div>
  )
}

function RelList({ label, items, onPick }: { label: string; items: (ReturnType<typeof assetById>)[]; onPick: (id: string) => void }) {
  return (
    <div>
      <Label>{label}</Label>
      <div className="mt-1 flex flex-wrap gap-1">
        {items.length === 0 && <span className="text-[11px] text-[var(--text-3)]">—</span>}
        {items.map((a) => a && (
          <button key={a.id} onClick={() => onPick(a.id)}
            className="rounded border border-[var(--line)] bg-[var(--surface-2)] px-1.5 py-0.5 font-mono text-[10.5px] text-[var(--text-2)] transition hover:border-[var(--accent)] hover:text-[var(--accent-text)]">
            {a.id}
          </button>
        ))}
      </div>
    </div>
  )
}
