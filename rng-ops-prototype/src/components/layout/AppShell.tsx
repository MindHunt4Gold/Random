import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import clsx from 'clsx'
import { AREAS, FACILITY, DEMO_NOW } from '@/data/facility'
import { clock, plantDate } from '@/lib/format'
import { alarmCounts, areaHealth, facilityHealth, HEALTH_TOKEN, SEVERITY_TOKEN } from '@/lib/health'
import { useAppStore } from '@/store/useAppStore'
import { Chip, Dot } from '@/components/common/Primitives'
import {
  IconAlarm, IconAssets, IconChart, IconClock, IconCube, IconGauge, IconFlow,
  IconMoon, IconPause, IconPlay, IconSearch, IconSun,
} from '@/components/common/Icons'
import { AssetDrawer } from '@/components/assets/AssetDrawer'
import { AlarmDetailPanel } from '@/components/alarms/AlarmDetailPanel'
import { CommandPalette } from '@/components/common/CommandPalette'

const NAV = [
  { to: '/', label: 'Overview', icon: IconGauge, end: true },
  { to: '/process/digester-1', label: 'Process', icon: IconFlow, match: '/process' },
  { to: '/alarms', label: 'Alarms', icon: IconAlarm },
  { to: '/trends', label: 'Trends', icon: IconChart },
  { to: '/plant-3d', label: '3D Plant', icon: IconCube },
  { to: '/assets', label: 'Assets', icon: IconAssets },
  { to: '/events', label: 'History', icon: IconClock },
]

export function AppShell() {
  const { pathname } = useLocation()
  const { theme, toggleTheme, simRunning, toggleSim, tick, setPalette, openAlarm, openAsset } = useAppStore()
  const health = facilityHealth()
  const { counts, total, unacked } = alarmCounts()

  /* simulated scan loop — the only thing in the app that changes on its own */
  useEffect(() => {
    if (!simRunning) return
    const t = setInterval(tick, 2000)
    return () => clearInterval(t)
  }, [simRunning, tick])

  /* a detail overlay must never survive a route change */
  useEffect(() => {
    openAlarm(null)
    openAsset(null)
  }, [pathname, openAlarm, openAsset])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); setPalette(true) }
      if (e.key === '/' && !typing) { e.preventDefault(); setPalette(true) }
      if (e.key === 'Escape') { setPalette(false); openAlarm(null); openAsset(null) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setPalette, openAlarm, openAsset])

  const isProcess = pathname.startsWith('/process')

  return (
    <div className="flex h-full flex-col bg-[var(--bg)]">
      {/* ---------------- top bar ---------------- */}
      <header className="z-30 flex h-13 shrink-0 items-center gap-4 border-b bg-[var(--surface)] px-4">
        <div className="flex items-center gap-2.5">
          <div className="grid size-8 place-items-center rounded-lg bg-[var(--accent-soft)]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round">
              <path d="M4 17V9l4 4 4-8 4 8 4-4v8Z" />
            </svg>
          </div>
          <div className="leading-tight">
            <div className="text-[13px] font-semibold tracking-tight">{FACILITY.name}</div>
            <div className="text-[10px] text-[var(--text-3)]">{FACILITY.location}</div>
          </div>
        </div>

        <div className="h-6 w-px bg-[var(--line)]" />

        <nav className="flex items-center gap-0.5">
          {NAV.map((n) => {
            const active = n.match ? pathname.startsWith(n.match) : n.end ? pathname === '/' : pathname.startsWith(n.to)
            const Icon = n.icon
            return (
              <NavLink
                key={n.label}
                to={n.to}
                className={clsx(
                  'flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[12.5px] font-medium transition',
                  active
                    ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                    : 'text-[var(--text-2)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]',
                )}
              >
                <Icon size={14} />
                {n.label}
                {n.label === 'Alarms' && unacked > 0 && (
                  <span className="tnum ml-0.5 rounded-full px-1.5 py-px text-[10px] font-semibold"
                    style={{ background: 'var(--crit)', color: 'var(--bg)' }}>
                    {unacked}
                  </span>
                )}
              </NavLink>
            )
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={() => setPalette(true)}
            className="flex items-center gap-2 rounded-md border border-[var(--line)] bg-[var(--surface-2)] px-2.5 py-1.5 text-[12px] text-[var(--text-3)] transition hover:border-[var(--line-strong)] hover:text-[var(--text-2)]"
          >
            <IconSearch size={13} />
            <span>Search tags, assets, alarms</span>
            <kbd className="rounded border border-[var(--line)] bg-[var(--surface)] px-1 font-mono text-[10px]">⌘K</kbd>
          </button>

          <button
            onClick={toggleSim}
            title={simRunning ? 'Pause simulated scan' : 'Resume simulated scan'}
            className="flex items-center gap-1.5 rounded-md border border-[var(--line)] bg-[var(--surface-2)] px-2 py-1.5 text-[11px] font-medium text-[var(--text-2)] transition hover:text-[var(--text)]"
          >
            {simRunning ? <IconPause size={12} /> : <IconPlay size={12} />}
            <Dot tone={simRunning ? 'ok' : 'idle'} size={6} pulse={simRunning} />
            <span className="tnum">SIM</span>
          </button>

          <button
            onClick={toggleTheme}
            title="Toggle theme"
            className="grid size-8 place-items-center rounded-md border border-[var(--line)] bg-[var(--surface-2)] text-[var(--text-2)] transition hover:text-[var(--text)]"
          >
            {theme === 'dark' ? <IconSun size={14} /> : <IconMoon size={14} />}
          </button>
        </div>
      </header>

      {/* ---------------- facility status strip ---------------- */}
      <div className="z-20 flex h-9 shrink-0 items-center gap-3 border-b bg-[var(--surface-2)] px-4">
        <Chip tone={HEALTH_TOKEN[health]} solid={health === 'critical'}>
          <Dot tone={health === 'critical' ? 'crit' : HEALTH_TOKEN[health]} size={6} pulse={health === 'critical'} />
          Facility {health === 'critical' ? 'in Critical Alarm' : health === 'normal' ? 'Normal' : `in ${health}`}
        </Chip>

        <div className="flex items-center gap-1">
          {(['critical', 'high', 'medium', 'low', 'advisory'] as const).map((s) =>
            counts[s] > 0 ? (
              <NavLink key={s} to={`/alarms?severity=${s}`}>
                <Chip tone={SEVERITY_TOKEN[s]} className="tnum">
                  {counts[s]} {s}
                </Chip>
              </NavLink>
            ) : null,
          )}
        </div>

        <div className="text-[11px] text-[var(--text-3)]">
          <span className="tnum font-medium text-[var(--text-2)]">{total}</span> active ·{' '}
          <span className="tnum font-medium text-[var(--text-2)]">{unacked}</span> unacknowledged
        </div>

        <div className="ml-auto flex items-center gap-3 text-[11px] text-[var(--text-3)]">
          <span className="rounded border border-[var(--line)] px-1.5 py-px font-medium tracking-wide text-[var(--text-3)] uppercase">
            Read-only · simulated data
          </span>
          <span className="tnum">{plantDate(DEMO_NOW)} · {clock(DEMO_NOW)} CT</span>
        </div>
      </div>

      {/* ---------------- process sub-nav ---------------- */}
      {isProcess && (
        <div className="z-10 flex h-9 shrink-0 items-center gap-1 overflow-x-auto border-b bg-[var(--bg-sunken)] px-4">
          {[...AREAS].sort((a, b) => a.flowIndex - b.flowIndex).map((a) => {
            const h = areaHealth(a.id)
            const active = pathname === `/process/${a.slug}`
            return (
              <NavLink
                key={a.id}
                to={`/process/${a.slug}`}
                className={clsx(
                  'flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 text-[11.5px] font-medium transition',
                  active
                    ? 'bg-[var(--surface)] text-[var(--text)] shadow-sm ring-1 ring-[var(--line)]'
                    : 'text-[var(--text-3)] hover:bg-[var(--surface-2)] hover:text-[var(--text-2)]',
                )}
              >
                <Dot tone={HEALTH_TOKEN[h]} size={6} pulse={h === 'critical'} />
                {a.name}
              </NavLink>
            )
          })}
        </div>
      )}

      {/* ---------------- routed content ---------------- */}
      <main className="min-h-0 flex-1 overflow-auto">
        <Outlet />
      </main>

      <AssetDrawer />
      <AlarmDetailPanel />
      <CommandPalette />
    </div>
  )
}
