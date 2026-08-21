import type { PlantEvent } from '@/types'

/** Fictional event / history stream, newest first. */
export const EVENTS: PlantEvent[] = [
  { id: 'EV-101', at: '2026-08-21T12:41:08-05:00', areaId: 'AR-UT', assetId: 'CNT-4101', alarmId: 'ALM-0001', kind: 'alarm-raised', severity: 'critical', text: 'SD-4110 Technical Container A smoke detector went active.' },
  { id: 'EV-100', at: '2026-08-21T12:38:44-05:00', areaId: 'AR-UT', assetId: 'FAN-4110', alarmId: 'ALM-0002', kind: 'alarm-raised', severity: 'high', text: 'XI-4111 ventilation fan failed to prove run feedback.' },
  { id: 'EV-099', at: '2026-08-21T12:37:50-05:00', areaId: 'AR-UT', assetId: 'FAN-4110', kind: 'state-change', text: 'FAN-4110 commanded to run by container temperature logic.' },
  { id: 'EV-098', at: '2026-08-21T12:33:02-05:00', areaId: 'AR-UT', assetId: 'CNT-4101', alarmId: 'ALM-0003', kind: 'alarm-ack', actor: 'r.olander', text: 'TT-4120 container ambient high acknowledged.' },
  { id: 'EV-097', at: '2026-08-21T12:31:37-05:00', areaId: 'AR-DG1', assetId: 'PMP-1103', alarmId: 'ALM-0005', kind: 'alarm-raised', severity: 'low', text: 'CT-1103 recirculation pump A current entered the high approach band.' },
  { id: 'EV-096', at: '2026-08-21T12:26:19-05:00', areaId: 'AR-UT', assetId: 'CNT-4101', alarmId: 'ALM-0003', kind: 'alarm-raised', severity: 'medium', text: 'TT-4120 Technical Container A ambient temperature above high limit.' },
  { id: 'EV-095', at: '2026-08-21T12:12:05-05:00', areaId: 'AR-DG1', assetId: 'DG-2110', alarmId: 'ALM-0006', kind: 'alarm-raised', severity: 'high', text: 'TT-2104 Digester 1 gas hood average temperature fell below low limit.' },
  { id: 'EV-094', at: '2026-08-21T11:58:31-05:00', areaId: 'AR-MH', assetId: 'TK-1109', alarmId: 'ALM-0027', kind: 'alarm-raised', severity: 'low', text: 'LT-1105 day tank level entered the high advisory band.' },
  { id: 'EV-093', at: '2026-08-21T11:44:10-05:00', areaId: 'AR-DG1', assetId: 'PMP-1103', alarmId: 'ALM-0004', kind: 'alarm-ack', actor: 'h.velasquez', text: 'TT-2102 recirculation line high deviation acknowledged.' },
  { id: 'EV-092', at: '2026-08-21T11:20:51-05:00', areaId: 'AR-DG1', assetId: 'PMP-1103', alarmId: 'ALM-0004', kind: 'alarm-raised', severity: 'medium', text: 'TT-2102 Digester 1 recirculation line temperature above high limit.' },
  { id: 'EV-091', at: '2026-08-21T10:40:00-05:00', areaId: 'AR-DG1', assetId: 'DG-2110', kind: 'operator-note', actor: 'h.velasquez', text: 'Noted hood temp drifting down through the morning. Watching the heating loop.' },
  { id: 'EV-090', at: '2026-08-21T10:12:48-05:00', areaId: 'AR-CH', assetId: 'AN-7201', alarmId: 'ALM-0026', kind: 'alarm-raised', severity: 'medium', text: 'AT-7202 custody transfer CO₂ entered the high approach band.' },
  { id: 'EV-089', at: '2026-08-21T10:05:12-05:00', areaId: 'AR-GU', assetId: 'AN-5510', alarmId: 'ALM-0023', kind: 'alarm-raised', severity: 'high', text: 'AT-5510 product gas CH₄ fell into the low approach band.' },
  { id: 'EV-088', at: '2026-08-21T09:52:41-05:00', areaId: 'AR-GD', assetId: 'AN-6310', alarmId: 'ALM-0010', kind: 'alarm-ack', actor: 'r.olander', text: 'AT-6310 outlet dew point high acknowledged.' },
  { id: 'EV-087', at: '2026-08-21T09:47:26-05:00', areaId: 'AR-GD', assetId: 'AN-6310', alarmId: 'ALM-0010', kind: 'alarm-raised', severity: 'high', text: 'AT-6310 dehydration outlet dew point above high limit.' },
  { id: 'EV-086', at: '2026-08-21T09:41:55-05:00', areaId: 'AR-GU', assetId: 'AN-5510', alarmId: 'ALM-0024', kind: 'alarm-ack', actor: 'r.olander', text: 'AT-5511 tail gas methane slip acknowledged.' },
  { id: 'EV-085', at: '2026-08-21T09:30:02-05:00', areaId: 'AR-GU', assetId: 'AN-5510', alarmId: 'ALM-0024', kind: 'alarm-raised', severity: 'low', text: 'AT-5511 tail gas methane slip entered the high approach band.' },
  { id: 'EV-084', at: '2026-08-21T09:00:00-05:00', areaId: 'AR-MH', assetId: 'PMP-1101', alarmId: 'ALM-0028', kind: 'alarm-raised', severity: 'advisory', text: 'Daily feeding fell behind plan by more than 15,000 gal.' },
  { id: 'EV-083', at: '2026-08-21T08:02:33-05:00', areaId: 'AR-GD', assetId: 'DRY-6301', alarmId: 'ALM-0012', kind: 'alarm-raised', severity: 'medium', text: 'TT-6301 tower 1 bed temperature above high limit after changeover.' },
  { id: 'EV-082', at: '2026-08-21T07:15:00-05:00', areaId: 'AR-GD', assetId: 'DRY-6301', kind: 'batch', text: 'Dryer changeover sequence completed — Tower 1 to service, Tower 2 to regeneration.' },
  { id: 'EV-081', at: '2026-08-21T06:48:21-05:00', areaId: 'AR-CP', assetId: 'CMP-8102', alarmId: 'ALM-0020', kind: 'alarm-ack', actor: 'h.velasquez', text: 'CT-8120 compressor current draw low acknowledged.' },
  { id: 'EV-080', at: '2026-08-21T06:30:15-05:00', areaId: 'AR-GD', assetId: 'SKD-6305', alarmId: 'ALM-0011', kind: 'alarm-ack', actor: 'j.marchetti', text: 'TT-6305 regeneration heater outlet low acknowledged.' },
  { id: 'EV-079', at: '2026-08-21T06:14:02-05:00', areaId: 'AR-GD', assetId: 'SKD-6305', alarmId: 'ALM-0011', kind: 'alarm-raised', severity: 'high', text: 'TT-6305 regeneration heater outlet temperature below low limit.' },
  { id: 'EV-078', at: '2026-08-21T05:41:02-05:00', areaId: 'AR-UT', assetId: 'SKD-4350', alarmId: 'ALM-0030', kind: 'alarm-cleared', text: 'PT-4350 instrument air header pressure returned to normal.' },
  { id: 'EV-077', at: '2026-08-21T05:12:44-05:00', areaId: 'AR-UT', assetId: 'SKD-4350', alarmId: 'ALM-0030', kind: 'alarm-raised', severity: 'low', text: 'PT-4350 instrument air header pressure dipped below low limit.' },
  { id: 'EV-076', at: '2026-08-21T04:00:00-05:00', areaId: 'AR-TL', assetId: 'BAY-9101', kind: 'batch', text: 'Loading Bay 1 sequence started — trailer T-4471, target 118,000 scf.' },
  { id: 'EV-075', at: '2026-08-20T16:00:15-05:00', areaId: 'AR-CP', assetId: 'CMP-8102', alarmId: 'ALM-0020', kind: 'alarm-raised', severity: 'critical', text: 'CT-8120 injection compressor motor current fell below the load band.' },
  { id: 'EV-074', at: '2026-08-20T14:22:00-05:00', areaId: 'AR-CP', assetId: 'CMP-8102', kind: 'maintenance', actor: 'j.marchetti', text: 'Quarterly lube oil sample drawn from SKD-8140. Results pending.' },
  { id: 'EV-073', at: '2026-08-19T22:10:44-05:00', areaId: 'AR-GU', assetId: 'MEM-5510', alarmId: 'ALM-0022', kind: 'alarm-raised', severity: 'medium', text: 'PT-5533 membrane stage 3 differential pressure above high limit.' },
  { id: 'EV-072', at: '2026-08-18T06:10:30-05:00', areaId: 'AR-DG1', assetId: 'AG-2103', alarmId: 'ALM-0025', kind: 'alarm-ack', actor: 'j.marchetti', text: 'AG-2103 agitator drive fault acknowledged; unit left out of service.' },
  { id: 'EV-071', at: '2026-08-18T04:22:09-05:00', areaId: 'AR-DG1', assetId: 'AG-2103', alarmId: 'ALM-0025', kind: 'alarm-raised', severity: 'medium', text: 'AG-2103 agitator 3 drive reported a fault code.' },
  { id: 'EV-070', at: '2026-08-13T08:45:17-05:00', areaId: 'AR-GU', assetId: 'XV-5530', alarmId: 'ALM-0021', kind: 'alarm-ack', actor: 'j.marchetti', text: 'XV-5530 stage 3 permeate valve position fault acknowledged.' },
  { id: 'EV-069', at: '2026-08-13T08:44:22-05:00', areaId: 'AR-GU', assetId: 'XV-5530', alarmId: 'ALM-0021', kind: 'alarm-raised', severity: 'critical', text: 'XV-5530 stage 3 permeate three-way valve position feedback disagreed with command.' },
  { id: 'EV-068', at: '2026-08-06T06:02:10-05:00', areaId: 'AR-FL', assetId: 'AN-3508', alarmId: 'ALM-0029', kind: 'alarm-ack', actor: 'h.velasquez', text: 'AT-3508 flare inlet CH₄ low low acknowledged — expected with flare off.' },
  { id: 'EV-067', at: '2026-08-05T20:56:01-05:00', areaId: 'AR-FL', assetId: 'AN-3508', alarmId: 'ALM-0029', kind: 'alarm-raised', severity: 'advisory', text: 'AT-3508 flare inlet CH₄ below low low limit.' },
]

export const eventsForArea = (areaId: string) => EVENTS.filter((e) => e.areaId === areaId)
export const eventsForAsset = (assetId: string) => EVENTS.filter((e) => e.assetId === assetId)
export const eventsForAlarm = (alarmId: string) => EVENTS.filter((e) => e.alarmId === alarmId)
