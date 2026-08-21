import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import clsx from 'clsx'
import { useAppStore } from '@/store/useAppStore'
import { ASSETS } from '@/data/assets'
import { INSTRUMENTS } from '@/data/instruments'
import { ALARMS, isActive } from '@/data/alarms'
import { AREAS, areaById } from '@/data/facility'
import { SEVERITY_TOKEN } from '@/lib/health'
import { readValue } from '@/lib/format'
import { Chip, Dot } from './Primitives'
import { IconSearch } from './Icons'

type Hit =
  | { type: 'area'; id: string; title: string; sub: string }
  | { type: 'asset'; id: string; title: string; sub: string }
  | { type: 'instrument'; id: string; title: string; sub: string }
  | { type: 'alarm'; id: string; title: string; sub: string; severity: (typeof ALARMS)[number]['severity'] }

/** Global search over tags, assets, areas and alarms — ⌘K / "/" opens it. */
export function CommandPalette() {
  const open = useAppStore((s) => s.paletteOpen)
  const setOpen = useAppStore((s) => s.setPalette)
  const openAsset = useAppStore((s) => s.openAsset)
  const openAlarm = useAppStore((s) => s.openAlarm)
  const live = useAppStore((s) => s.live)
  const nav = useNavigate()
  const [q, setQ] = useState('')
  const [cursor, setCursor] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) { setQ(''); setCursor(0); setTimeout(() => inputRef.current?.focus(), 10) }
  }, [open])

  const hits = useMemo<Hit[]>(() => {
    const term = q.trim().toLowerCase()
    const out: Hit[] = []
    const match = (s: string) => s.toLowerCase().includes(term)

    for (const a of ALARMS) {
      if (!term || match(a.tag) || match(a.label)) {
        out.push({ type: 'alarm', id: a.id, title: a.label, sub: `${a.tag} · ${areaById(a.areaId)?.name} · ${isActive(a) ? 'active' : 'cleared'}`, severity: a.severity })
      }
    }
    for (const i of INSTRUMENTS) {
      if (!term || match(i.id) || match(i.name)) {
        out.push({ type: 'instrument', id: i.id, title: i.name, sub: `${i.id} · ${readValue(i, live[i.id] ?? i.value)} ${i.kind === 'discrete' ? '' : i.unit}` })
      }
    }
    for (const a of ASSETS) {
      if (!term || match(a.id) || match(a.name)) {
        out.push({ type: 'asset', id: a.id, title: a.name, sub: `${a.id} · ${a.kind} · ${areaById(a.areaId)?.name}` })
      }
    }
    for (const a of AREAS) {
      if (!term || match(a.name)) out.push({ type: 'area', id: a.id, title: a.name, sub: `Process area · ${a.blurb}` })
    }
    return out.slice(0, 40)
  }, [q, live])

  const go = (h: Hit) => {
    setOpen(false)
    if (h.type === 'alarm') openAlarm(h.id)
    else if (h.type === 'asset') openAsset(h.id)
    else if (h.type === 'area') nav(`/process/${AREAS.find((a) => a.id === h.id)?.slug}`)
    else nav(`/trends?tags=${h.id}`)
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center bg-black/45 pt-[12vh] backdrop-blur-[2px]" onClick={() => setOpen(false)}>
      <div className="fade-up card w-[min(680px,92vw)] overflow-hidden !shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2.5 border-b px-4 py-3">
          <IconSearch size={16} className="text-[var(--text-3)]" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => { setQ(e.target.value); setCursor(0) }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setOpen(false)
              if (e.key === 'ArrowDown') { e.preventDefault(); setCursor((c) => Math.min(c + 1, hits.length - 1)) }
              if (e.key === 'ArrowUp') { e.preventDefault(); setCursor((c) => Math.max(c - 1, 0)) }
              if (e.key === 'Enter' && hits[cursor]) go(hits[cursor])
            }}
            placeholder="Search tags, assets, alarms, areas…"
            className="flex-1 bg-transparent text-[14px] text-[var(--text)] outline-none placeholder:text-[var(--text-3)]"
          />
          <kbd className="rounded border border-[var(--line)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-3)]">ESC</kbd>
        </div>
        <div className="max-h-[52vh] overflow-auto">
          {hits.length === 0 && (
            <div className="px-4 py-8 text-center text-[12.5px] text-[var(--text-3)]">No matches for “{q}”.</div>
          )}
          {hits.map((h, i) => (
            <button
              key={`${h.type}-${h.id}`}
              onMouseEnter={() => setCursor(i)}
              onClick={() => go(h)}
              className={clsx(
                'flex w-full items-center gap-3 border-b border-[var(--line)] px-4 py-2 text-left last:border-b-0',
                i === cursor && 'bg-[var(--accent-soft)]',
              )}
            >
              {h.type === 'alarm'
                ? <Dot tone={SEVERITY_TOKEN[h.severity]} size={7} />
                : <Chip tone="idle" className="!px-1 !py-0 !text-[9.5px] capitalize">{h.type}</Chip>}
              <div className="min-w-0 flex-1">
                <div className="truncate text-[12.5px] font-medium">{h.title}</div>
                <div className="truncate font-mono text-[10.5px] text-[var(--text-3)]">{h.sub}</div>
              </div>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 border-t bg-[var(--surface-2)] px-4 py-1.5 text-[10.5px] text-[var(--text-3)]">
          <span>↑↓ navigate</span><span>↵ open</span>
          <span className="ml-auto">{hits.length} result{hits.length === 1 ? '' : 's'}</span>
        </div>
      </div>
    </div>
  )
}
