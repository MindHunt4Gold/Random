import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import clsx from 'clsx'
import { AREAS, areaById } from '@/data/facility'
import { ALARMS, isActive } from '@/data/alarms'
import { NODES, nodeById } from '@/data/layout3d'
import { assetById } from '@/data/assets'
import { areaHealth, HEALTH_TOKEN, SEVERITY_RANK, SEVERITY_TOKEN } from '@/lib/health'
import { since } from '@/lib/format'
import { useAppStore } from '@/store/useAppStore'
import { toneVar } from '@/lib/tone'
import { PlantScene, HEALTH_HEX } from '@/components/three/PlantScene'
import { Btn, Chip, Dot, Empty, Label, Panel } from '@/components/common/Primitives'
import { IconArrowRight, IconClose, IconCube, IconLayers, IconPin } from '@/components/common/Icons'

export function Plant3D() {
  const nav = useNavigate()
  const { focusAreaId, setFocusArea, locateAssetId, locate, openAsset, openAlarm } = useAppStore()
  const [unackedOnly, setUnackedOnly] = useState(false)
  const [resetSignal, setResetSignal] = useState(0)

  const focusArea = focusAreaId ? areaById(focusAreaId) : undefined
  const located = locateAssetId ? assetById(locateAssetId) : undefined
  const locatedNode = locateAssetId ? nodeById(locateAssetId) : undefined

  const alarms = ALARMS.filter(isActive)
    .filter((a) => nodeById(a.assetId))
    .filter((a) => (unackedOnly ? a.state === 'active-unack' : true))
    .sort((a, b) => SEVERITY_RANK[b.severity] - SEVERITY_RANK[a.severity])

  const nearLocated = locatedNode
    ? NODES.filter((n) => n.id !== locatedNode.id)
      .map((n) => ({ n, d: Math.hypot(n.position[0] - locatedNode.position[0], n.position[2] - locatedNode.position[2]) }))
      .filter((x) => x.d < 20).sort((a, b) => a.d - b.d).slice(0, 5)
    : []

  return (
    <div className="flex h-full min-h-0">
      {/* ---- scene ---- */}
      <div className="relative min-w-0 flex-1">
        <PlantScene className="absolute inset-0" resetSignal={resetSignal} />

        {/* header overlay */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-4">
          <div className="pointer-events-auto rounded-xl border border-[var(--line)] bg-[var(--surface)]/85 px-3.5 py-2.5 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <IconCube size={15} className="text-[var(--accent-text)]" />
              <h1 className="text-[14px] font-semibold tracking-tight">Plant Digital Twin</h1>
            </div>
            <p className="mt-0.5 text-[11px] text-[var(--text-3)]">
              {NODES.length} placed assets · drag to orbit · scroll to zoom · click any block for detail
            </p>
            <div className="mt-2 flex gap-1.5">
              <Btn size="sm" onClick={() => { locate(null); setFocusArea(null); setResetSignal((n) => n + 1) }}>
                Reset view
              </Btn>
              <Btn size="sm" onClick={() => nav('/alarms')}>Alarm centre</Btn>
            </div>
          </div>

          {(focusArea || located) && (
            <div className="pointer-events-auto flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)]/85 px-3 py-2 backdrop-blur-md">
              {located && (
                <>
                  <Dot tone="crit" size={7} pulse />
                  <div className="text-[12px]">
                    <span className="font-semibold">{located.name}</span>
                    <span className="ml-1.5 font-mono text-[10.5px] text-[var(--text-3)]">{located.id}</span>
                  </div>
                </>
              )}
              {!located && focusArea && (
                <>
                  <Dot tone={HEALTH_TOKEN[areaHealth(focusArea.id)]} size={7} />
                  <span className="text-[12px] font-semibold">{focusArea.name} isolated</span>
                </>
              )}
              <button
                onClick={() => { locate(null); setFocusArea(null) }}
                className="ml-1 rounded p-1 text-[var(--text-3)] transition hover:bg-[var(--surface-3)] hover:text-[var(--text)]"
              >
                <IconClose size={13} />
              </button>
            </div>
          )}
        </div>

        {/* located-asset card */}
        {located && (
          <div className="fade-up pointer-events-auto absolute bottom-4 left-4 w-[320px] rounded-xl border border-[var(--line)] bg-[var(--surface)]/92 p-3.5 backdrop-blur-md">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="truncate text-[13px] font-semibold">{located.name}</div>
                <div className="font-mono text-[10.5px] text-[var(--text-3)]">
                  {located.id} · {areaById(located.areaId)?.name}
                </div>
              </div>
              <Chip tone={HEALTH_TOKEN[areaHealth(located.areaId)]} className="shrink-0 capitalize">
                {located.runState}
              </Chip>
            </div>

            <div className="mt-2.5">
              <Label>Nearby assets</Label>
              <div className="mt-1 space-y-1">
                {nearLocated.map(({ n, d }) => (
                  <button key={n.id} onClick={() => locate(n.id)}
                    className="flex w-full items-center gap-2 rounded px-1 py-0.5 text-left transition hover:bg-[var(--surface-2)]">
                    <Dot tone={HEALTH_TOKEN[areaHealth(n.areaId)]} size={5} />
                    <span className="min-w-0 flex-1 truncate text-[11px]">{n.label}</span>
                    <span className="tnum text-[10px] text-[var(--text-3)]">{Math.round(d)} m</span>
                  </button>
                ))}
                {nearLocated.length === 0 && <p className="text-[11px] text-[var(--text-3)]">Nothing within 20 m.</p>}
              </div>
            </div>

            <div className="mt-3 flex gap-2">
              <Btn size="sm" onClick={() => openAsset(located.id)}>Asset detail</Btn>
              <Btn size="sm" onClick={() => nav(`/process/${areaById(located.areaId)?.slug}`)}>
                Process screen <IconArrowRight size={11} />
              </Btn>
            </div>
          </div>
        )}

        {/* legend */}
        <div className="pointer-events-none absolute right-4 bottom-4 rounded-lg border border-[var(--line)] bg-[var(--surface)]/85 px-3 py-2 backdrop-blur-md">
          <Label>Asset state</Label>
          <div className="mt-1.5 flex flex-col gap-1">
            {([['normal', 'Normal'], ['warning', 'Warning'], ['alarm', 'Alarm'], ['critical', 'Critical']] as const).map(([k, l]) => (
              <span key={k} className="flex items-center gap-2 text-[10.5px] text-[var(--text-2)]">
                <span className="size-2.5 rounded-sm" style={{ background: HEALTH_HEX[k] }} />{l}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ---- rail ---- */}
      <aside className="flex w-[340px] shrink-0 flex-col gap-3 overflow-auto border-l bg-[var(--bg)] p-3">
        <Panel title="Process areas" subtitle="Select to isolate and fly the camera" dense>
          <div className="max-h-[260px] overflow-auto">
            {AREAS.map((a) => {
              const h = areaHealth(a.id)
              const on = focusAreaId === a.id
              return (
                <button
                  key={a.id}
                  onClick={() => { locate(null); setFocusArea(on ? null : a.id) }}
                  className={clsx('flex w-full items-center gap-2.5 border-b border-[var(--line)] px-3 py-2 text-left transition last:border-b-0',
                    on ? 'bg-[var(--accent-soft)]' : 'hover:bg-[var(--surface-2)]')}
                >
                  <Dot tone={HEALTH_TOKEN[h]} size={7} pulse={h === 'critical'} />
                  <span className="min-w-0 flex-1 truncate text-[12px] font-medium">{a.name}</span>
                  <span className="tnum text-[10.5px] text-[var(--text-3)]">
                    {NODES.filter((n) => n.areaId === a.id).length}
                  </span>
                  {on && <IconLayers size={13} className="text-[var(--accent-text)]" />}
                </button>
              )
            })}
          </div>
        </Panel>

        <Panel
          title={`Locate an alarm (${alarms.length})`}
          subtitle="Flies the camera to the alarmed asset"
          actions={<Btn size="sm" active={unackedOnly} onClick={() => setUnackedOnly((v) => !v)}>
            Unacked
          </Btn>}
          dense
        >
          {alarms.length === 0 ? <Empty>No active alarms are bound to placed assets.</Empty> : (
            <div className="max-h-[420px] overflow-auto">
              {alarms.map((a) => (
                <div
                  key={a.id}
                  className={clsx('border-b border-[var(--line)] px-3 py-2 transition last:border-b-0',
                    locateAssetId === a.assetId ? 'bg-[var(--accent-soft)]' : 'hover:bg-[var(--surface-2)]')}
                  style={{ borderLeft: `3px solid ${toneVar(SEVERITY_TOKEN[a.severity])}` }}
                >
                  <div className="flex items-start gap-2">
                    <Dot tone={SEVERITY_TOKEN[a.severity]} size={6} pulse={a.severity === 'critical'} />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[11.5px] font-medium">{a.label}</div>
                      <div className="font-mono text-[10px] text-[var(--text-3)]">
                        {a.tag} · {since(a.activeSince)}
                      </div>
                    </div>
                  </div>
                  <div className="mt-1.5 flex gap-1.5 pl-4">
                    <Btn size="sm" onClick={() => { setFocusArea(null); locate(a.assetId) }}>
                      <IconPin size={10} />Locate
                    </Btn>
                    <Btn size="sm" onClick={() => openAlarm(a.id)}>Details</Btn>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Panel>

        <div className="rounded-lg border border-dashed border-[var(--line-strong)] p-3 text-[11px] leading-relaxed text-[var(--text-3)]">
          <span className="font-medium text-[var(--text-2)]">About this model.</span> Block geometry placed on the
          real site grid — enough to answer where something is and what stands next to it. A production build would
          swap these primitives for the plant's own IFC or point-cloud model without changing anything above.
        </div>
      </aside>
    </div>
  )
}
