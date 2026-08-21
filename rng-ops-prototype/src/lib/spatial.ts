import { NODES, nodeById } from '@/data/layout3d'
import { assetById } from '@/data/assets'

/**
 * "What else is physically near this?" — answered from the 3D site plan,
 * which is the only place the prototype knows about real-world position.
 */
export function nearbyAssets(assetId: string, radius = 16, limit = 6) {
  const origin = nodeById(assetId)
  if (!origin) return []
  const [ox, , oz] = origin.position
  return NODES
    .filter((n) => n.id !== assetId)
    .map((n) => ({ node: n, d: Math.hypot(n.position[0] - ox, n.position[2] - oz) }))
    .filter((x) => x.d <= radius)
    .sort((a, b) => a.d - b.d)
    .slice(0, limit)
    .map((x) => ({ ...x, asset: assetById(x.node.id), distance: Math.round(x.d) }))
}
