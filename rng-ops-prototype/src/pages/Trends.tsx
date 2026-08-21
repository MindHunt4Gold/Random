import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import clsx from 'clsx'
import { INSTRUMENTS, instrumentById } from '@/data/instruments'
import { ALARMS, isActive } from '@/data/alarms'
import { AREAS, areaById } from '@/data/facility'
import { seriesFor, statsFor } from '@/data/trends'
import { bandOf, BAND_TOKEN } from '@/lib/health'
import { readValue } from '@/lib/format'
import { toneVar } from '@/lib/tone'
import { TrendChart, WindowPicker } from '@/components/trends/TrendChart'
import { Readout } from '@/components/common/Readout'
import { Btn, Chip, Empty, Label, Panel, Tag } from '@/components/common/Primitives'
import { IconClose, IconSearch } from '@/components/common/Icons'
import type { TrendWindow } from '@/types'

const DEFAULT_TAGS = ['TT-2104', 'TT-4313', 'AT-6310', 'CT-8120']

export function Trends() {
  const [params, setParams] = useSearchParams()
  const [win, setWin] = useState<TrendWindow>('8h')
  const [overlay, setOverlay] = useState(false)
  const [query, setQuery] = useState('')

  const tags = useMemo(() => {
    const t = params.get('tags')?.split(',').filter((x) => instrumentById(x)) ?? []
    return t.length ? t : DEFAULT_TAGS
  }, [params])

  const setTags = (next: string[]) => setParams(next.length ? { tags: next.join(',') } : {}, { replace: true })
  const add = (id: string) => { if (!tags.includes(id)) setTags([...tags, id].slice(0, 8)) }
  const remove = (id: string) => setTags(tags.filter((t) => t !== id))

  const catalogue = useMemo(() => {
    const q = query.trim().toLowerCase()
    return INSTRUMENTS.filter((i) => i.kind !== 'discrete')
      .filter((i) => !q || i.id.toLowerCase().includes(q) || i.name.toLowerCase().includes(q))
  }, [query])

  const byArea = useMemo(() => {
    const m = new Map<string, typeof catalogue>()
    for (const i of catalogue) m.set(i.areaId, [...(m.get(i.areaId) ?? []), i])
    return m
  }, [catalogue])

  const markersFor = (id: string) => ALARMS.filter((a) => a.instrumentId === id || a.relatedInstrumentIds?.includes(id))

  return (
    <div className="mx-auto flex max-w-[1720px] gap-4 p-4">
      {/* ---- tag picker ---- */}
      <aside className="card flex w-[280px] shrink-0 flex-col self-start overflow-hidden">
        <div className="border-b p-3">
          <Label>Tag catalogue</Label>
          <div className="mt-2 flex items-center gap-2 rounded-md border border-[var(--line)] bg-[var(--surface-2)] px-2 py-1.5">
            <IconSearch size={12} className="text-[var(--text-3)]" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search tags…"
              className="w-full bg-transparent text-[12px] outline-none placeholder:text-[var(--text-3)]" />
          </div>
          <p className="mt-2 text-[10.5px] text-[var(--text-3)]">{tags.length} of 8 slots used</p>
        </div>
        <div className="max-h-[70vh] overflow-auto">
          {AREAS.filter((a) => byArea.has(a.id)).map((a) => (
            <div key={a.id}>
              <div className="sticky top-0 border-b bg-[var(--surface-2)] px-3 py-1 text-[10px] font-semibold tracking-[0.06em] text-[var(--text-3)] uppercase">
                {a.name}
              </div>
              {(byArea.get(a.id) ?? []).map((i) => {
                const on = tags.includes(i.id)
                return (
                  <button
                    key={i.id}
                    onClick={() => (on ? remove(i.id) : add(i.id))}
                    className={clsx('flex w-full items-center gap-2 border-b border-[var(--line)] px-3 py-1.5 text-left transition',
                      on ? 'bg-[var(--accent-soft)]' : 'hover:bg-[var(--surface-2)]')}
                  >
                    <span className={clsx('grid size-3.5 shrink-0 place-items-center rounded-[3px] border',
                      on ? 'border-[var(--accent)] bg-[var(--accent)]' : 'border-[var(--line-strong)]')}>
                      {on && <span className="block size-1.5 rounded-[1px] bg-[var(--bg)]" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-mono text-[10.5px] text-[var(--text-2)]">{i.id}</div>
                      <div className="truncate text-[10.5px] text-[var(--text-3)]">{i.name}</div>
                    </div>
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      </aside>

      {/* ---- charts ---- */}
      <div className="min-w-0 flex-1 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-[20px] font-semibold tracking-tight">Trends</h1>
            <p className="text-[12.5px] text-[var(--text-2)]">
              Mock historian · deterministic seeded series with alarm activations marked
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Btn active={overlay} onClick={() => setOverlay((o) => !o)}>
              {overlay ? 'Overlaid' : 'Stacked'}
            </Btn>
            <WindowPicker value={win} onChange={setWin} />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <Chip key={t} tone="accent" onClick={() => remove(t)} icon={<IconClose size={10} />}>{t}</Chip>
          ))}
          {tags.length === 0 && <span className="text-[12px] text-[var(--text-3)]">Pick tags from the catalogue.</span>}
        </div>

        {tags.length === 0 ? (
          <Panel><Empty>Select one or more tags to plot.</Empty></Panel>
        ) : overlay ? (
          <Panel
            title="Overlaid comparison"
            subtitle={`${tags[0]} with ${tags.length - 1} overlay${tags.length === 2 ? '' : 's'} — axis follows the first tag`}
          >
            <div className="mb-3 flex flex-wrap gap-5">
              {tags.map((t) => <Readout key={t} id={t} label={instrumentById(t)?.name} showTag />)}
            </div>
            <TrendChart id={tags[0]} window={win} overlayIds={tags.slice(1, 4)} height={340} markers={markersFor(tags[0])} />
          </Panel>
        ) : (
          <div className="grid gap-4 xl:grid-cols-2">
            {tags.map((t) => {
              const inst = instrumentById(t)!
              const pts = seriesFor(t, win)
              const st = statsFor(pts)
              const tone = BAND_TOKEN[bandOf(inst)]
              const marks = markersFor(t).filter(isActive)
              return (
                <Panel
                  key={t}
                  title={<span className="flex items-center gap-2"><Tag id={t} />{inst.name}</span>}
                  subtitle={`${areaById(inst.areaId)?.name} · ${marks.length} alarm${marks.length === 1 ? '' : 's'} on this tag`}
                  actions={<Readout id={t} size="md" align="right" />}
                >
                  <TrendChart id={t} window={win} height={190} markers={marks} />
                  <div className="mt-2 grid grid-cols-4 gap-2 border-t border-[var(--line)] pt-2">
                    {([['Min', st.min], ['Max', st.max], ['Mean', st.avg], ['Δ window', st.delta]] as const).map(([k, v]) => (
                      <div key={k}>
                        <div className="text-[9.5px] font-semibold tracking-[0.06em] text-[var(--text-3)] uppercase">{k}</div>
                        <div className="tnum text-[12.5px] font-semibold"
                          style={k === 'Δ window' ? { color: v >= 0 ? toneVar(tone) : 'var(--text)' } : undefined}>
                          {k === 'Δ window' && v > 0 ? '+' : ''}{readValue(inst, v)}
                          <span className="ml-0.5 text-[9.5px] font-medium text-[var(--text-3)]">{inst.unit}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Panel>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
