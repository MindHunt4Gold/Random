import { create } from 'zustand'
import { INSTRUMENTS } from '@/data/instruments'

/* ------------------------------------------------------------------ *
 *  Global UI state.
 *
 *  `live` holds simulated readings. In a real deployment this map would
 *  be fed by a read-only historian/OPC-UA subscription; the rest of the
 *  app already reads through it, so nothing else would change.
 * ------------------------------------------------------------------ */

type Theme = 'dark' | 'light'

interface AppState {
  theme: Theme
  toggleTheme: () => void

  /** asset detail drawer */
  selectedAssetId: string | null
  openAsset: (id: string | null) => void

  /** alarm detail panel */
  selectedAlarmId: string | null
  openAlarm: (id: string | null) => void

  /** area emphasised in the 3D scene */
  focusAreaId: string | null
  setFocusArea: (id: string | null) => void

  /** asset the 3D camera should fly to; consumed then cleared by the scene */
  locateAssetId: string | null
  locate: (assetId: string | null) => void

  paletteOpen: boolean
  setPalette: (open: boolean) => void

  simRunning: boolean
  toggleSim: () => void
  live: Record<string, number>
  tick: () => void
}

const baseline = Object.fromEntries(INSTRUMENTS.map((i) => [i.id, i.value]))

export const useAppStore = create<AppState>((set, get) => ({
  theme: 'dark',
  toggleTheme: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark'
    document.documentElement.classList.toggle('dark', next === 'dark')
    set({ theme: next })
  },

  selectedAssetId: null,
  openAsset: (id) => set({ selectedAssetId: id }),

  selectedAlarmId: null,
  openAlarm: (id) => set({ selectedAlarmId: id }),

  focusAreaId: null,
  setFocusArea: (id) => set({ focusAreaId: id }),

  locateAssetId: null,
  locate: (assetId) => set({ locateAssetId: assetId }),

  paletteOpen: false,
  setPalette: (open) => set({ paletteOpen: open }),

  simRunning: true,
  toggleSim: () => set((s) => ({ simRunning: !s.simRunning })),
  live: { ...baseline },

  /**
   * One simulated scan. Values breathe around their seeded baseline but never
   * wander far enough to contradict the alarm set, which is fixed seed data.
   */
  tick: () => {
    const prev = get().live
    const next: Record<string, number> = {}
    for (const inst of INSTRUMENTS) {
      const base = baseline[inst.id]
      if (inst.jitter === 0 || inst.kind === 'discrete' || inst.kind === 'runtime') {
        next[inst.id] = base
        continue
      }
      const cur = prev[inst.id] ?? base
      // pull toward baseline, then add a small scan-to-scan movement
      const pulled = cur + (base - cur) * 0.16
      const noise = (Math.random() - 0.5) * inst.jitter * 0.45
      const p = 10 ** (inst.precision ?? 1)
      next[inst.id] = Math.round((pulled + noise) * p) / p
    }
    set({ live: next })
  },
}))

/** Read a live value, falling back to the seeded baseline. */
export const useLive = (instrumentId: string) =>
  useAppStore((s) => s.live[instrumentId] ?? baseline[instrumentId] ?? 0)
