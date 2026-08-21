import type { Asset } from '@/types'

/* ------------------------------------------------------------------ *
 *  Fictional asset register.
 *
 *  Tag convention:  <TYPE>-<AREA><LOOP>
 *    TYPE  DG digester · TK tank · PMP pump · XV on/off valve · CV control valve
 *          BLW blower · CMP compressor · HX heat exchanger · BLR boiler
 *          DRY dryer · MEM membrane · AN analyser · FL flare · AG agitator
 *          CNT container · SKD skid · BAY loading bay · MAN manifold
 *    AREA  11 manure · 21/22 digesters · 35 flare · 43 utilities
 *          55 upgrade · 63 dehydration · 72 chromatographs · 81 compressor
 *          91 truck loading
 * ------------------------------------------------------------------ */

export const ASSETS: Asset[] = [
  /* ---------------- Manure handling ---------------- */
  {
    id: 'TK-1109', name: 'Manure Day Tank', kind: 'tank', areaId: 'AR-MH',
    runState: 'running', downstream: ['PMP-1101'], runtimeHrs: 20144,
    manufacturerRef: 'Vessel spec V-1109 · 23,500 gal usable',
    lastService: '2026-05-18',
    documents: [{ label: 'P&ID I-1000 Manure Handling', kind: 'P&ID' }, { label: 'TK-1109 Vessel Datasheet', kind: 'Datasheet' }],
  },
  {
    id: 'AG-1110', name: 'Day Tank Agitator', kind: 'agitator', areaId: 'AR-MH',
    parentId: 'TK-1109', runState: 'running', runtimeHrs: 12880, lastService: '2026-06-02',
  },
  {
    id: 'PMP-1101', name: 'Manure Transfer Pump', kind: 'pump', areaId: 'AR-MH',
    runState: 'blocked', upstream: ['TK-1109'], downstream: ['XV-1111'], runtimeHrs: 9422,
    manufacturerRef: 'Progressive cavity · 210 gpm @ 45 psi', lastService: '2026-07-09',
    documents: [{ label: 'PMP-1101 O&M Manual', kind: 'O&M' }, { label: 'Loop sheet FT-1111', kind: 'Loop' }],
  },
  { id: 'XV-1111', name: 'Digester 1 Feed Valve', kind: 'valve', areaId: 'AR-MH', runState: 'stopped', upstream: ['PMP-1101'], downstream: ['DG-2110'] },
  { id: 'XV-1112', name: 'Digester 2 Feed Valve', kind: 'valve', areaId: 'AR-MH', runState: 'stopped', upstream: ['PMP-1101'], downstream: ['DG-2210'] },
  { id: 'XV-1113', name: 'Lagoon Diversion Valve', kind: 'valve', areaId: 'AR-MH', runState: 'stopped', upstream: ['PMP-1101'] },

  /* ---------------- Manure manifold ---------------- */
  {
    id: 'MAN-1100', name: 'Substrate Distribution Manifold', kind: 'manifold', areaId: 'AR-MM',
    runState: 'standby', upstream: ['PMP-1102'], downstream: ['DG-2110', 'DG-2210'],
    documents: [{ label: 'P&ID I-1100 Manure Manifold', kind: 'P&ID' }],
  },
  {
    id: 'PMP-1102', name: 'Manifold Circulation Pump', kind: 'pump', areaId: 'AR-MM',
    runState: 'blocked', downstream: ['MAN-1100'], runtimeHrs: 11376, lastService: '2026-04-22',
    manufacturerRef: 'Rotary lobe · 340 gpm @ 60 psi',
  },
  { id: 'XV-1106', name: 'Manifold Way 6 · Digester 1', kind: 'valve', areaId: 'AR-MM', parentId: 'MAN-1100', runState: 'stopped' },
  { id: 'XV-1107', name: 'Manifold Way 7 · Digester 2', kind: 'valve', areaId: 'AR-MM', parentId: 'MAN-1100', runState: 'stopped' },
  { id: 'XV-1108', name: 'Manifold Way 8 · Lagoon', kind: 'valve', areaId: 'AR-MM', parentId: 'MAN-1100', runState: 'stopped' },
  { id: 'CV-1115', name: 'Manifold Recirculation Control Valve', kind: 'valve', areaId: 'AR-MM', parentId: 'MAN-1100', runState: 'running' },

  /* ---------------- Digester 1 ---------------- */
  {
    id: 'DG-2110', name: 'Digester 1 Vessel', kind: 'digester', areaId: 'AR-DG1',
    runState: 'running', upstream: ['MAN-1100'], downstream: ['MEM-5510', 'FL-3510'],
    runtimeHrs: 20960, manufacturerRef: '1.66 M gal · mesophilic · 22.5 ft usable',
    lastService: '2026-03-30',
    documents: [
      { label: 'P&ID I-2100 Digester 1', kind: 'P&ID' },
      { label: 'DG-2110 Vessel Datasheet', kind: 'Datasheet' },
      { label: 'Gas hood membrane O&M', kind: 'O&M' },
    ],
  },
  { id: 'BLW-2101', name: 'Digester 1 Roof Blower A', kind: 'blower', areaId: 'AR-DG1', parentId: 'DG-2110', runState: 'running', runtimeHrs: 18220 },
  { id: 'BLW-2102', name: 'Digester 1 Roof Blower B', kind: 'blower', areaId: 'AR-DG1', parentId: 'DG-2110', runState: 'running', runtimeHrs: 17994 },
  { id: 'BLW-2103', name: 'Digester 1 Roof Blower C', kind: 'blower', areaId: 'AR-DG1', parentId: 'DG-2110', runState: 'standby', runtimeHrs: 6110 },
  { id: 'AG-2101', name: 'Digester 1 Agitator 1', kind: 'agitator', areaId: 'AR-DG1', parentId: 'DG-2110', runState: 'running', runtimeHrs: 15330 },
  { id: 'AG-2102', name: 'Digester 1 Agitator 2', kind: 'agitator', areaId: 'AR-DG1', parentId: 'DG-2110', runState: 'running', runtimeHrs: 15298 },
  { id: 'AG-2103', name: 'Digester 1 Agitator 3', kind: 'agitator', areaId: 'AR-DG1', parentId: 'DG-2110', runState: 'fault', runtimeHrs: 14002, lastService: '2026-02-11' },
  { id: 'AG-2104', name: 'Digester 1 Agitator 4', kind: 'agitator', areaId: 'AR-DG1', parentId: 'DG-2110', runState: 'running', runtimeHrs: 15110 },
  {
    id: 'PMP-1103', name: 'Digester 1 Recirculation Pump A', kind: 'pump', areaId: 'AR-DG1',
    parentId: 'DG-2110', runState: 'running', runtimeHrs: 16044, lastService: '2026-01-26',
    manufacturerRef: 'Chopper pump · 480 gpm', upstream: ['DG-2110'], downstream: ['HX-4301'],
    documents: [{ label: 'PMP-1103 O&M Manual', kind: 'O&M' }],
  },
  { id: 'PMP-1104', name: 'Digester 1 Recirculation Pump B', kind: 'pump', areaId: 'AR-DG1', parentId: 'DG-2110', runState: 'standby', runtimeHrs: 7788 },

  /* ---------------- Digester 2 ---------------- */
  {
    id: 'DG-2210', name: 'Digester 2 Vessel', kind: 'digester', areaId: 'AR-DG2',
    runState: 'running', upstream: ['MAN-1100'], downstream: ['MEM-5510', 'FL-3510'],
    runtimeHrs: 19880, manufacturerRef: '1.66 M gal · mesophilic · 22.5 ft usable',
    documents: [{ label: 'P&ID I-2200 Digester 2', kind: 'P&ID' }],
  },
  { id: 'BLW-2201', name: 'Digester 2 Roof Blower A', kind: 'blower', areaId: 'AR-DG2', parentId: 'DG-2210', runState: 'running', runtimeHrs: 17100 },
  { id: 'BLW-2202', name: 'Digester 2 Roof Blower B', kind: 'blower', areaId: 'AR-DG2', parentId: 'DG-2210', runState: 'running', runtimeHrs: 16980 },
  { id: 'AG-2201', name: 'Digester 2 Agitator 1', kind: 'agitator', areaId: 'AR-DG2', parentId: 'DG-2210', runState: 'running', runtimeHrs: 14220 },
  { id: 'AG-2202', name: 'Digester 2 Agitator 2', kind: 'agitator', areaId: 'AR-DG2', parentId: 'DG-2210', runState: 'running', runtimeHrs: 14180 },
  { id: 'PMP-1203', name: 'Digester 2 Recirculation Pump A', kind: 'pump', areaId: 'AR-DG2', parentId: 'DG-2210', runState: 'running', runtimeHrs: 15020 },

  /* ---------------- Utilities / heating ---------------- */
  {
    id: 'CNT-4101', name: 'Technical Container A', kind: 'container', areaId: 'AR-UT',
    runState: 'fault',
    manufacturerRef: '40 ft walk-in · heating skid + MCC section',
    documents: [{ label: 'P&ID I-4300 Heating Manifold', kind: 'P&ID' }, { label: 'CNT-4101 GA drawing', kind: 'Datasheet' }],
  },
  { id: 'HX-4301', name: 'Digester 1 Heating Exchanger 1', kind: 'heat-exchanger', areaId: 'AR-UT', parentId: 'CNT-4101', runState: 'running', runtimeHrs: 19870 },
  { id: 'HX-4302', name: 'Digester 1 Heating Exchanger 2', kind: 'heat-exchanger', areaId: 'AR-UT', parentId: 'CNT-4101', runState: 'running', runtimeHrs: 19640 },
  { id: 'HX-4303', name: 'Digester 1 Heating Exchanger 3', kind: 'heat-exchanger', areaId: 'AR-UT', parentId: 'CNT-4101', runState: 'running', runtimeHrs: 18220 },
  { id: 'FAN-4110', name: 'Technical Container A Ventilation Fan', kind: 'blower', areaId: 'AR-UT', parentId: 'CNT-4101', runState: 'fault', runtimeHrs: 21340, lastService: '2025-11-14' },
  {
    id: 'BLR-4301', name: 'Hot Water Boiler', kind: 'boiler', areaId: 'AR-UT',
    runState: 'running', runtimeHrs: 18990, manufacturerRef: '4.2 mmBtu/hr · dual fuel',
    downstream: ['HX-4301', 'HX-4302', 'HX-4303'], lastService: '2026-06-27',
    documents: [{ label: 'BLR-4301 O&M Manual', kind: 'O&M' }],
  },
  { id: 'CNT-4102', name: 'Boiler Container', kind: 'container', areaId: 'AR-UT', runState: 'running' },
  { id: 'SKD-4350', name: 'Instrument Air Skid', kind: 'skid', areaId: 'AR-UT', runState: 'running', runtimeHrs: 22110 },

  /* ---------------- Flare ---------------- */
  {
    id: 'FL-3510', name: 'Enclosed Ground Flare', kind: 'flare', areaId: 'AR-FL',
    runState: 'standby', upstream: ['DG-2110', 'DG-2210'], runtimeHrs: 1418,
    manufacturerRef: 'Enclosed ground flare · 1,400 scfm max',
    documents: [{ label: 'P&ID I-3500 Flare', kind: 'P&ID' }, { label: 'FL-3510 Datasheet', kind: 'Datasheet' }],
  },
  { id: 'AN-3508', name: 'Flare Inlet Gas Analyser', kind: 'analyzer', areaId: 'AR-FL', parentId: 'FL-3510', runState: 'running' },
  { id: 'XV-3510', name: 'Flare Header Isolation Valve', kind: 'valve', areaId: 'AR-FL', parentId: 'FL-3510', runState: 'stopped' },

  /* ---------------- Gas upgrade ---------------- */
  {
    id: 'MEM-5510', name: 'Membrane Upgrading Skid', kind: 'membrane', areaId: 'AR-GU',
    runState: 'running', upstream: ['DG-2110', 'DG-2210'], downstream: ['DRY-6301'],
    runtimeHrs: 17560, manufacturerRef: '3-stage hollow fibre · 1,250 scfm feed',
    documents: [{ label: 'P&ID I-5500 Upgrading', kind: 'P&ID' }, { label: 'Membrane element datasheet', kind: 'Datasheet' }],
  },
  { id: 'BLW-5501', name: 'Feed Gas Blower', kind: 'blower', areaId: 'AR-GU', parentId: 'MEM-5510', runState: 'running', runtimeHrs: 17540 },
  { id: 'CMP-5505', name: 'Upgrading Feed Compressor', kind: 'compressor', areaId: 'AR-GU', parentId: 'MEM-5510', runState: 'running', runtimeHrs: 17490 },
  { id: 'XV-5530', name: 'Stage 3 Permeate Three-Way Valve', kind: 'valve', areaId: 'AR-GU', parentId: 'MEM-5510', runState: 'fault', lastService: '2025-09-30' },
  { id: 'AN-5510', name: 'Product Gas Analyser', kind: 'analyzer', areaId: 'AR-GU', parentId: 'MEM-5510', runState: 'running' },

  /* ---------------- Dehydration ---------------- */
  {
    id: 'DRY-6301', name: 'Desiccant Tower 1', kind: 'dryer', areaId: 'AR-GD',
    runState: 'running', upstream: ['MEM-5510'], downstream: ['CMP-8102'], runtimeHrs: 16330,
    manufacturerRef: 'Twin-tower regenerative · -40 °F dp design',
    documents: [{ label: 'P&ID I-6300 Dehydration', kind: 'P&ID' }],
  },
  { id: 'DRY-6302', name: 'Desiccant Tower 2', kind: 'dryer', areaId: 'AR-GD', runState: 'standby', runtimeHrs: 16110 },
  { id: 'SKD-6305', name: 'Regeneration Package', kind: 'skid', areaId: 'AR-GD', runState: 'fault', runtimeHrs: 15980, lastService: '2026-02-19' },
  { id: 'AN-6310', name: 'Outlet Moisture Analyser', kind: 'analyzer', areaId: 'AR-GD', runState: 'running' },

  /* ---------------- Compressor ---------------- */
  {
    id: 'CMP-8102', name: 'Injection Compressor', kind: 'compressor', areaId: 'AR-CP',
    runState: 'running', upstream: ['DRY-6301'], downstream: ['AN-7201', 'BAY-9101'],
    runtimeHrs: 16880, manufacturerRef: '4-stage reciprocating · 350 hp',
    lastService: '2026-07-31',
    documents: [{ label: 'P&ID I-8100 Compression', kind: 'P&ID' }, { label: 'CMP-8102 O&M Manual', kind: 'O&M' }, { label: 'Vibration baseline report', kind: 'Datasheet' }],
  },
  { id: 'HX-8130', name: 'Compressor Aftercooler', kind: 'heat-exchanger', areaId: 'AR-CP', parentId: 'CMP-8102', runState: 'running' },
  { id: 'SKD-8140', name: 'Compressor Lube Oil Skid', kind: 'skid', areaId: 'AR-CP', parentId: 'CMP-8102', runState: 'running' },

  /* ---------------- Chromatographs ---------------- */
  { id: 'AN-7201', name: 'Custody Transfer Chromatograph', kind: 'analyzer', areaId: 'AR-CH', runState: 'running', runtimeHrs: 16400, documents: [{ label: 'AN-7201 Calibration Record', kind: 'Datasheet' }] },
  { id: 'AN-7202', name: 'Process Gas Chromatograph', kind: 'analyzer', areaId: 'AR-CH', runState: 'running', runtimeHrs: 16410 },
  { id: 'SKD-7210', name: 'Sample Conditioning Skid', kind: 'skid', areaId: 'AR-CH', runState: 'running' },

  /* ---------------- Truck loading ---------------- */
  { id: 'BAY-9101', name: 'Loading Bay 1', kind: 'loading-bay', areaId: 'AR-TL', runState: 'running', upstream: ['CMP-8102'], documents: [{ label: 'P&ID I-9100 Truck Loading', kind: 'P&ID' }] },
  { id: 'BAY-9102', name: 'Loading Bay 2', kind: 'loading-bay', areaId: 'AR-TL', runState: 'standby', upstream: ['CMP-8102'] },
  { id: 'XV-9110', name: 'Bay 1 Loading Isolation Valve', kind: 'valve', areaId: 'AR-TL', parentId: 'BAY-9101', runState: 'running' },
]

export const assetById = (id: string) => ASSETS.find((a) => a.id === id)
export const assetsInArea = (areaId: string) => ASSETS.filter((a) => a.areaId === areaId)
export const childAssets = (id: string) => ASSETS.filter((a) => a.parentId === id)
