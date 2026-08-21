# Concept notes

Everything below is invented. No real facility, operator, vendor, customer or tag set is referenced.
The reference screenshots that inspired this work were used only for structure — which screens an
RNG plant needs, and roughly what goes on each — never for identifiers, values or alarm text.

---

## 1. The fictional plant

**Prairie Horizon RNG**, operated by *Northline Renewables*, Sector 4 of the Prairie Horizon Dairy
Complex. Commissioned 2023-04. Design capacity 1.15 MMSCFD of pipeline-quality RNG.

Dairy manure arrives at a day tank, is distributed by a manifold to two mesophilic digesters, and
the raw biogas produced is upgraded through a three-stage membrane skid, dried in twin desiccant
towers, compressed, analysed for custody transfer, and loaded onto tube trailers. A ground flare
handles surplus and off-spec gas. A boiler and two technical containers carry the heating loop that
holds the digesters at temperature.

Eleven process areas:

| Area | Contains |
|---|---|
| Manure Handling | Day tank TK-1109, transfer pump, three-way routing to DG-1 / DG-2 / lagoon |
| Manure Manifold | Distribution manifold MAN-1100, circulation pump, eight ways |
| Digester 1 | DG-2110, three roof blowers, four agitators, two recirculation pumps |
| Digester 2 | DG-2210, two roof blowers, two agitators |
| Flare | Enclosed ground flare FL-3510, inlet analyser |
| Gas Upgrade | Three-stage membrane skid MEM-5510, feed blower and compressor |
| Gas Dehydration | Twin desiccant towers DRY-6301/6302, regeneration package SKD-6305 |
| Compressor | Four-stage reciprocating CMP-8102, aftercooler, lube oil skid |
| Chromatographs | Custody AN-7201 and process AN-7202, sample conditioning |
| Truck Loading | Two bays, sequence permissives and totalisers |
| Utilities | Boiler BLR-4301, Technical Container A, heating manifold, instrument air |

---

## 2. Tag naming logic

Two families, both `<PREFIX>-<AREA><LOOP>`, both fictional but following ordinary ISA-style practice
so they read correctly to a controls engineer.

**Equipment**

`DG` digester · `TK` tank · `PMP` pump · `XV` on/off valve · `CV` control valve · `BLW` blower ·
`CMP` compressor · `HX` heat exchanger · `BLR` boiler · `DRY` dryer · `MEM` membrane ·
`AN` analyser · `FL` flare · `AG` agitator · `CNT` container · `SKD` skid · `BAY` loading bay ·
`MAN` manifold · `FAN` fan

**Instruments**

`TT` temperature transmitter · `PT` pressure transmitter · `LT` level transmitter ·
`FT` flow transmitter · `AT` analysis transmitter · `CT` current transmitter · `ST` speed ·
`ZT` valve position · `XI` discrete indication · `SD` smoke detector · `YT` runtime counter

**Area block in the numeric part**

`11xx` manure handling and manifold · `21xx` digester 1 · `22xx` digester 2 · `35xx` flare ·
`43xx` utilities and heating · `55xx` gas upgrade · `63xx` dehydration · `72xx` chromatographs ·
`81xx` compression · `91xx` truck loading

So `TT-4120` reads as *a temperature transmitter, loop 20, in the utilities area* — which is exactly
what it is: Technical Container A ambient temperature. Friendly descriptions sit alongside every tag
(`"Digester 1 Recirculation Pump A"`, `"Gas Dryer Tower 1 Bed Temperature"`) because operators
navigate by tag and reason by description.

---

## 3. Demo scenarios

The seeded plant state is *mostly normal, visibly imperfect*: 19 active alarms, 3 critical, several
stale acknowledged ones, and a standing advisory that is expected. Two of those situations are
staged as correlated clusters.

### Scenario A — Technical Container A (the flagship walkthrough)

**The situation.** The ventilation fan in Technical Container A fails. The container heats up. The
heating skid inside it loses its heat rejection path, the digester recirculation loop starts running
hot, and Digester 1's gas hood temperature falls away from set point. Three minutes after the fan
fails, a smoke detector in the same container goes active.

Six alarms, spread across two areas and 63 minutes, that a conventional alarm banner would present
as six unrelated rows.

**The click path — about 40 seconds:**

1. **Overview.** The banner reads *Facility in Critical Alarm*. Under *Needs attention now*, the top
   card is `SD-4110 — Smoke Detected`, tagged **Part of: Technical Container A — smoke with loss of
   ventilation**. On the flow map, Utilities and Digester 1 both carry alarm counts.
2. **Click the card.** The alarm detail opens with the correlated-situation banner at the top,
   stating the working hypothesis: the fan failed at 12:38, the container lost heat rejection, and
   the smoke detection three minutes later is most consistent with an overheating component in that
   container rather than an independent fire.
3. **Read the context.** Likely impact (a fire trip removes all three digester heat exchangers and
   drops DG-2110 below the mesophilic band within ~90 minutes), five recommended checks, and a chart
   of the analogue variables around the detector — container ambient and heating loop return —
   with each alarm activation marked on the time axis.
4. **`Locate in 3D`.** The camera flies to Technical Container A. A ground ring marks it, a red
   beacon pulses above it, and the panel lists what is within 20 m: `FAN-4110` at 5 m, the
   recirculation pumps at 6 and 10 m, the boiler container at 14 m, Digester 1 at 15 m. That is the
   answer to *"what else is in the blast radius"* — and it took one click.
5. **`Open Utilities screen`.** The process mimic shows Technical Container A outlined in red with
   the smoke detector, failed ventilation and rising ambient reading live, the three heat exchangers
   below, and the loop out to digester heating.
6. **Follow it downstream.** From the Digester 1 screen, `TT-2104` sits at 86 °F against a 100 °F set
   point, and the recirculation loop panel shows the line temperature and pump current both climbing.

The point of the walkthrough: the operator never had to *assemble* the story. The relationships were
already modelled.

### Scenario B — Gas dehydration

The regeneration heater has run below its low limit since 06:14. Each cycle returns a wetter bed to
service, Tower 1 comes back hot, and the outlet dew point has drifted about 13 °F across the shift
toward the pipeline moisture specification.

Three alarms in one area, presented as a cluster whose hypothesis makes the causal direction
explicit: dew point drift is a *consequence*, not an analyser fault — the tower bed temperatures
agree with it. Open the Gas Dehydration screen and the story is visible in one frame: Tower 1 hot and
in service, Tower 2 regenerating, and the regeneration package outlined in red.

### Background conditions

Deliberately included so the plant does not look artificially tidy:

- `CT-8120` — injection compressor current below the load band for 20 h, acknowledged overnight, with
  discharge pressure holding normally. A cylinder not loading.
- `XV-5530` — membrane stage 3 permeate valve position fault standing for 8 days, degrading recovery
  and feeding a slow decline in product CH₄ and a rise in tail-gas slip.
- `AT-3508` — flare inlet CH₄ low-low. Expected while the flare is off; a standing advisory that a
  well-designed alarm system should never present as urgent.
- `PT-4350` — a cleared instrument-air dip from the morning dryer changeover, visible only when
  *Include cleared* is enabled.

---

## 4. What this is arguing

Legacy plant screens are usually *complete* and rarely *useful*: every value is on screen, and none
of them is ranked, related, or located. Three changes carry most of the improvement here, and none
of them requires touching the control system:

1. **Model the relationships you already know.** Which asset an alarm belongs to, what it feeds, what
   sits next to it physically. All three exist in engineering documents; almost none of it reaches
   the operator's screen.
2. **Rank, then group.** Nineteen active alarms is not nineteen problems. It is two situations, two
   standing faults and some noise.
3. **Make location a first-class property.** "Where is that?" is the first question on any alarm and
   the one a P&ID answers worst.
