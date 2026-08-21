/** Minimal inline icon set — no icon dependency, consistent 1.6 stroke. */
type P = { size?: number; className?: string; style?: React.CSSProperties }
const S = ({ size = 16, className, style, children }: P & { children: React.ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} style={style} aria-hidden>
    {children}
  </svg>
)

export const IconGauge = (p: P) => <S {...p}><path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /><path d="M13.4 10.6 19 5" /><path d="M20.4 16a9 9 0 1 0-16.8 0" /></S>
export const IconFlow = (p: P) => <S {...p}><path d="M3 17h4l3-10 4 14 3-8h4" /></S>
export const IconAlarm = (p: P) => <S {...p}><path d="M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6Z" /><path d="M10 19a2 2 0 0 0 4 0" /></S>
export const IconChart = (p: P) => <S {...p}><path d="M3 3v18h18" /><path d="M7 15l3.5-4 3 3L20 7" /></S>
export const IconCube = (p: P) => <S {...p}><path d="M12 2.8 20.5 7v10L12 21.2 3.5 17V7Z" /><path d="M3.5 7 12 11.4 20.5 7" /><path d="M12 11.4V21.2" /></S>
export const IconAssets = (p: P) => <S {...p}><rect x="3" y="3" width="7" height="7" rx="1.4" /><rect x="14" y="3" width="7" height="7" rx="1.4" /><rect x="3" y="14" width="7" height="7" rx="1.4" /><rect x="14" y="14" width="7" height="7" rx="1.4" /></S>
export const IconClock = (p: P) => <S {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></S>
export const IconSearch = (p: P) => <S {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></S>
export const IconClose = (p: P) => <S {...p}><path d="M18 6 6 18M6 6l12 12" /></S>
export const IconChevron = (p: P) => <S {...p}><path d="m9 18 6-6-6-6" /></S>
export const IconMoon = (p: P) => <S {...p}><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" /></S>
export const IconSun = (p: P) => <S {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></S>
export const IconPin = (p: P) => <S {...p}><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" /><circle cx="12" cy="10" r="2.6" /></S>
export const IconLink = (p: P) => <S {...p}><path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1 1" /><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1-1" /></S>
export const IconPlay = (p: P) => <S {...p}><path d="M7 4.5 19 12 7 19.5Z" /></S>
export const IconPause = (p: P) => <S {...p}><path d="M8 4.5v15M16 4.5v15" /></S>
export const IconWarn = (p: P) => <S {...p}><path d="M10.3 3.6 1.9 18a2 2 0 0 0 1.7 3h16.8a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4M12 17h.01" /></S>
export const IconCheck = (p: P) => <S {...p}><path d="m20 6-11 11-5-5" /></S>
export const IconFilter = (p: P) => <S {...p}><path d="M3 5h18l-7 8v6l-4 2v-8Z" /></S>
export const IconDoc = (p: P) => <S {...p}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" /><path d="M14 3v5h5" /></S>
export const IconSpark = (p: P) => <S {...p}><path d="M12 3v3M12 18v3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M3 12h3M18 12h3M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" /><circle cx="12" cy="12" r="3" /></S>
export const IconArrowRight = (p: P) => <S {...p}><path d="M5 12h14M13 6l6 6-6 6" /></S>
export const IconLayers = (p: P) => <S {...p}><path d="m12 3 9 5-9 5-9-5Z" /><path d="m3 13 9 5 9-5" /></S>
