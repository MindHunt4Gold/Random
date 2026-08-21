import type { Alarm, AlarmCluster } from '@/types'

/* ------------------------------------------------------------------ *
 *  Fictional alarm set.
 *
 *  Two correlated situations are staged for the demo:
 *    CL-1  Technical Container A thermal / smoke event  (Scenario A)
 *    CL-2  Dehydration regeneration underperformance    (Scenario B)
 *
 *  Everything else is background noise of the kind a real plant carries:
 *  stale acknowledged alarms, advisories, and a couple of standing faults.
 *  `checks` are generic operator prompts — this prototype issues no commands.
 * ------------------------------------------------------------------ */

export const ALARMS: Alarm[] = [
  /* ============ Cluster 1 · Technical Container A ============ */
  {
    id: 'ALM-0001', tag: 'SD-4110', clusterId: 'CL-1',
    label: 'Technical Container A Smoke Detector — Smoke Detected',
    severity: 'critical', state: 'active-unack',
    areaId: 'AR-UT', assetId: 'CNT-4101', instrumentId: 'SD-4110',
    activeSince: '2026-08-21T12:41:08-05:00',
    condition: 'SD-4110 discrete input = SMOKE DETECTED (latched, 11 min)',
    impact: 'Heating skid serving Digester 1 sits inside this container. A confirmed fire trip would remove all three digester heat exchangers and drop DG-2110 hood temperature below the mesophilic band within roughly 90 minutes.',
    checks: [
      'Confirm the detection visually from outside the container before opening the door.',
      'Verify ventilation status in Technical Container A — XI-4111 is reporting failed.',
      'Confirm the detector input is not blocked, dusty, or left in maintenance bypass.',
      'Check circulation pump status and the associated temperature deviation on the heating loop.',
      'Review the boiler container for any coincident combustion trips.',
    ],
    relatedAlarmIds: ['ALM-0002', 'ALM-0003', 'ALM-0004', 'ALM-0005'],
    relatedInstrumentIds: ['TT-4120', 'TT-4313', 'TT-2102', 'CT-1103'],
  },
  {
    id: 'ALM-0002', tag: 'XI-4111', clusterId: 'CL-1',
    label: 'Technical Container A Ventilation Fan — Failed to Run',
    severity: 'high', state: 'active-unack',
    areaId: 'AR-UT', assetId: 'FAN-4110', instrumentId: 'XI-4111',
    activeSince: '2026-08-21T12:38:44-05:00',
    condition: 'FAN-4110 run feedback absent 20 s after start command',
    impact: 'Without forced ventilation the container cannot reject heat from the three heating exchangers; ambient temperature is climbing and smoke cannot clear.',
    checks: [
      'Verify ventilation status in Technical Container A at the local starter.',
      'Check the fan motor overload and the MCC section breaker position.',
      'Confirm the intake louvre actuator is free and not iced or obstructed.',
    ],
    relatedAlarmIds: ['ALM-0001', 'ALM-0003'],
    relatedInstrumentIds: ['TT-4120', 'XI-4111'],
  },
  {
    id: 'ALM-0003', tag: 'TT-4120', clusterId: 'CL-1',
    label: 'Technical Container A Ambient Temperature — High',
    severity: 'medium', state: 'active-ack',
    areaId: 'AR-UT', assetId: 'CNT-4101', instrumentId: 'TT-4120',
    activeSince: '2026-08-21T12:26:19-05:00',
    ackAt: '2026-08-21T12:33:02-05:00', ackBy: 'r.olander',
    condition: 'TT-4120 108.6 °F > 104.0 °F high limit, rising 0.9 °F/min',
    impact: 'Sustained ambient above 115 °F will trip the MCC section on thermal protection and stop the heating loop pumps.',
    checks: [
      'Confirm ventilation fan FAN-4110 status and louvre position.',
      'Compare with outdoor ambient — a 96 °F day accounts for roughly 8 °F of the rise, not all of it.',
      'Review the heating loop return temperature for a coincident heat rejection change.',
    ],
    relatedAlarmIds: ['ALM-0001', 'ALM-0002'],
    relatedInstrumentIds: ['TT-4120', 'TT-4313'],
  },
  {
    id: 'ALM-0004', tag: 'TT-2102', clusterId: 'CL-1',
    label: 'Digester 1 Recirculation Line Temperature — High Deviation',
    severity: 'medium', state: 'active-ack',
    areaId: 'AR-DG1', assetId: 'PMP-1103', instrumentId: 'TT-2102',
    activeSince: '2026-08-21T11:20:51-05:00',
    ackAt: '2026-08-21T11:44:10-05:00', ackBy: 'h.velasquez',
    condition: 'TT-2102 94.7 °F > 92.0 °F high limit for 91 min',
    impact: 'Recirculation loop is carrying more heat than the exchangers are rejecting — an early indicator of restricted flow through Technical Container A.',
    checks: [
      'Check circulation pump status and the associated temperature deviation.',
      'Review upstream valve positions on the HX mixing loop (ZT-4301 … ZT-4303).',
      'Trend TT-2102 against TT-4313 to confirm whether the deviation is loop-wide.',
    ],
    relatedAlarmIds: ['ALM-0001', 'ALM-0005', 'ALM-0006'],
    relatedInstrumentIds: ['TT-2102', 'CT-1103', 'TT-4313'],
  },
  {
    id: 'ALM-0005', tag: 'CT-1103', clusterId: 'CL-1',
    label: 'Digester 1 Recirculation Pump A Motor Current — High',
    severity: 'low', state: 'active-unack',
    areaId: 'AR-DG1', assetId: 'PMP-1103', instrumentId: 'CT-1103',
    activeSince: '2026-08-21T12:31:37-05:00',
    condition: 'CT-1103 44.8 A > 46.0 A approach band, trending +0.22 A/min',
    impact: 'Rising current with rising line temperature suggests the pump is working against a restriction rather than a process load change.',
    checks: [
      'Check circulation pump status and compare current against the PMP-1104 standby unit.',
      'Confirm suction strainer differential is within the normal band.',
    ],
    relatedAlarmIds: ['ALM-0004'],
    relatedInstrumentIds: ['CT-1103', 'TT-2102'],
  },
  {
    id: 'ALM-0006', tag: 'TT-2104', clusterId: 'CL-1',
    label: 'Digester 1 Gas Hood Average Temperature — Low',
    severity: 'high', state: 'active-unack',
    areaId: 'AR-DG1', assetId: 'DG-2110', instrumentId: 'TT-2104',
    activeSince: '2026-08-21T12:12:05-05:00',
    condition: 'TT-2104 86.03 °F < 86.0 °F low limit against a 100.0 °F set point',
    impact: 'A 14 °F shortfall against set point slows methanogenesis. Sustained beyond ~6 hours the biology loses stability and raw biogas CH₄ begins to fall.',
    checks: [
      'Verify the heating loop is delivering — compare TT-4310 supply against TT-4313 return.',
      'Confirm all three heat exchangers in Technical Container A are in service.',
      'Review roof blower operation and gas hood filling level for a coincident change.',
    ],
    relatedAlarmIds: ['ALM-0001', 'ALM-0004'],
    relatedInstrumentIds: ['TT-2104', 'TT-2103', 'TT-4310', 'TT-4313'],
  },

  /* ============ Cluster 2 · Dehydration ============ */
  {
    id: 'ALM-0010', tag: 'AT-6310', clusterId: 'CL-2',
    label: 'Dehydration Outlet Dew Point — High',
    severity: 'high', state: 'active-ack',
    areaId: 'AR-GD', assetId: 'AN-6310', instrumentId: 'AT-6310',
    activeSince: '2026-08-21T09:47:26-05:00',
    ackAt: '2026-08-21T09:52:41-05:00', ackBy: 'r.olander',
    condition: 'AT-6310 -21.4 °F dp > -25.0 °F dp high limit for 3 h 05 m',
    impact: 'Product is drifting toward the pipeline moisture specification. Crossing -15 °F dp puts the injection stream off-spec and forces a diversion to flare.',
    checks: [
      'Review the regeneration package — TT-6305 heater outlet is running below its normal band.',
      'Confirm tower changeover sequenced correctly and both towers are cycling.',
      'Check the regeneration gas flow path for an open bypass.',
      'Review desiccant service age against the cycle counter.',
    ],
    relatedAlarmIds: ['ALM-0011', 'ALM-0012'],
    relatedInstrumentIds: ['AT-6310', 'TT-6305', 'TT-6301', 'YT-6305'],
  },
  {
    id: 'ALM-0011', tag: 'TT-6305', clusterId: 'CL-2',
    label: 'Regeneration Heater Outlet Temperature — Low',
    severity: 'high', state: 'active-ack',
    areaId: 'AR-GD', assetId: 'SKD-6305', instrumentId: 'TT-6305',
    activeSince: '2026-08-21T06:14:02-05:00',
    ackAt: '2026-08-21T06:30:15-05:00', ackBy: 'j.marchetti',
    condition: 'TT-6305 402 °F < 420 °F low limit, falling 1.6 °F/cycle',
    impact: 'Regeneration below 420 °F leaves residual moisture on the bed, so each cycle returns a progressively wetter tower to service.',
    checks: [
      'Confirm the heater element bank and its contactor feedback.',
      'Review regeneration gas flow — low flow reads as a temperature fault at the outlet RTD.',
      'Check the heater outlet RTD against the local gauge before assuming a process fault.',
    ],
    relatedAlarmIds: ['ALM-0010', 'ALM-0012'],
    relatedInstrumentIds: ['TT-6305', 'AT-6310', 'YT-6305'],
  },
  {
    id: 'ALM-0012', tag: 'TT-6301', clusterId: 'CL-2',
    label: 'Desiccant Tower 1 Bed Temperature — High',
    severity: 'medium', state: 'active-unack',
    areaId: 'AR-GD', assetId: 'DRY-6301', instrumentId: 'TT-6301',
    activeSince: '2026-08-21T08:02:33-05:00',
    condition: 'TT-6301 138.4 °F > 132.0 °F high limit for 4 h 50 m',
    impact: 'Tower 1 is returning to service hot, which reduces adsorption capacity for the whole cycle and compounds the dew point drift.',
    checks: [
      'Confirm the cooling step completed before changeover.',
      'Compare Tower 1 against Tower 2 bed temperature over the last three cycles.',
    ],
    relatedAlarmIds: ['ALM-0010', 'ALM-0011'],
    relatedInstrumentIds: ['TT-6301', 'TT-6302', 'AT-6310'],
  },

  /* ============ Standing / background alarms ============ */
  {
    id: 'ALM-0020', tag: 'CT-8120',
    label: 'Injection Compressor Motor Current Draw — Low',
    severity: 'critical', state: 'active-ack',
    areaId: 'AR-CP', assetId: 'CMP-8102', instrumentId: 'CT-8120',
    activeSince: '2026-08-20T16:00:15-05:00',
    ackAt: '2026-08-21T06:48:21-05:00', ackBy: 'h.velasquez',
    condition: 'CT-8120 214 A < 225 A low limit for 20 h 52 m',
    impact: 'Current below the load band while discharge pressure holds normally usually means a cylinder is not loading. Injection throughput is 8 % under plan for the day.',
    checks: [
      'Compare stage suction and discharge pressures against the load curve.',
      'Confirm the unloader positions reported by the compressor panel.',
      'Review lube oil pressure and the last vibration survey for a mechanical cause.',
    ],
    relatedInstrumentIds: ['CT-8120', 'PT-8110', 'PT-8101', 'FT-8150'],
  },
  {
    id: 'ALM-0021', tag: 'XV-5530',
    label: 'Membrane Stage 3 Permeate Three-Way Valve — Position Fault',
    severity: 'critical', state: 'active-ack',
    areaId: 'AR-GU', assetId: 'XV-5530', instrumentId: 'ZT-5530',
    activeSince: '2026-08-13T08:44:22-05:00',
    ackAt: '2026-08-13T08:45:17-05:00', ackBy: 'j.marchetti',
    condition: 'ZT-5530 position feedback disagrees with command for 8 d 04 h',
    impact: 'Stage 3 permeate cannot be recycled on demand, so the skid holds a wider recovery margin and slips more methane to tail gas.',
    checks: [
      'Confirm the detector input is not blocked or left in maintenance.',
      'Check the actuator air supply and the solenoid position feedback wiring.',
      'Review the stage 3 differential pressure trend for a coincident step.',
    ],
    relatedAlarmIds: ['ALM-0022', 'ALM-0024'],
    relatedInstrumentIds: ['ZT-5530', 'PT-5533', 'AT-5511'],
  },
  {
    id: 'ALM-0022', tag: 'PT-5533',
    label: 'Membrane Stage 3 Differential Pressure — High',
    severity: 'medium', state: 'active-unack',
    areaId: 'AR-GU', assetId: 'MEM-5510', instrumentId: 'PT-5533',
    activeSince: '2026-08-19T22:10:44-05:00',
    condition: 'PT-5533 63.5 psig > 62.0 psig high limit, +0.4 psig/hr',
    impact: 'Rising stage 3 differential is the normal signature of element fouling or a stuck permeate path.',
    checks: [
      'Review upstream valve positions on the permeate header.',
      'Compare stage 1 / 2 / 3 differentials to isolate which stage is fouling.',
    ],
    relatedAlarmIds: ['ALM-0021'],
    relatedInstrumentIds: ['PT-5533', 'ZT-5530', 'FT-5501'],
  },
  {
    id: 'ALM-0023', tag: 'AT-5510',
    label: 'Product Gas CH₄ Concentration — Low',
    severity: 'high', state: 'active-unack',
    areaId: 'AR-GU', assetId: 'AN-5510', instrumentId: 'AT-5510',
    activeSince: '2026-08-21T10:05:12-05:00',
    condition: 'AT-5510 96.80 % < 96.50 % approach band, falling 0.03 %/hr',
    impact: 'Product methane is trending toward the 95.0 % contractual floor. Below that the custody stream is rejected and the plant recycles to flare.',
    checks: [
      'Cross-check against the custody chromatograph AT-7201 before treating this as a process change.',
      'Review the stage 3 permeate valve fault — recycle capability is currently degraded.',
      'Confirm feed gas CH₄ from both digesters is within the normal band.',
    ],
    relatedAlarmIds: ['ALM-0021', 'ALM-0024'],
    relatedInstrumentIds: ['AT-5510', 'AT-7201', 'AT-2130', 'AT-2230'],
  },
  {
    id: 'ALM-0024', tag: 'AT-5511',
    label: 'Tail Gas Methane Slip — High',
    severity: 'low', state: 'active-ack',
    areaId: 'AR-GU', assetId: 'AN-5510', instrumentId: 'AT-5511',
    activeSince: '2026-08-21T09:30:02-05:00',
    ackAt: '2026-08-21T09:41:55-05:00', ackBy: 'r.olander',
    condition: 'AT-5511 1.42 % > 1.60 % approach band',
    impact: 'Every 0.1 % of slip is roughly 1.1 mmBtu/day of lost product.',
    checks: ['Review upstream valve positions on the stage 3 permeate recycle path.'],
    relatedAlarmIds: ['ALM-0021'],
    relatedInstrumentIds: ['AT-5511', 'ZT-5530'],
  },
  {
    id: 'ALM-0025', tag: 'AG-2103',
    label: 'Digester 1 Agitator 3 — Drive Fault',
    severity: 'medium', state: 'active-ack',
    areaId: 'AR-DG1', assetId: 'AG-2103', instrumentId: 'CT-2103',
    activeSince: '2026-08-18T04:22:09-05:00',
    ackAt: '2026-08-18T06:10:30-05:00', ackBy: 'j.marchetti',
    condition: 'AG-2103 VFD reporting fault code, motor current 0.0 A',
    impact: 'Three of four agitators remain in service. Mixing is adequate but crust formation risk rises past ~72 hours.',
    checks: [
      'Confirm the drive fault code at the local VFD before resetting.',
      'Review the remaining agitator currents for compensating load.',
    ],
    relatedInstrumentIds: ['CT-2103', 'CT-2101'],
  },
  {
    id: 'ALM-0026', tag: 'AT-7202',
    label: 'Custody Transfer CO₂ Concentration — High',
    severity: 'medium', state: 'active-unack',
    areaId: 'AR-CH', assetId: 'AN-7201', instrumentId: 'AT-7202',
    activeSince: '2026-08-21T10:12:48-05:00',
    condition: 'AT-7202 1.84 % > 2.00 % approach band, +0.02 %/hr',
    impact: 'CO₂ tracking upward alongside falling CH₄ — consistent with reduced membrane recovery rather than an analyser fault.',
    checks: [
      'Confirm the sample conditioning skid is passing flow and the last cycle completed.',
      'Compare against the process chromatograph AN-7202 before adjusting anything upstream.',
    ],
    relatedAlarmIds: ['ALM-0023'],
    relatedInstrumentIds: ['AT-7202', 'AT-7201', 'AT-5510'],
  },
  {
    id: 'ALM-0027', tag: 'LT-1105',
    label: 'Manure Day Tank Fill Level — High',
    severity: 'low', state: 'active-unack',
    areaId: 'AR-MH', assetId: 'TK-1109', instrumentId: 'LT-1105',
    activeSince: '2026-08-21T11:58:31-05:00',
    condition: 'LT-1105 81.4 % > 80.0 % advisory band with transfer pump blocked',
    impact: 'Day tank is filling while PMP-1101 sits in external block. Roughly 4 hours of headroom remain at the current receiving rate.',
    checks: [
      'Review upstream valve positions and the external block source on PMP-1101.',
      'Confirm the manifold has an open way to a digester or the lagoon.',
    ],
    relatedAlarmIds: ['ALM-0028'],
    relatedInstrumentIds: ['LT-1105', 'FT-1111', 'PT-1112'],
  },
  {
    id: 'ALM-0028', tag: 'PMP-1101',
    label: 'Daily Feeding Behind Plan',
    severity: 'advisory', state: 'active-unack',
    areaId: 'AR-MH', assetId: 'PMP-1101', instrumentId: 'FT-1111',
    activeSince: '2026-08-21T09:00:00-05:00',
    condition: 'Cumulative transfer 18,240 gal behind the daily feed plan',
    impact: 'Under-feeding both digesters reduces gas production 12–18 hours downstream.',
    checks: [
      'Review the manifold way selection and pump operating mode.',
      'Confirm the day tank minimum level interlock is not holding extraction.',
    ],
    relatedAlarmIds: ['ALM-0027'],
    relatedInstrumentIds: ['FT-1111', 'LT-1105'],
  },
  {
    id: 'ALM-0029', tag: 'AT-3508',
    label: 'Flare Inlet CH₄ — Low Low',
    severity: 'advisory', state: 'active-ack',
    areaId: 'AR-FL', assetId: 'AN-3508', instrumentId: 'AT-3508',
    activeSince: '2026-08-05T20:56:01-05:00',
    ackAt: '2026-08-06T06:02:10-05:00', ackBy: 'h.velasquez',
    condition: 'AT-3508 0.00 % < 25.0 % low low limit — flare header isolated',
    impact: 'Expected while the flare is off and the header is isolated. Standing advisory only.',
    checks: ['Confirm the detector input is not blocked or in maintenance before treating as a fault.'],
    relatedInstrumentIds: ['AT-3508', 'FT-3510', 'XI-3502'],
  },
  {
    id: 'ALM-0030', tag: 'PT-4350',
    label: 'Instrument Air Header Pressure — Low',
    severity: 'low', state: 'cleared-unack',
    areaId: 'AR-UT', assetId: 'SKD-4350', instrumentId: 'PT-4350',
    activeSince: '2026-08-21T05:12:44-05:00',
    clearedAt: '2026-08-21T05:41:02-05:00',
    condition: 'PT-4350 dipped to 78.2 psig < 80.0 psig low limit for 28 min',
    impact: 'Cleared. Brief dip during the morning dryer changeover; no actuator faults were logged.',
    checks: ['Review the air dryer changeover timing if the dip repeats on the next cycle.'],
    relatedInstrumentIds: ['PT-4350'],
  },
]

export const CLUSTERS: AlarmCluster[] = [
  {
    id: 'CL-1',
    title: 'Technical Container A — smoke with loss of ventilation',
    summary:
      'A smoke detection in Technical Container A coincides with a failed ventilation fan, a rising container ambient, and a heating loop that is no longer delivering set-point temperature to Digester 1.',
    areaId: 'AR-UT',
    severity: 'critical',
    rootCauseHypothesis:
      'Ventilation fan FAN-4110 failed at 12:38. Container ambient climbed, the heating skid lost its heat rejection path, and the recirculation loop began running hot — the smoke detection 3 minutes later is most consistent with an overheating component inside the same container rather than an independent fire.',
    alarmIds: ['ALM-0001', 'ALM-0002', 'ALM-0003', 'ALM-0004', 'ALM-0005', 'ALM-0006'],
  },
  {
    id: 'CL-2',
    title: 'Gas Dehydration — regeneration not reaching temperature',
    summary:
      'The regeneration heater has been running below its low limit since 06:14. Tower 1 is returning to service hot and the outlet dew point has drifted 13 °F over the shift.',
    areaId: 'AR-GD',
    severity: 'high',
    rootCauseHypothesis:
      'Regeneration heater output has degraded, leaving residual moisture on the bed each cycle. Dew point drift is a downstream consequence, not an analyser problem — AT-6310 agrees with the tower bed temperatures.',
    alarmIds: ['ALM-0010', 'ALM-0011', 'ALM-0012'],
  },
]

export const alarmById = (id: string) => ALARMS.find((a) => a.id === id)
export const clusterById = (id: string) => CLUSTERS.find((c) => c.id === id)
export const isActive = (a: Alarm) => a.state === 'active-unack' || a.state === 'active-ack'
export const activeAlarms = () => ALARMS.filter(isActive)
export const alarmsInArea = (areaId: string) => ALARMS.filter((a) => a.areaId === areaId)
export const alarmsForAsset = (assetId: string) => ALARMS.filter((a) => a.assetId === assetId)
export const alarmsForInstrument = (id: string) => ALARMS.filter((a) => a.instrumentId === id)
