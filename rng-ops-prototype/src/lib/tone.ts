/** Semantic tone → CSS custom properties. Keeps colour decisions in one place. */
export type Tone = 'ok' | 'info' | 'warn' | 'high' | 'crit' | 'idle' | 'accent'

export const toneVar = (t: Tone) => `var(--${t})`
export const toneSoft = (t: Tone) => `var(--${t}-soft)`

/** Text on a soft background — the standard chip/badge treatment. */
export function toneChip(t: Tone): React.CSSProperties {
  return { color: toneVar(t), background: toneSoft(t), borderColor: `color-mix(in oklab, ${toneVar(t)} 34%, transparent)` }
}

/** Solid-on-tone, used sparingly for critical emphasis only. */
export function toneSolid(t: Tone): React.CSSProperties {
  return { background: toneVar(t), color: 'var(--bg)', borderColor: toneVar(t) }
}

export function toneOutline(t: Tone): React.CSSProperties {
  return { color: toneVar(t), borderColor: `color-mix(in oklab, ${toneVar(t)} 45%, transparent)` }
}
