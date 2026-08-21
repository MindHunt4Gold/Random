import type { Instrument } from '@/types'

/* ------------------------------------------------------------------ *
 *  Fictional instrument register.
 *
 *  Instrument prefixes follow normal ISA-style practice:
 *    TT temperature · PT pressure · LT level · FT flow · AT analysis
 *    CT current · ST speed · ZT valve position · XI discrete indication
 *    SD smoke detector · YT runtime
 *
 *  `nominal` / `jitter` seed the trend generator; `lo`/`hi` bands drive
 *  every colour decision the UI makes about a readout.
 * ------------------------------------------------------------------ */

type I = Omit<Instrument, 'kind'> & { kind: Instrument['kind'] }
const inst = (i: I): Instrument => i

export const INSTRUMENTS: Instrument[] = [
  /* ------------ Manure handling ------------ */
  inst({ id: 'LT-1105', name: 'Manure Day Tank Fill Level', assetId: 'TK-1109', areaId: 'AR-MH', unit: '%', value: 81.4, nominal: 78, jitter: 2.4, lo: 15, loLo: 8, hi: 90, hiHi: 95, kind: 'level', precision: 1 }),
  inst({ id: 'LT-1106', name: 'Manure Day Tank Level Height', assetId: 'TK-1109', areaId: 'AR-MH', unit: 'ft', value: 8.15, nominal: 7.9, jitter: 0.25, hi: 9.2, hiHi: 9.7, kind: 'level', precision: 2 }),
  inst({ id: 'FT-1111', name: 'Manure Transfer Flow', assetId: 'PMP-1101', areaId: 'AR-MH', unit: 'gal/hr', value: 0, nominal: 0, jitter: 0, lo: 0, kind: 'flow', precision: 0 }),
  inst({ id: 'PT-1111', name: 'Transfer Pump Discharge Pressure', assetId: 'PMP-1101', areaId: 'AR-MH', unit: 'psig', value: 27.0, nominal: 27, jitter: 1.1, hi: 48, hiHi: 55, kind: 'pressure', precision: 1 }),
  inst({ id: 'YT-1101', name: 'Transfer Pump Runtime Today', assetId: 'PMP-1101', areaId: 'AR-MH', unit: 'hrs', value: 0.45, nominal: 0.45, jitter: 0, kind: 'runtime', precision: 2 }),

  /* ------------ Manure manifold ------------ */
  inst({ id: 'PT-1112', name: 'Manifold Header Pressure', assetId: 'MAN-1100', areaId: 'AR-MM', unit: 'psig', value: 27.05, nominal: 27, jitter: 1.4, hi: 52, hiHi: 60, kind: 'pressure', precision: 2 }),
  inst({ id: 'PT-1113', name: 'Manifold Return Pressure', assetId: 'MAN-1100', areaId: 'AR-MM', unit: 'psig', value: 5.0, nominal: 5, jitter: 0.6, hi: 14, kind: 'pressure', precision: 1 }),
  inst({ id: 'FT-1100', name: 'Manifold Distribution Flow', assetId: 'MAN-1100', areaId: 'AR-MM', unit: 'gal/hr', value: 0, nominal: 0, jitter: 0, kind: 'flow', precision: 0 }),
  inst({ id: 'ZT-1115', name: 'Recirculation Valve Position', assetId: 'CV-1115', areaId: 'AR-MM', unit: '%', value: 70.0, nominal: 70, jitter: 3.5, kind: 'position', precision: 1 }),
  inst({ id: 'YT-1102', name: 'Circulation Pump Runtime', assetId: 'PMP-1102', areaId: 'AR-MM', unit: 'hrs', value: 11376, nominal: 11376, jitter: 0, kind: 'runtime', precision: 0 }),

  /* ------------ Digester 1 ------------ */
  inst({ id: 'TT-2101', name: 'Digester 1 Substrate Inlet Temperature', assetId: 'DG-2110', areaId: 'AR-DG1', unit: '°F', value: 85.9, nominal: 86, jitter: 1.2, lo: 78, hi: 96, kind: 'temperature', precision: 1 }),
  inst({ id: 'TT-2102', name: 'Digester 1 Recirculation Line Temperature', assetId: 'PMP-1103', areaId: 'AR-DG1', unit: '°F', value: 94.7, nominal: 88, jitter: 0.9, drift: 7.2, lo: 78, hi: 92, hiHi: 99, kind: 'temperature', precision: 1 }),
  inst({ id: 'TT-2103', name: 'Digester 1 Gas Hood Set Point', assetId: 'DG-2110', areaId: 'AR-DG1', unit: '°F', value: 100.0, nominal: 100, jitter: 0, kind: 'temperature', precision: 1 }),
  inst({ id: 'TT-2104', name: 'Digester 1 Gas Hood Average Temperature', assetId: 'DG-2110', areaId: 'AR-DG1', unit: '°F', value: 86.0, nominal: 88.5, jitter: 0.8, drift: -4.2, loLo: 82, lo: 86, hi: 104, hiHi: 108, kind: 'temperature', precision: 2 }),
  inst({ id: 'LT-2101', name: 'Digester 1 Fill Level', assetId: 'DG-2110', areaId: 'AR-DG1', unit: '%', value: 75.7, nominal: 75, jitter: 1.1, lo: 40, loLo: 30, hi: 88, hiHi: 93, kind: 'level', precision: 1 }),
  inst({ id: 'LT-2102', name: 'Digester 1 Gas Hood Filling Level', assetId: 'DG-2110', areaId: 'AR-DG1', unit: '%', value: 45.7, nominal: 47, jitter: 3.2, lo: 18, loLo: 10, hi: 82, hiHi: 90, kind: 'level', precision: 2 }),
  inst({ id: 'PT-2110', name: 'Digester 1 Head Pressure', assetId: 'DG-2110', areaId: 'AR-DG1', unit: 'psig', value: 0.42, nominal: 0.42, jitter: 0.05, hi: 0.8, hiHi: 1.0, kind: 'pressure', precision: 2 }),
  inst({ id: 'FT-2120', name: 'Digester 1 Biogas Production', assetId: 'DG-2110', areaId: 'AR-DG1', unit: 'scfm', value: 612, nominal: 620, jitter: 18, lo: 400, loLo: 280, kind: 'flow', precision: 0 }),
  inst({ id: 'AT-2130', name: 'Digester 1 Raw Biogas CH₄', assetId: 'DG-2110', areaId: 'AR-DG1', unit: '%', value: 61.8, nominal: 62, jitter: 0.7, lo: 55, loLo: 50, kind: 'analysis', precision: 1 }),
  inst({ id: 'AT-2131', name: 'Digester 1 Raw Biogas H₂S', assetId: 'DG-2110', areaId: 'AR-DG1', unit: 'ppm', value: 418, nominal: 410, jitter: 26, hi: 800, hiHi: 1200, kind: 'analysis', precision: 0 }),
  inst({ id: 'ST-2101', name: 'Roof Blower A Speed', assetId: 'BLW-2101', areaId: 'AR-DG1', unit: '%', value: 68, nominal: 68, jitter: 2.5, kind: 'speed', precision: 0 }),
  inst({ id: 'ST-2102', name: 'Roof Blower B Speed', assetId: 'BLW-2102', areaId: 'AR-DG1', unit: '%', value: 71, nominal: 71, jitter: 2.5, kind: 'speed', precision: 0 }),
  inst({ id: 'CT-2103', name: 'Agitator 3 Motor Current', assetId: 'AG-2103', areaId: 'AR-DG1', unit: 'A', value: 0, nominal: 0, jitter: 0, hi: 41, hiHi: 48, kind: 'current', precision: 1 }),
  inst({ id: 'CT-2101', name: 'Agitator 1 Motor Current', assetId: 'AG-2101', areaId: 'AR-DG1', unit: 'A', value: 31.4, nominal: 31, jitter: 1.8, hi: 41, hiHi: 48, kind: 'current', precision: 1 }),
  inst({ id: 'CT-1103', name: 'Recirculation Pump A Motor Current', assetId: 'PMP-1103', areaId: 'AR-DG1', unit: 'A', value: 44.8, nominal: 41, jitter: 1.4, drift: 4.4, hi: 46, hiHi: 52, kind: 'current', precision: 1 }),

  /* ------------ Digester 2 ------------ */
  inst({ id: 'TT-2204', name: 'Digester 2 Gas Hood Average Temperature', assetId: 'DG-2210', areaId: 'AR-DG2', unit: '°F', value: 99.1, nominal: 99, jitter: 0.7, loLo: 82, lo: 86, hi: 104, hiHi: 108, kind: 'temperature', precision: 2 }),
  inst({ id: 'LT-2201', name: 'Digester 2 Fill Level', assetId: 'DG-2210', areaId: 'AR-DG2', unit: '%', value: 72.3, nominal: 72, jitter: 1.0, lo: 40, hi: 88, hiHi: 93, kind: 'level', precision: 1 }),
  inst({ id: 'LT-2202', name: 'Digester 2 Gas Hood Filling Level', assetId: 'DG-2210', areaId: 'AR-DG2', unit: '%', value: 52.4, nominal: 52, jitter: 3.0, lo: 18, hi: 82, hiHi: 90, kind: 'level', precision: 2 }),
  inst({ id: 'FT-2220', name: 'Digester 2 Biogas Production', assetId: 'DG-2210', areaId: 'AR-DG2', unit: 'scfm', value: 548, nominal: 552, jitter: 16, lo: 380, kind: 'flow', precision: 0 }),
  inst({ id: 'AT-2230', name: 'Digester 2 Raw Biogas CH₄', assetId: 'DG-2210', areaId: 'AR-DG2', unit: '%', value: 62.4, nominal: 62.5, jitter: 0.6, lo: 55, kind: 'analysis', precision: 1 }),
  inst({ id: 'TT-2201', name: 'Digester 2 Substrate Inlet Temperature', assetId: 'DG-2210', areaId: 'AR-DG2', unit: '°F', value: 97.8, nominal: 98, jitter: 1.0, lo: 78, hi: 104, kind: 'temperature', precision: 1 }),

  /* ------------ Utilities / heating ------------ */
  inst({ id: 'TT-4310', name: 'Boiler Hot Water Supply Temperature', assetId: 'BLR-4301', areaId: 'AR-UT', unit: '°F', value: 115.7, nominal: 116, jitter: 1.4, lo: 100, hi: 132, hiHi: 140, kind: 'temperature', precision: 1 }),
  inst({ id: 'TT-4311', name: 'Heat Exchanger 1 Loop Temperature', assetId: 'HX-4301', areaId: 'AR-UT', unit: '°F', value: 115.7, nominal: 116, jitter: 1.1, lo: 100, hi: 132, kind: 'temperature', precision: 2 }),
  inst({ id: 'TT-4312', name: 'Heat Exchanger 2 Loop Temperature', assetId: 'HX-4302', areaId: 'AR-UT', unit: '°F', value: 115.9, nominal: 116, jitter: 1.1, lo: 100, hi: 132, kind: 'temperature', precision: 2 }),
  inst({ id: 'TT-4313', name: 'Heating Loop Return Temperature', assetId: 'BLR-4301', areaId: 'AR-UT', unit: '°F', value: 101.2, nominal: 103, jitter: 1.2, drift: -3.6, lo: 96, loLo: 92, hi: 122, kind: 'temperature', precision: 1 }),
  inst({ id: 'ZT-4301', name: 'HX-4301 Mixing Valve Position', assetId: 'HX-4301', areaId: 'AR-UT', unit: '%', value: 29.35, nominal: 29, jitter: 2.0, kind: 'position', precision: 2 }),
  inst({ id: 'ZT-4302', name: 'HX-4302 Mixing Valve Position', assetId: 'HX-4302', areaId: 'AR-UT', unit: '%', value: 16.68, nominal: 17, jitter: 2.0, kind: 'position', precision: 2 }),
  inst({ id: 'ZT-4303', name: 'HX-4303 Mixing Valve Position', assetId: 'HX-4303', areaId: 'AR-UT', unit: '%', value: 35.74, nominal: 34, jitter: 2.2, kind: 'position', precision: 2 }),
  inst({ id: 'TT-4120', name: 'Technical Container A Ambient Temperature', assetId: 'CNT-4101', areaId: 'AR-UT', unit: '°F', value: 108.6, nominal: 92, jitter: 1.6, drift: 17.5, hi: 104, hiHi: 115, kind: 'temperature', precision: 1 }),
  inst({ id: 'SD-4110', name: 'Technical Container A Smoke Detector', assetId: 'CNT-4101', areaId: 'AR-UT', unit: '%', value: 1, nominal: 1, jitter: 0, kind: 'discrete', discreteStates: ['Clear', 'Smoke Detected'] }),
  inst({ id: 'XI-4111', name: 'Technical Container A Ventilation Status', assetId: 'FAN-4110', areaId: 'AR-UT', unit: '%', value: 1, nominal: 1, jitter: 0, kind: 'discrete', discreteStates: ['Running', 'Failed'] }),
  inst({ id: 'PT-4350', name: 'Instrument Air Header Pressure', assetId: 'SKD-4350', areaId: 'AR-UT', unit: 'psig', value: 96.4, nominal: 97, jitter: 2.2, lo: 80, loLo: 72, hi: 125, kind: 'pressure', precision: 1 }),
  inst({ id: 'TT-4320', name: 'Boiler Stack Temperature', assetId: 'BLR-4301', areaId: 'AR-UT', unit: '°F', value: 318, nominal: 316, jitter: 8, hi: 420, hiHi: 470, kind: 'temperature', precision: 0 }),

  /* ------------ Flare ------------ */
  inst({ id: 'XI-3502', name: 'Flare Flame Status', assetId: 'FL-3510', areaId: 'AR-FL', unit: '%', value: 0, nominal: 0, jitter: 0, kind: 'discrete', discreteStates: ['Off', 'Flame On'] }),
  inst({ id: 'TT-3502', name: 'Flare Stack Temperature', assetId: 'FL-3510', areaId: 'AR-FL', unit: '°F', value: 101, nominal: 101, jitter: 3, hi: 1600, kind: 'temperature', precision: 0 }),
  inst({ id: 'FT-3510', name: 'Flare Header Flow', assetId: 'FL-3510', areaId: 'AR-FL', unit: 'scfm', value: 0, nominal: 0, jitter: 0, kind: 'flow', precision: 2 }),
  inst({ id: 'PT-3510', name: 'Flare Header Pressure', assetId: 'FL-3510', areaId: 'AR-FL', unit: 'psig', value: 0.31, nominal: 0.31, jitter: 0.04, hi: 0.9, hiHi: 1.2, kind: 'pressure', precision: 2 }),
  inst({ id: 'LT-3510', name: 'Flare Gas Hood Filling Level', assetId: 'FL-3510', areaId: 'AR-FL', unit: '%', value: 43.04, nominal: 44, jitter: 3.6, hi: 60, kind: 'level', precision: 2 }),
  inst({ id: 'AT-3508', name: 'Flare Inlet CH₄', assetId: 'AN-3508', areaId: 'AR-FL', unit: '%', value: 0, nominal: 0, jitter: 0, loLo: 25, lo: 40, kind: 'analysis', precision: 2 }),
  inst({ id: 'AT-3509', name: 'Flare Inlet H₂S', assetId: 'AN-3508', areaId: 'AR-FL', unit: 'ppm', value: 0, nominal: 0, jitter: 0, hi: 900, kind: 'analysis', precision: 0 }),
  inst({ id: 'YT-3510', name: 'Flare Operating Hours', assetId: 'FL-3510', areaId: 'AR-FL', unit: 'hrs', value: 14.0, nominal: 14, jitter: 0, kind: 'runtime', precision: 2 }),

  /* ------------ Gas upgrade ------------ */
  inst({ id: 'FT-5501', name: 'Upgrading Feed Gas Flow', assetId: 'MEM-5510', areaId: 'AR-GU', unit: 'scfm', value: 1148, nominal: 1150, jitter: 22, lo: 700, loLo: 520, kind: 'flow', precision: 0 }),
  inst({ id: 'PT-5501', name: 'Membrane Feed Pressure', assetId: 'MEM-5510', areaId: 'AR-GU', unit: 'psig', value: 218, nominal: 218, jitter: 4, lo: 180, hi: 245, hiHi: 260, kind: 'pressure', precision: 0 }),
  inst({ id: 'TT-5501', name: 'Membrane Feed Temperature', assetId: 'MEM-5510', areaId: 'AR-GU', unit: '°F', value: 104.2, nominal: 104, jitter: 1.5, lo: 88, hi: 122, kind: 'temperature', precision: 1 }),
  inst({ id: 'AT-5510', name: 'Product Gas CH₄ Concentration', assetId: 'AN-5510', areaId: 'AR-GU', unit: '%', value: 96.8, nominal: 97.4, jitter: 0.25, drift: -0.62, loLo: 95.0, lo: 96.5, kind: 'analysis', precision: 2 }),
  inst({ id: 'AT-5511', name: 'Tail Gas CH₄ Slip', assetId: 'AN-5510', areaId: 'AR-GU', unit: '%', value: 1.42, nominal: 1.2, jitter: 0.1, drift: 0.26, hi: 1.6, hiHi: 2.2, kind: 'analysis', precision: 2 }),
  inst({ id: 'PT-5533', name: 'Stage 3 Permeate Differential Pressure', assetId: 'MEM-5510', areaId: 'AR-GU', unit: 'psig', value: 63.5, nominal: 55, jitter: 1.6, drift: 7.4, hi: 62, hiHi: 72, kind: 'pressure', precision: 1 }),
  inst({ id: 'ZT-5530', name: 'Stage 3 Permeate Valve Position', assetId: 'XV-5530', areaId: 'AR-GU', unit: '%', value: 0, nominal: 0, jitter: 0, kind: 'position', precision: 0 }),
  inst({ id: 'CT-5505', name: 'Feed Compressor Motor Current', assetId: 'CMP-5505', areaId: 'AR-GU', unit: 'A', value: 188, nominal: 186, jitter: 5, hi: 224, hiHi: 245, kind: 'current', precision: 0 }),

  /* ------------ Dehydration ------------ */
  inst({ id: 'AT-6310', name: 'Dehydration Outlet Dew Point', assetId: 'AN-6310', areaId: 'AR-GD', unit: '°F dp', value: -21.4, nominal: -34, jitter: 1.2, drift: 12.8, hi: -25, hiHi: -15, kind: 'dewpoint', precision: 1 }),
  inst({ id: 'TT-6301', name: 'Tower 1 Bed Temperature', assetId: 'DRY-6301', areaId: 'AR-GD', unit: '°F', value: 138.4, nominal: 118, jitter: 2.1, drift: 19.5, hi: 132, hiHi: 150, kind: 'temperature', precision: 1 }),
  inst({ id: 'TT-6302', name: 'Tower 2 Bed Temperature', assetId: 'DRY-6302', areaId: 'AR-GD', unit: '°F', value: 96.2, nominal: 96, jitter: 1.6, hi: 132, kind: 'temperature', precision: 1 }),
  inst({ id: 'TT-6305', name: 'Regeneration Heater Outlet Temperature', assetId: 'SKD-6305', areaId: 'AR-GD', unit: '°F', value: 402, nominal: 448, jitter: 6, drift: -45, loLo: 380, lo: 420, hi: 520, kind: 'temperature', precision: 0 }),
  inst({ id: 'PT-6301', name: 'Tower 1 Operating Pressure', assetId: 'DRY-6301', areaId: 'AR-GD', unit: 'psig', value: 211, nominal: 212, jitter: 3, lo: 180, hi: 250, kind: 'pressure', precision: 0 }),
  inst({ id: 'FT-6310', name: 'Dry Gas Outlet Flow', assetId: 'DRY-6301', areaId: 'AR-GD', unit: 'scfm', value: 806, nominal: 810, jitter: 14, lo: 500, kind: 'flow', precision: 0 }),
  inst({ id: 'YT-6305', name: 'Regen Cycles Since Service', assetId: 'SKD-6305', areaId: 'AR-GD', unit: 'hrs', value: 1284, nominal: 1284, jitter: 0, kind: 'runtime', precision: 0 }),

  /* ------------ Compressor ------------ */
  inst({ id: 'PT-8101', name: 'Compressor Suction Pressure', assetId: 'CMP-8102', areaId: 'AR-CP', unit: 'psig', value: 206, nominal: 208, jitter: 3.5, lo: 175, loLo: 160, hi: 240, kind: 'pressure', precision: 0 }),
  inst({ id: 'PT-8110', name: 'Compressor Discharge Pressure', assetId: 'CMP-8102', areaId: 'AR-CP', unit: 'psig', value: 742, nominal: 745, jitter: 8, lo: 620, hi: 810, hiHi: 860, kind: 'pressure', precision: 0 }),
  inst({ id: 'CT-8120', name: 'Compressor Motor Current Draw', assetId: 'CMP-8102', areaId: 'AR-CP', unit: 'A', value: 214, nominal: 262, jitter: 6, drift: -47, loLo: 190, lo: 225, hi: 320, hiHi: 348, kind: 'current', precision: 0 }),
  inst({ id: 'TT-8130', name: 'Aftercooler Discharge Temperature', assetId: 'HX-8130', areaId: 'AR-CP', unit: '°F', value: 118.4, nominal: 117, jitter: 2.4, hi: 145, hiHi: 160, kind: 'temperature', precision: 1 }),
  inst({ id: 'PT-8140', name: 'Lube Oil Pressure', assetId: 'SKD-8140', areaId: 'AR-CP', unit: 'psig', value: 52.1, nominal: 53, jitter: 1.4, lo: 42, loLo: 36, kind: 'pressure', precision: 1 }),
  inst({ id: 'FT-8150', name: 'Injection Header Flow', assetId: 'CMP-8102', areaId: 'AR-CP', unit: 'scfm', value: 782, nominal: 790, jitter: 12, lo: 450, kind: 'flow', precision: 0 }),

  /* ------------ Chromatographs ------------ */
  inst({ id: 'AT-7201', name: 'Custody Transfer CH₄ Concentration', assetId: 'AN-7201', areaId: 'AR-CH', unit: '%', value: 96.9, nominal: 97.3, jitter: 0.2, drift: -0.44, loLo: 95.0, lo: 96.5, kind: 'analysis', precision: 2 }),
  inst({ id: 'AT-7202', name: 'Custody Transfer CO₂ Concentration', assetId: 'AN-7201', areaId: 'AR-CH', unit: '%', value: 1.84, nominal: 1.6, jitter: 0.1, drift: 0.23, hi: 2.0, hiHi: 3.0, kind: 'analysis', precision: 2 }),
  inst({ id: 'AT-7203', name: 'Custody Transfer Heating Value', assetId: 'AN-7201', areaId: 'AR-CH', unit: 'mmBtu/hr', value: 0.982, nominal: 0.986, jitter: 0.004, lo: 0.967, kind: 'analysis', precision: 3 }),
  inst({ id: 'AT-7210', name: 'Process GC Sample O₂', assetId: 'AN-7202', areaId: 'AR-CH', unit: '%', value: 0.18, nominal: 0.17, jitter: 0.03, hi: 0.4, hiHi: 0.6, kind: 'analysis', precision: 2 }),

  /* ------------ Truck loading ------------ */
  inst({ id: 'PT-9110', name: 'Bay 1 Loading Pressure', assetId: 'BAY-9101', areaId: 'AR-TL', unit: 'psig', value: 3180, nominal: 3200, jitter: 60, hi: 3600, hiHi: 3750, kind: 'pressure', precision: 0 }),
  inst({ id: 'FT-9110', name: 'Bay 1 Loading Flow', assetId: 'BAY-9101', areaId: 'AR-TL', unit: 'scfm', value: 604, nominal: 610, jitter: 22, kind: 'flow', precision: 0 }),
  inst({ id: 'TT-9110', name: 'Bay 1 Loading Gas Temperature', assetId: 'BAY-9101', areaId: 'AR-TL', unit: '°F', value: 88.6, nominal: 88, jitter: 2.0, hi: 120, kind: 'temperature', precision: 1 }),
  inst({ id: 'PT-9120', name: 'Bay 2 Loading Pressure', assetId: 'BAY-9102', areaId: 'AR-TL', unit: 'psig', value: 0, nominal: 0, jitter: 0, kind: 'pressure', precision: 0 }),
]

const BY_ID = new Map(INSTRUMENTS.map((i) => [i.id, i]))
export const instrumentById = (id: string) => BY_ID.get(id)
export const instrumentsForAsset = (assetId: string) => INSTRUMENTS.filter((i) => i.assetId === assetId)
export const instrumentsInArea = (areaId: string) => INSTRUMENTS.filter((i) => i.areaId === areaId)
