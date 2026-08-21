import type { ReactNode } from 'react'
import { useAppStore } from '@/store/useAppStore'
import {
  Agitator, Bay, Blower, Bubble, Caption, Column, Compressor, Enclosure, FlareStack,
  HeatX, Pipe, PipeDefs, Pump, Terminal, Tile, TileStack, Unit, Valve, Vessel,
} from './symbols'

/* ------------------------------------------------------------------ *
 *  Process screens.
 *
 *  Each area gets a purpose-built mimic. They follow the same rules the
 *  legacy screens did — flow left to right, instruments near their
 *  process point — but with real spacing, one type scale, and colour
 *  reserved for state rather than decoration.
 * ------------------------------------------------------------------ */

function Sheet({ vb, children }: { vb: string; children: ReactNode }) {
  return (
    <div className="eng-grid w-full overflow-x-auto rounded-xl border bg-[var(--bg-sunken)] p-1">
      <svg viewBox={vb} className="h-auto w-full min-w-[980px]" role="img">
        <PipeDefs />
        {children}
      </svg>
    </div>
  )
}

/** live value helper for shape state (fill levels, running flags) */
const useV = (id: string, fallback: number) => useAppStore((s) => s.live[id] ?? fallback)

/* ================================================================== *
 *  Digester 1 — the most detailed screen, and the one Scenario A ends on
 * ================================================================== */
export function DigesterOne() {
  const fill = useV('LT-2101', 75.7)
  const hood = useV('LT-2102', 45.7)

  return (
    <Sheet vb="0 0 1240 660">
      {/* ---- biogas header ---- */}
      <Pipe d="M480 172 V70 H1060" kind="gas" flowing />
      <Terminal x={1066} y={70} label="" dir="right" />
      <text x={1086} y={74} fontSize="10.5" fill="var(--text-2)" fontFamily="var(--font-sans)">To upgrade</text>
      <Caption x={520} y={58}>Raw biogas header</Caption>
      <Tile id="FT-2120" x={620} y={86} caption="FT-2120 flow" />
      <Tile id="AT-2130" x={730} y={86} caption="AT-2130 CH₄" />
      <Tile id="AT-2131" x={840} y={86} caption="AT-2131 H₂S" />

      {/* ---- roof blowers ---- */}
      <Caption x={258} y={92}>Roof blowers</Caption>
      <Blower id="BLW-2101" x={300} y={118} label="BLW-2101" running />
      <Blower id="BLW-2102" x={370} y={118} label="BLW-2102" running />
      <Blower id="BLW-2103" x={440} y={118} label="BLW-2103" />
      {[300, 370, 440].map((x) => <Pipe key={x} d={`M${x} 134 V166`} kind="gas" width={2} arrow={false} />)}

      {/* ---- vessel ---- */}
      <Vessel id="DG-2110" x={260} y={150} w={260} h={310} label="DIGESTER 1" sub="DG-2110"
        fillPct={fill} gasPct={hood} />

      {/* agitators through the shell */}
      <Pipe d="M232 280 H262" kind="idle" width={2} arrow={false} />
      <Pipe d="M232 350 H262" kind="idle" width={2} arrow={false} />
      <Pipe d="M518 280 H548" kind="idle" width={2} arrow={false} />
      <Pipe d="M518 350 H548" kind="idle" width={2} arrow={false} />
      <Agitator id="AG-2101" x={214} y={280} label="AG-2101" running />
      <Agitator id="AG-2102" x={214} y={350} label="AG-2102" running />
      <Agitator id="AG-2103" x={566} y={280} label="AG-2103" faulted />
      <Agitator id="AG-2104" x={566} y={350} label="AG-2104" running />

      {/* ---- substrate feed ---- */}
      <Enclosure x={20} y={400} w={224} h={128} label="SUBSTRATE FEED" />
      <Terminal x={36} y={442} label="" dir="right" />
      <text x={30} y={430} fontSize="9.5" fill="var(--text-3)" fontFamily="var(--font-sans)">From manifold</text>
      <Pipe d="M52 442 H112" kind="slurry" width={2.5} arrow={false} />
      <Valve id="XV-1111" x={132} y={442} label="XV-1111" />
      <Pipe d="M148 442 H262" kind="slurry" width={2.5} />
      <Tile id="TT-2101" x={30} y={470} caption="TT-2101 inlet" />
      <Tile id="LT-2101" x={138} y={470} caption="LT-2101 level" />

      {/* ---- live value stacks ---- */}
      <TileStack x={606} y={150} w={214} title="Gas hood" rows={[
        { id: 'TT-2104', label: 'Hood average temp' },
        { id: 'TT-2103', label: 'Hood set point' },
        { id: 'LT-2102', label: 'Hood filling level' },
        { id: 'PT-2110', label: 'Head pressure' },
      ]} />
      <TileStack x={606} y={286} w={214} title="Recirculation loop" rows={[
        { id: 'TT-2102', label: 'Line temperature' },
        { id: 'CT-1103', label: 'PMP-1103 current' },
        { id: 'CT-2101', label: 'AG-2101 current' },
      ]} />

      {/* ---- recirculation to the heating skid ---- */}
      <Pipe d="M300 460 V566 H352" kind="hot" width={2.5} arrow={false} />
      <Pump id="PMP-1103" x={376} y={566} label="PMP-1103" running />
      <Pump id="PMP-1104" x={452} y={566} label="PMP-1104" />
      <Pipe d="M400 566 H432" kind="idle" width={2} arrow={false} />
      <Pipe d="M476 566 H716" kind="hot" width={2.5} flowing />
      <Pipe d="M716 612 H340 V466" kind="cold" width={2.5} />
      <Caption x={520} y={558}>Hot supply</Caption>
      <Caption x={520} y={630}>Return</Caption>

      {/* ---- technical container A ---- */}
      <Enclosure x={716} y={430} w={340} h={200} label="TECHNICAL CONTAINER A" tone="crit" />
      <Tile id="SD-4110" x={728} y={444} w={150} caption="SD-4110 smoke detector" />
      <Tile id="XI-4111" x={892} y={444} w={150} caption="XI-4111 ventilation" />
      <HeatX id="HX-4301" x={772} y={540} label="HX-4301" />
      <HeatX id="HX-4302" x={862} y={540} label="HX-4302" />
      <HeatX id="HX-4303" x={952} y={540} label="HX-4303" />
      <Blower id="FAN-4110" x={1032} y={540} label="FAN-4110" />

      {/* ---- boiler container ---- */}
      <Enclosure x={1080} y={430} w={148} h={200} label="BOILER" />
      <Unit id="BLR-4301" x={1096} y={470} w={116} h={64} label="Boiler" sub="BLR-4301" />
      <Pipe d="M1096 560 H1056" kind="hot" width={2.5} flowing />
      <TileStack x={1058} y={286} w={170} title="Heating" rows={[
        { id: 'TT-4310', label: 'Supply' },
        { id: 'TT-4313', label: 'Return' },
        { id: 'TT-4120', label: 'Container A ambient' },
      ]} />

      <Bubble tag="TT-2104" x={548} y={196} leaderTo={[500, 200]} />
      <Bubble tag="PT-2110" x={228} y={196} leaderTo={[276, 202]} />
    </Sheet>
  )
}

/* ================================================================== *
 *  Digester 2 — same family, simpler trim
 * ================================================================== */
export function DigesterTwo() {
  const fill = useV('LT-2201', 72.3)
  const hood = useV('LT-2202', 52.4)
  return (
    <Sheet vb="0 0 1120 560">
      <Pipe d="M480 172 V80 H960" kind="gas" flowing />
      <Terminal x={966} y={80} label="" dir="right" />
      <text x={986} y={84} fontSize="10.5" fill="var(--text-2)" fontFamily="var(--font-sans)">To upgrade</text>
      <Caption x={520} y={68}>Raw biogas header</Caption>
      <Tile id="FT-2220" x={620} y={96} caption="FT-2220 flow" />
      <Tile id="AT-2230" x={730} y={96} caption="AT-2230 CH₄" />

      <Blower id="BLW-2201" x={330} y={124} label="BLW-2201" running />
      <Blower id="BLW-2202" x={420} y={124} label="BLW-2202" running />
      <Pipe d="M330 140 V168" kind="gas" width={2} arrow={false} />
      <Pipe d="M420 140 V168" kind="gas" width={2} arrow={false} />

      <Vessel id="DG-2210" x={260} y={150} w={260} h={300} label="DIGESTER 2" sub="DG-2210"
        fillPct={fill} gasPct={hood} />

      <Pipe d="M232 300 H262" kind="idle" width={2} arrow={false} />
      <Pipe d="M518 300 H548" kind="idle" width={2} arrow={false} />
      <Agitator id="AG-2201" x={214} y={300} label="AG-2201" running />
      <Agitator id="AG-2202" x={566} y={300} label="AG-2202" running />

      <Enclosure x={20} y={370} w={224} h={122} label="SUBSTRATE FEED" />
      <Terminal x={36} y={412} label="" dir="right" />
      <text x={30} y={400} fontSize="9.5" fill="var(--text-3)" fontFamily="var(--font-sans)">From manifold</text>
      <Pipe d="M52 412 H112" kind="slurry" width={2.5} arrow={false} />
      <Valve id="XV-1112" x={132} y={412} label="XV-1112" />
      <Pipe d="M148 412 H262" kind="slurry" width={2.5} />
      <Tile id="TT-2201" x={30} y={440} caption="TT-2201 inlet" />

      <TileStack x={606} y={160} w={214} title="Digester 2" rows={[
        { id: 'TT-2204', label: 'Hood average temp' },
        { id: 'LT-2202', label: 'Hood filling level' },
        { id: 'LT-2201', label: 'Fill level' },
        { id: 'FT-2220', label: 'Biogas production' },
      ]} />

      <Pipe d="M300 450 V500 H352" kind="hot" width={2.5} arrow={false} />
      <Pump id="PMP-1203" x={376} y={500} label="PMP-1203" running />
      <Pipe d="M400 500 H700" kind="hot" width={2.5} flowing />
      <Terminal x={706} y={500} label="" dir="right" />
      <text x={726} y={504} fontSize="10.5" fill="var(--text-2)" fontFamily="var(--font-sans)">Heating manifold</text>
    </Sheet>
  )
}

/* ================================================================== *
 *  Manure handling — day tank, transfer pump, three-way routing
 * ================================================================== */
export function ManureHandling() {
  const fill = useV('LT-1105', 81.4)
  return (
    <Sheet vb="0 0 1180 560">
      <Vessel id="TK-1109" x={90} y={90} w={300} h={330} label="MANURE DAY TANK" sub="TK-1109" fillPct={fill} />
      <Agitator id="AG-1110" x={240} y={82} label="AG-1110" running />

      <TileStack x={420} y={96} w={240} title="Day tank TK-1109" rows={[
        { id: 'LT-1105', label: 'Fill level' },
        { id: 'LT-1106', label: 'Level height' },
        { id: 'YT-1101', label: 'Pump runtime today' },
      ]} />

      <Pipe d="M390 388 H500" kind="slurry" width={3} arrow={false} />
      <Pump id="PMP-1101" x={528} y={388} label="PMP-1101" />
      <Pipe d="M552 388 H860" kind="slurry" width={3} arrow={false} dashed />
      <Tile id="FT-1111" x={640} y={330} caption="FT-1111 transfer" />
      <Tile id="PT-1111" x={748} y={330} caption="PT-1111 discharge" />

      {/* routing header */}
      <Pipe d="M860 388 V150" kind="slurry" width={3} arrow={false} dashed />
      {[150, 240, 330].map((y) => <Pipe key={y} d={`M860 ${y} H930`} kind="slurry" width={2.5} arrow={false} dashed />)}
      <Valve id="XV-1111" x={952} y={150} label="XV-1111" />
      <Valve id="XV-1112" x={952} y={240} label="XV-1112" />
      <Valve id="XV-1113" x={952} y={330} label="XV-1113" />
      {[150, 240, 330].map((y) => <Pipe key={y} d={`M968 ${y} H1032`} kind="slurry" width={2.5} dashed />)}
      <Terminal x={1038} y={150} label="" dir="right" />
      <Terminal x={1038} y={240} label="" dir="right" />
      <Terminal x={1038} y={330} label="" dir="right" />
      <text x={1058} y={154} fontSize="10.5" fill="var(--text-2)" fontFamily="var(--font-sans)">Digester 1</text>
      <text x={1058} y={244} fontSize="10.5" fill="var(--text-2)" fontFamily="var(--font-sans)">Digester 2</text>
      <text x={1058} y={334} fontSize="10.5" fill="var(--text-2)" fontFamily="var(--font-sans)">Lagoon</text>

      <Caption x={640} y={318}>Transfer line — externally blocked, no flow</Caption>
      <foreignObject x={420} y={430} width={392} height={96}>
        <div className="card flex items-center gap-4 !rounded-lg p-3">
          <div className="w-[132px] shrink-0">
            <div className="text-[10px] font-semibold tracking-wide text-[var(--text-3)] uppercase">Daily feeding vs. plan</div>
            <div className="tnum text-[17px] font-semibold" style={{ color: 'var(--warn)' }}>
              −18,240 <span className="text-[11px] font-medium text-[var(--text-3)]">gal</span>
            </div>
          </div>
          <p className="text-[10.5px] leading-snug text-[var(--text-3)]">
            Transfer pump has been externally blocked since 09:00.
          </p>
        </div>
      </foreignObject>
    </Sheet>
  )
}

/* ================================================================== *
 *  Manure manifold — the routing screen
 * ================================================================== */
export function ManureManifold() {
  return (
    <Sheet vb="0 0 1120 500">
      <Terminal x={30} y={330} label="" dir="right" />
      <text x={24} y={316} fontSize="9.5" fill="var(--text-3)" fontFamily="var(--font-sans)">Manure pit</text>
      <Pipe d="M46 330 H108" kind="slurry" width={3} arrow={false} />
      <Pump id="PMP-1102" x={136} y={330} label="PMP-1102" />
      <Pipe d="M160 330 H900" kind="slurry" width={3.5} arrow={false} dashed />

      <Enclosure x={100} y={276} w={820} h={110} label="DISTRIBUTION MANIFOLD · MAN-1100" />

      {/* three ways up to the destinations */}
      {[{ x: 330, v: 'XV-1106', t: 'Digester 1' }, { x: 530, v: 'XV-1107', t: 'Digester 2' }, { x: 730, v: 'XV-1108', t: 'Lagoon' }].map((w) => (
        <g key={w.v}>
          <Pipe d={`M${w.x} 330 V190`} kind="slurry" width={2.5} arrow={false} dashed />
          <Valve id={w.v} x={w.x} y={230} label={w.v} vertical />
          <Pipe d={`M${w.x} 190 V140`} kind="slurry" width={2.5} dashed />
          <Terminal x={w.x} y={124} label="" dir="right" />
          <text x={w.x} y={110} fontSize="10.5" textAnchor="middle" fill="var(--text-2)" fontFamily="var(--font-sans)">{w.t}</text>
        </g>
      ))}

      <Valve id="CV-1115" x={840} y={330} label="CV-1115" control />
      <Pipe d="M900 330 V430 H180 V346" kind="slurry" width={2.5} arrow={false} dashed />
      <Caption x={420} y={452}>Recirculation return to pit</Caption>

      <TileStack x={20} y={30} w={212} title="Manifold" rows={[
        { id: 'PT-1112', label: 'Header pressure' },
        { id: 'PT-1113', label: 'Return pressure' },
        { id: 'FT-1100', label: 'Distribution flow' },
        { id: 'ZT-1115', label: 'CV-1115 position' },
      ]} />

      <foreignObject x={860} y={30} width={240} height={190}>
        <div className="card overflow-hidden !rounded-lg">
          <div className="border-b bg-[var(--surface-2)] px-2.5 py-1.5 text-[9.5px] font-semibold tracking-[0.06em] text-[var(--text-3)] uppercase">
            Pump PMP-1102
          </div>
          <dl className="divide-y divide-[var(--line)] text-[10.5px]">
            {[['Operating mode', 'Off'], ['Operating state', 'Ext. block'], ['Pre-stir time', '10.00 min'],
              ['Active way', 'None selected'], ['Quantity today', '0 gal'], ['Runtime today', '0.45 hrs']].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-2 px-2.5 py-1">
                <dt className="text-[var(--text-3)]">{k}</dt>
                <dd className="tnum font-medium text-[var(--text-2)]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </foreignObject>
    </Sheet>
  )
}

/* ================================================================== *
 *  Flare
 * ================================================================== */
export function Flare() {
  const lit = useV('XI-3502', 0) >= 1
  return (
    <Sheet vb="0 0 1120 540">
      <Terminal x={30} y={400} label="" dir="right" />
      <text x={24} y={386} fontSize="9.5" fill="var(--text-3)" fontFamily="var(--font-sans)">Biogas from digesters</text>
      <Pipe d="M46 400 H300" kind="gas" width={3} arrow={false} dashed />
      <Unit id="AN-3508" x={300} y={372} w={92} h={56} label="Analyser" sub="AN-3508" />
      <Pipe d="M392 400 H500" kind="gas" width={3} arrow={false} dashed />
      <Valve id="XV-3510" x={528} y={400} label="XV-3510" />
      <Pipe d="M552 400 H640" kind="gas" width={3} arrow={false} dashed />

      <FlareStack id="FL-3510" x={640} y={110} w={70} h={290} lit={lit} label="ENCLOSED FLARE" sub="FL-3510" />

      <Terminal x={30} y={200} label="" dir="right" />
      <text x={24} y={186} fontSize="9.5" fill="var(--text-3)" fontFamily="var(--font-sans)">Propane / natural gas pilot</text>
      <Pipe d="M46 200 H640" kind="gas" width={2.5} arrow={false} dashed />

      <Pipe d="M675 400 V470 H520" kind="water" width={2.5} />
      <text x={512} y={474} fontSize="10" textAnchor="end" fill="var(--text-2)" fontFamily="var(--font-sans)">To condensate sump</text>

      <Tile id="XI-3502" x={440} y={188} w={130} caption="XI-3502 flame status" />
      <Tile id="TT-3502" x={740} y={130} w={110} caption="TT-3502 stack" />

      <TileStack x={780} y={200} w={240} title="Flare GFL-01" rows={[
        { id: 'FT-3510', label: 'Header flow' },
        { id: 'PT-3510', label: 'Header pressure' },
        { id: 'LT-3510', label: 'Gas hood filling level' },
        { id: 'YT-3510', label: 'Operating hours' },
      ]} />
      <TileStack x={780} y={352} w={240} title="Inlet analysis" rows={[
        { id: 'AT-3508', label: 'CH₄' },
        { id: 'AT-3509', label: 'H₂S' },
      ]} />

      <foreignObject x={120} y={60} width={300} height={100}>
        <div className="card !rounded-lg p-3">
          <div className="text-[10px] font-semibold tracking-wide text-[var(--text-3)] uppercase">Automatic control</div>
          <dl className="mt-1.5 space-y-0.5 text-[10.5px]">
            {[['Switch-on point', '60.00 %'], ['Switch-off point', '40.00 %'], ['Operating mode', 'Auto']].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-2">
                <dt className="text-[var(--text-3)]">{k}</dt>
                <dd className="tnum font-medium text-[var(--text-2)]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </foreignObject>
    </Sheet>
  )
}

/* ================================================================== *
 *  Gas upgrade — three membrane stages
 * ================================================================== */
export function GasUpgrade() {
  return (
    <Sheet vb="0 0 1160 540">
      <Terminal x={26} y={300} label="" dir="right" />
      <text x={20} y={286} fontSize="9.5" fill="var(--text-3)" fontFamily="var(--font-sans)">Raw biogas</text>
      <Pipe d="M42 300 H100" kind="gas" width={3} flowing arrow={false} />
      <Blower id="BLW-5501" x={126} y={300} label="BLW-5501" running />
      <Pipe d="M150 300 H210" kind="gas" width={3} flowing arrow={false} />
      <Compressor id="CMP-5505" x={210} y={272} w={86} h={56} label="Feed compressor" sub="CMP-5505" running />
      <Pipe d="M296 300 H360" kind="gas" width={3} flowing />

      <Enclosure x={352} y={150} w={520} h={300} label="MEMBRANE SKID · MEM-5510" />
      {[{ x: 400, n: 'Stage 1' }, { x: 552, n: 'Stage 2' }, { x: 704, n: 'Stage 3' }].map((s, i) => (
        <g key={s.n}>
          <Column id="MEM-5510" x={s.x} y={200} w={54} h={160} label={s.n} active badge={false} />
          {i < 2 && <Pipe d={`M${s.x + 54} 280 H${s.x + 152}`} kind="gas" width={2.5} flowing />}
        </g>
      ))}
      <Pipe d="M360 300 V280 H400" kind="gas" width={2.5} arrow={false} />

      {/* permeate recycle with the faulted three-way valve */}
      <Pipe d="M731 200 V176 H430 V196" kind="gas" width={2.2} dashed />
      <Valve id="XV-5530" x={600} y={176} label="XV-5530" control />
      <Caption x={438} y={193}>Stage 3 permeate recycle</Caption>

      <Pipe d="M758 280 H900" kind="gas" width={3} flowing />
      <Unit id="AN-5510" x={900} y={252} w={90} h={56} label="Analyser" sub="AN-5510" />
      <Pipe d="M990 280 H1080" kind="gas" width={3} flowing />
      <Terminal x={1086} y={280} label="" dir="right" />
      <text x={1106} y={284} fontSize="10.5" fill="var(--text-2)" fontFamily="var(--font-sans)">Dehy</text>

      <Pipe d="M425 360 V420 H1060" kind="idle" width={2.5} />
      <text x={1066} y={424} fontSize="10.5" fill="var(--text-2)" fontFamily="var(--font-sans)">Tail gas</text>

      <TileStack x={26} y={40} w={230} title="Feed" rows={[
        { id: 'FT-5501', label: 'Feed gas flow' },
        { id: 'PT-5501', label: 'Feed pressure' },
        { id: 'TT-5501', label: 'Feed temperature' },
        { id: 'CT-5505', label: 'CMP-5505 current' },
      ]} />
      <TileStack x={880} y={40} w={250} title="Product & recovery" rows={[
        { id: 'AT-5510', label: 'Product CH₄' },
        { id: 'AT-5511', label: 'Tail gas CH₄ slip' },
        { id: 'PT-5533', label: 'Stage 3 differential' },
        { id: 'ZT-5530', label: 'XV-5530 position' },
      ]} />
      <Tile id="PT-5533" x={690} y={378} w={110} caption="PT-5533 stage 3 ΔP" />
    </Sheet>
  )
}

/* ================================================================== *
 *  Gas dehydration — Scenario B lives here
 * ================================================================== */
export function GasDehydration() {
  return (
    <Sheet vb="0 0 1120 540">
      <Terminal x={26} y={300} label="" dir="right" />
      <text x={20} y={286} fontSize="9.5" fill="var(--text-3)" fontFamily="var(--font-sans)">From upgrading</text>
      <Pipe d="M42 300 H180" kind="gas" width={3} flowing arrow={false} />

      <Pipe d="M180 300 V210 H260" kind="gas" width={2.5} flowing />
      <Pipe d="M180 300 V390 H420" kind="gas" width={2.5} dashed />

      <Column id="DRY-6301" x={260} y={140} w={70} h={210} label="Tower 1 · in service" sub="DRY-6301" active />
      <Column id="DRY-6302" x={420} y={140} w={70} h={210} label="Tower 2 · regenerating" sub="DRY-6302" />

      <Pipe d="M330 210 H560" kind="gas" width={2.5} flowing />
      <Pipe d="M560 210 H640" kind="gas" width={3} flowing arrow={false} />
      <Unit id="AN-6310" x={640} y={182} w={92} h={56} label="Moisture" sub="AN-6310" />
      <Pipe d="M732 210 H860" kind="gas" width={3} flowing />
      <Terminal x={866} y={210} label="" dir="right" />
      <text x={886} y={214} fontSize="10.5" fill="var(--text-2)" fontFamily="var(--font-sans)">To compression</text>

      {/* regeneration package */}
      <Enclosure x={380} y={412} w={420} h={112} label="REGENERATION PACKAGE · SKD-6305" tone="crit" />
      <Unit id="SKD-6305" x={410} y={438} w={120} h={62} label="Regen heater" sub="SKD-6305" tone="crit" />
      <Blower id="BLW-5501" x={620} y={468} label="Regen blower" running />
      <Pipe d="M530 468 H598" kind="hot" width={2.5} arrow={false} />
      <Pipe d="M642 468 H770 V350" kind="hot" width={2.5} flowing />
      <Pipe d="M455 350 V438" kind="cold" width={2.2} arrow={false} />

      <TileStack x={860} y={280} w={240} title="Dehydration" rows={[
        { id: 'AT-6310', label: 'Outlet dew point' },
        { id: 'TT-6301', label: 'Tower 1 bed temp' },
        { id: 'TT-6302', label: 'Tower 2 bed temp' },
        { id: 'TT-6305', label: 'Regen heater outlet' },
        { id: 'PT-6301', label: 'Tower 1 pressure' },
        { id: 'FT-6310', label: 'Dry gas flow' },
        { id: 'YT-6305', label: 'Cycles since service' },
      ]} />

      <Tile id="TT-6301" x={250} y={90} w={110} caption="TT-6301 bed" />
      <Tile id="TT-6302" x={410} y={90} w={110} caption="TT-6302 bed" />
      <Tile id="AT-6310" x={640} y={120} w={110} caption="AT-6310 dew pt" />
      <Caption x={26} y={70}>Twin-tower cycle · one bed adsorbing while the other regenerates</Caption>
    </Sheet>
  )
}

/* ================================================================== *
 *  Compressor
 * ================================================================== */
export function CompressorArea() {
  return (
    <Sheet vb="0 0 1120 520">
      <Terminal x={26} y={280} label="" dir="right" />
      <text x={20} y={266} fontSize="9.5" fill="var(--text-3)" fontFamily="var(--font-sans)">Dry gas</text>
      <Pipe d="M42 280 H180" kind="gas" width={3} flowing arrow={false} />
      <Tile id="PT-8101" x={110} y={216} w={110} caption="PT-8101 suction" />

      <Enclosure x={180} y={170} w={480} h={220} label="INJECTION COMPRESSOR · CMP-8102" />
      <Compressor id="CMP-8102" x={220} y={230} w={220} h={100} label="4-stage reciprocating" sub="CMP-8102" running />
      <Unit id="SKD-8140" x={220} y={352} w={220} h={34} label="Lube oil skid · SKD-8140" />
      <HeatX id="HX-8130" x={520} y={280} label="HX-8130 aftercooler" />
      <Pipe d="M440 280 H500" kind="gas" width={3} flowing arrow={false} />

      <Pipe d="M540 280 H820" kind="gas" width={3} flowing />
      <Terminal x={826} y={280} label="" dir="right" />
      <text x={846} y={284} fontSize="10.5" fill="var(--text-2)" fontFamily="var(--font-sans)">Injection header</text>

      <TileStack x={700} y={60} w={250} title="Compressor CMP-8102" rows={[
        { id: 'CT-8120', label: 'Motor current draw' },
        { id: 'PT-8110', label: 'Discharge pressure' },
        { id: 'PT-8101', label: 'Suction pressure' },
        { id: 'TT-8130', label: 'Aftercooler discharge' },
        { id: 'PT-8140', label: 'Lube oil pressure' },
        { id: 'FT-8150', label: 'Injection header flow' },
      ]} />

      <Tile id="PT-8110" x={560} y={216} w={110} caption="PT-8110 discharge" />
      <Tile id="CT-8120" x={230} y={402} w={110} caption="CT-8120 current" />
      <Tile id="TT-8130" x={350} y={402} w={110} caption="TT-8130 disch temp" />

      <foreignObject x={26} y={402} width={214} height={104}>
        <div className="card !rounded-lg p-2.5">
          <div className="text-[9.5px] font-semibold tracking-wide text-[var(--text-3)] uppercase">Load state</div>
          <p className="mt-1 text-[10.5px] leading-snug text-[var(--text-2)]">
            Current is below the load band while discharge pressure holds — consistent with a cylinder not loading.
          </p>
        </div>
      </foreignObject>
    </Sheet>
  )
}

/* ================================================================== *
 *  Chromatographs
 * ================================================================== */
export function Chromatographs() {
  return (
    <Sheet vb="0 0 1120 480">
      <Terminal x={26} y={230} label="" dir="right" />
      <text x={20} y={216} fontSize="9.5" fill="var(--text-3)" fontFamily="var(--font-sans)">Injection header sample</text>
      <Pipe d="M42 230 H180" kind="gas" width={2.5} flowing arrow={false} />
      <Unit id="SKD-7210" x={180} y={196} w={150} h={68} label="Sample conditioning" sub="SKD-7210" />
      <Pipe d="M330 214 H420" kind="gas" width={2.2} flowing />
      <Pipe d="M330 250 H420" kind="gas" width={2.2} flowing />

      <Unit id="AN-7201" x={420} y={150} w={190} h={90} label="Custody transfer GC" sub="AN-7201" />
      <Unit id="AN-7202" x={420} y={270} w={190} h={90} label="Process GC" sub="AN-7202" />

      <TileStack x={660} y={120} w={260} title="Custody transfer · AN-7201" rows={[
        { id: 'AT-7201', label: 'CH₄ concentration' },
        { id: 'AT-7202', label: 'CO₂ concentration' },
        { id: 'AT-7203', label: 'Heating value' },
      ]} />
      <TileStack x={660} y={252} w={260} title="Process GC · AN-7202" rows={[
        { id: 'AT-7210', label: 'Sample O₂' },
      ]} />

      <foreignObject x={26} y={310} width={330} height={110}>
        <div className="card !rounded-lg p-3">
          <div className="text-[9.5px] font-semibold tracking-wide text-[var(--text-3)] uppercase">Cycle status</div>
          <dl className="mt-1.5 space-y-0.5 text-[10.5px]">
            {[['Last cycle', '4.2 min ago'], ['Cycle time', '4.00 min'], ['Last calibration', '2026-08-04'],
              ['Stream', 'Injection header']].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-2">
                <dt className="text-[var(--text-3)]">{k}</dt>
                <dd className="tnum font-medium text-[var(--text-2)]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </foreignObject>
    </Sheet>
  )
}

/* ================================================================== *
 *  Truck loading
 * ================================================================== */
export function TruckLoading() {
  return (
    <Sheet vb="0 0 1120 500">
      <Terminal x={26} y={110} label="" dir="right" />
      <text x={20} y={96} fontSize="9.5" fill="var(--text-3)" fontFamily="var(--font-sans)">From compression</text>
      <Pipe d="M42 110 H560" kind="gas" width={3} flowing arrow={false} />
      <Pipe d="M300 110 V200" kind="gas" width={2.5} flowing />
      <Pipe d="M660 110 V200" kind="gas" width={2.5} dashed />
      <Pipe d="M560 110 H660" kind="gas" width={3} arrow={false} dashed />
      <Valve id="XV-9110" x={300} y={160} label="XV-9110" vertical />

      <Bay id="BAY-9101" x={180} y={200} w={240} h={180} label="LOADING BAY 1" sub="BAY-9101 · loading" active />
      <Bay id="BAY-9102" x={540} y={200} w={240} h={180} label="LOADING BAY 2" sub="BAY-9102 · standby" />

      <TileStack x={840} y={90} w={250} title="Bay 1 · active" rows={[
        { id: 'PT-9110', label: 'Loading pressure' },
        { id: 'FT-9110', label: 'Loading flow' },
        { id: 'TT-9110', label: 'Gas temperature' },
      ]} />
      <TileStack x={840} y={222} w={250} title="Bay 2 · standby" rows={[
        { id: 'PT-9120', label: 'Loading pressure' },
      ]} />

      <foreignObject x={180} y={400} width={600} height={76}>
        <div className="card grid grid-cols-4 gap-3 !rounded-lg p-3">
          {[['Trailer', 'T-4471'], ['Target', '118,000 scf'], ['Loaded today', '41,880 scf'], ['Sequence', 'Step 4 / 7']].map(([k, v]) => (
            <div key={k}>
              <div className="text-[9.5px] font-semibold tracking-wide text-[var(--text-3)] uppercase">{k}</div>
              <div className="tnum mt-0.5 text-[12.5px] font-semibold">{v}</div>
            </div>
          ))}
        </div>
      </foreignObject>
    </Sheet>
  )
}

/* ================================================================== *
 *  Utilities — where Scenario A starts
 * ================================================================== */
export function Utilities() {
  return (
    <Sheet vb="0 0 1160 560">
      <Enclosure x={40} y={90} w={200} h={200} label="BOILER CONTAINER" />
      <Unit id="BLR-4301" x={70} y={140} w={140} h={90} label="Hot water boiler" sub="BLR-4301" />
      <Tile id="TT-4320" x={70} y={240} w={140} caption="TT-4320 stack temp" />
      <Terminal x={26} y={190} label="" dir="right" />
      <text x={20} y={176} fontSize="9.5" fill="var(--text-3)" fontFamily="var(--font-sans)">Natural gas</text>

      <Pipe d="M240 160 H360" kind="hot" width={3} flowing />
      <Pipe d="M360 250 H240" kind="cold" width={3} arrow={false} />
      <Caption x={252} y={150}>Supply</Caption>
      <Caption x={252} y={268}>Return</Caption>

      <Enclosure x={360} y={90} w={440} h={280} label="TECHNICAL CONTAINER A" tone="crit" />
      <Tile id="SD-4110" x={376} y={104} w={144} caption="SD-4110 smoke detector" />
      <Tile id="XI-4111" x={530} y={104} w={144} caption="XI-4111 ventilation" />
      <Tile id="TT-4120" x={684} y={104} w={102} caption="TT-4120 ambient" />

      <Pipe d="M360 160 V200 H780" kind="hot" width={2.5} arrow={false} />
      <Pipe d="M780 300 H360 V250" kind="cold" width={2.5} arrow={false} />
      {[{ x: 440, id: 'HX-4301', z: 'ZT-4301', t: 'TT-4311' },
        { x: 570, id: 'HX-4302', z: 'ZT-4302', t: 'TT-4312' },
        { x: 700, id: 'HX-4303', z: 'ZT-4303', t: 'TT-4313' }].map((h) => (
        <g key={h.id}>
          <Pipe d={`M${h.x} 200 V232`} kind="hot" width={2} arrow={false} />
          <HeatX id={h.id} x={h.x} y={250} label={h.id} />
          <Pipe d={`M${h.x} 268 V300`} kind="cold" width={2} arrow={false} />
          <Tile id={h.z} x={h.x - 55} y={314} w={110} caption={`${h.z} valve`} />
        </g>
      ))}
      <Blower id="FAN-4110" x={772} y={334} label="FAN-4110" />

      <Pipe d="M800 200 H900" kind="hot" width={3} flowing />
      <Terminal x={906} y={200} label="" dir="right" />
      <text x={926} y={204} fontSize="10.5" fill="var(--text-2)" fontFamily="var(--font-sans)">Digester heating</text>

      <Enclosure x={40} y={330} w={280} h={160} label="INSTRUMENT AIR · SKD-4350" />
      <Unit id="SKD-4350" x={70} y={370} w={220} h={60} label="Air compressor + dryer" sub="SKD-4350" />
      <Tile id="PT-4350" x={70} y={440} w={220} caption="PT-4350 header pressure" />

      <TileStack x={880} y={280} w={250} title="Heating loop" rows={[
        { id: 'TT-4310', label: 'Boiler supply' },
        { id: 'TT-4311', label: 'HX-4301 loop' },
        { id: 'TT-4312', label: 'HX-4302 loop' },
        { id: 'TT-4313', label: 'Loop return' },
        { id: 'TT-4120', label: 'Container ambient' },
      ]} />
    </Sheet>
  )
}

export const DIAGRAMS: Record<string, () => ReactNode> = {
  'manure-handling': ManureHandling,
  'manure-manifold': ManureManifold,
  'digester-1': DigesterOne,
  'digester-2': DigesterTwo,
  flare: Flare,
  'gas-upgrade': GasUpgrade,
  'gas-dehydration': GasDehydration,
  compressor: CompressorArea,
  chromatographs: Chromatographs,
  'truck-loading': TruckLoading,
  utilities: Utilities,
}
