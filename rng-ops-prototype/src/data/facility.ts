import type { Area, Facility } from '@/types'

export const FACILITY: Facility = {
  name: 'Prairie Horizon RNG',
  operator: 'Northline Renewables (fictional)',
  location: 'Sector 4 · Prairie Horizon Dairy Complex',
  commissioned: '2023-04',
  designCapacity: '1.15 MMSCFD pipeline-quality RNG',
}

/**
 * Demo clock. Everything in the seed data is expressed relative to this instant
 * so the scenario reads identically on every load.
 */
export const DEMO_NOW = new Date('2026-08-21T12:52:00-05:00')

export const AREAS: Area[] = [
  {
    id: 'AR-MH', name: 'Manure Handling', short: 'Manure Hdlg', slug: 'manure-handling', flowIndex: 0,
    blurb: 'Day tank, transfer pump and routing valves feeding the digesters or the lagoon.',
    kpis: [
      { label: 'Day Tank Level', instrumentId: 'LT-1105' },
      { label: 'Transfer Flow', instrumentId: 'FT-1111' },
      { label: 'Feed vs. Plan', value: '-18,240', unit: 'gal' },
    ],
    anchor3d: [-44, 3, 12],
  },
  {
    id: 'AR-MM', name: 'Manure Manifold', short: 'Manifold', slug: 'manure-manifold', flowIndex: 1,
    blurb: 'Distribution manifold routing substrate between the pit, both digesters and the lagoon.',
    kpis: [
      { label: 'Manifold Pressure', instrumentId: 'PT-1112' },
      { label: 'Pump PMP-1102 Mode', value: 'Ext. Block', unit: '' },
      { label: 'Ways Open', value: '0 / 8', unit: '' },
    ],
    anchor3d: [-32, 2, 8],
  },
  {
    id: 'AR-DG1', name: 'Digester 1', short: 'DG-1', slug: 'digester-1', flowIndex: 2,
    blurb: 'Primary mesophilic digester DG-2110 with roof blowers, agitators and heating loop.',
    kpis: [
      { label: 'Gas Hood Temp', instrumentId: 'TT-2104' },
      { label: 'Fill Level', instrumentId: 'LT-2101' },
      { label: 'Biogas Out', instrumentId: 'FT-2120' },
    ],
    anchor3d: [-16, 5, 0],
  },
  {
    id: 'AR-DG2', name: 'Digester 2', short: 'DG-2', slug: 'digester-2', flowIndex: 2,
    blurb: 'Secondary digester DG-2210, sharing the heating manifold and gas header with DG-2110.',
    kpis: [
      { label: 'Gas Hood Temp', instrumentId: 'TT-2204' },
      { label: 'Fill Level', instrumentId: 'LT-2201' },
      { label: 'Biogas Out', instrumentId: 'FT-2220' },
    ],
    anchor3d: [10, 5, 0],
  },
  {
    id: 'AR-FL', name: 'Flare', short: 'Flare', slug: 'flare', flowIndex: 3,
    blurb: 'Enclosed ground flare FL-3510 handling off-spec and surplus biogas.',
    kpis: [
      { label: 'Flame Status', instrumentId: 'XI-3502' },
      { label: 'Flare Flow', instrumentId: 'FT-3510' },
      { label: 'Gas Hood Level', instrumentId: 'LT-3510' },
    ],
    anchor3d: [-16, 8, -30],
  },
  {
    id: 'AR-GU', name: 'Gas Upgrade', short: 'Upgrade', slug: 'gas-upgrade', flowIndex: 4,
    blurb: 'Three-stage membrane upgrading skid separating CH₄ from CO₂ and tail gas.',
    kpis: [
      { label: 'Product CH₄', instrumentId: 'AT-5510' },
      { label: 'Feed Flow', instrumentId: 'FT-5501' },
      { label: 'Stage 3 ΔP', instrumentId: 'PT-5533' },
    ],
    anchor3d: [30, 3, -12],
  },
  {
    id: 'AR-GD', name: 'Gas Dehydration', short: 'Dehy', slug: 'gas-dehydration', flowIndex: 5,
    blurb: 'Twin desiccant towers with a regeneration package holding pipeline dew point.',
    kpis: [
      { label: 'Outlet Dew Point', instrumentId: 'AT-6310' },
      { label: 'Tower 1 Bed Temp', instrumentId: 'TT-6301' },
      { label: 'Regen Heater', instrumentId: 'TT-6305' },
    ],
    anchor3d: [43, 4, 4],
  },
  {
    id: 'AR-CP', name: 'Compressor', short: 'Compressor', slug: 'compressor', flowIndex: 6,
    blurb: 'Four-stage reciprocating compressor CMP-8102 delivering to the injection header.',
    kpis: [
      { label: 'Discharge Press', instrumentId: 'PT-8110' },
      { label: 'Motor Current', instrumentId: 'CT-8120' },
      { label: 'Suction Press', instrumentId: 'PT-8101' },
    ],
    anchor3d: [42, 3, 22],
  },
  {
    id: 'AR-CH', name: 'Chromatographs', short: 'Chroma', slug: 'chromatographs', flowIndex: 7,
    blurb: 'Custody-transfer and process gas chromatographs with sample conditioning.',
    kpis: [
      { label: 'Custody CH₄', instrumentId: 'AT-7201' },
      { label: 'Heating Value', instrumentId: 'AT-7203' },
      { label: 'Last Cycle', value: '4.2', unit: 'min' },
    ],
    anchor3d: [28, 2, 28],
  },
  {
    id: 'AR-TL', name: 'Truck Loading', short: 'Truck Load', slug: 'truck-loading', flowIndex: 8,
    blurb: 'Two-bay virtual pipeline loading rack with sequence permissives and totalisers.',
    kpis: [
      { label: 'Bay 1 State', value: 'Loading', unit: '' },
      { label: 'Bay 1 Pressure', instrumentId: 'PT-9110' },
      { label: 'Loaded Today', value: '41,880', unit: 'scf' },
    ],
    anchor3d: [4, 3, 38],
  },
  {
    id: 'AR-UT', name: 'Utilities', short: 'Utilities', slug: 'utilities', flowIndex: 9,
    blurb: 'Boiler container, heating manifold, instrument air and site electrical distribution.',
    kpis: [
      { label: 'Boiler Supply', instrumentId: 'TT-4310' },
      { label: 'Heating Return', instrumentId: 'TT-4313' },
      { label: 'Instrument Air', instrumentId: 'PT-4350' },
    ],
    anchor3d: [-9, 2, 15],
  },
]

export const areaById = (id: string) => AREAS.find((a) => a.id === id)
export const areaBySlug = (slug: string) => AREAS.find((a) => a.slug === slug)
