import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html, OrbitControls, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import { NODES, PIPES, ZONES, nodeById, type Node3D } from '@/data/layout3d'
import { areaById } from '@/data/facility'
import { alarmsForAsset, isActive } from '@/data/alarms'
import { assetHealth, SEVERITY_RANK } from '@/lib/health'
import { useAppStore } from '@/store/useAppStore'
import type { HealthState } from '@/types'

/* ------------------------------------------------------------------ *
 *  Digital twin.
 *
 *  Simplified block geometry on the real site grid. The point is not
 *  photorealism — it is answering "where is that alarm, and what is
 *  standing next to it?" faster than a plot plan can.
 *
 *  three.js needs literal colours, so the scene keeps its own copy of
 *  the state ramp rather than reading the CSS custom properties.
 * ------------------------------------------------------------------ */

const HEALTH_HEX: Record<HealthState, string> = {
  normal: '#8695a8', advisory: '#5aa9e6', warning: '#eab308',
  alarm: '#f97316', critical: '#ef4444', offline: '#64748b',
}

const PIPE_HEX = { gas: '#eab308', slurry: '#4d9d6a', hot: '#ef4444', cold: '#60a5fa' } as const

const AREA_HEX = [
  '#38bdf8', '#22d3ee', '#34d399', '#a3e635', '#fbbf24',
  '#fb923c', '#f472b6', '#c084fc', '#818cf8', '#2dd4bf', '#94a3b8',
]

/* ---------------- geometry ---------------- */

function NodeMesh({ node, dimmed }: { node: Node3D; dimmed: boolean }) {
  const openAsset = useAppStore((s) => s.openAsset)
  const locateAssetId = useAppStore((s) => s.locateAssetId)
  const [hovered, setHovered] = useState(false)
  const ref = useRef<THREE.Group>(null)

  const health = assetHealth(node.id)
  const alarms = alarmsForAsset(node.id).filter(isActive)
  const worst = alarms.reduce((w, a) => Math.max(w, SEVERITY_RANK[a.severity]), 0)
  const highlighted = locateAssetId === node.id
  // Tint the steel toward the state colour rather than repainting the whole
  // vessel — a 10 m digester rendered in solid red reads as decoration, not data.
  const stateHex = HEALTH_HEX[health]
  const color = useMemo(() => {
    const base = new THREE.Color(HEALTH_HEX.normal)
    return health === 'normal' ? base : base.lerp(new THREE.Color(stateHex), 0.42)
  }, [health, stateHex])
  const emissive = health === 'normal' ? '#000000' : stateHex
  const emissiveIntensity = health === 'normal' ? 0 : highlighted ? 0.5 : 0.18

  useFrame((state) => {
    if (!ref.current) return
    if (highlighted) {
      const t = state.clock.elapsedTime
      ref.current.position.y = Math.sin(t * 2.2) * 0.18
    } else if (ref.current.position.y !== 0) {
      ref.current.position.y = 0
    }
  })

  const [x, baseY, z] = node.position
  const opacity = dimmed ? 0.16 : 1

  const mat = (
    <meshStandardMaterial
      color={color} emissive={emissive} emissiveIntensity={emissiveIntensity}
      roughness={0.55} metalness={0.28} transparent={dimmed} opacity={opacity}
    />
  )

  /** Status band at the base — where the state colour is allowed to be loud. */
  const band = (radius: number) => health === 'normal' || dimmed ? null : (
    <mesh position={[0, 0.55, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <torusGeometry args={[radius + 0.08, 0.16, 8, 48]} />
      <meshBasicMaterial color={stateHex} transparent opacity={0.9} />
    </mesh>
  )

  let geom: React.ReactNode = null
  if (node.shape === 'dome-tank') {
    const [r, h] = node.size as [number, number]
    geom = (
      <>
        <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[r, r, h, 40]} />{mat}
        </mesh>
        {/* gas hood membrane — a shallow dome, not a hemisphere */}
        <mesh position={[0, h, 0]} scale={[1, 0.46, 1]} castShadow>
          <sphereGeometry args={[r, 40, 18, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial
            color={health === 'normal' ? '#9fb0c4' : stateHex} emissive={emissive}
            emissiveIntensity={emissiveIntensity * 1.4} roughness={0.38} metalness={0.15}
            transparent opacity={dimmed ? 0.12 : 0.78}
          />
        </mesh>
        {band(r)}
        {/* shell ribs make the scale readable */}
        {[0.3, 0.62].map((f) => (
          <mesh key={f} position={[0, h * f, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <torusGeometry args={[r + 0.06, 0.09, 8, 44]} />
            <meshStandardMaterial color="#5c6a7d" roughness={0.8} transparent={dimmed} opacity={opacity} />
          </mesh>
        ))}
      </>
    )
  } else if (node.shape === 'cylinder') {
    const [r, h] = node.size as [number, number]
    geom = (
      <>
        <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[r, r, h, 28]} />{mat}
        </mesh>
        {band(r)}
      </>
    )
  } else if (node.shape === 'stack') {
    const [r, h] = node.size as [number, number]
    geom = (
      <>
        <mesh position={[0, h / 2, 0]} castShadow>
          <cylinderGeometry args={[r * 0.8, r, h, 24]} />{mat}
        </mesh>
        <mesh position={[0, h + 0.4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[r * 0.82, 0.16, 8, 24]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.7} />
        </mesh>
      </>
    )
  } else if (node.shape === 'canopy') {
    const [w, h, d] = node.size as [number, number, number]
    geom = (
      <>
        <mesh position={[0, h, 0]} castShadow>
          <boxGeometry args={[w, 0.55, d]} />
          <meshStandardMaterial color={color} emissive={emissive} emissiveIntensity={emissiveIntensity}
            roughness={0.55} metalness={0.28} transparent opacity={dimmed ? 0.12 : 0.42} />
        </mesh>
        {[[-w / 2 + 0.7, d / 2 - 0.7], [w / 2 - 0.7, d / 2 - 0.7], [-w / 2 + 0.7, -d / 2 + 0.7], [w / 2 - 0.7, -d / 2 + 0.7]].map(([px, pz], i) => (
          <mesh key={i} position={[px, h / 2, pz]} castShadow>
            <boxGeometry args={[0.45, h, 0.45]} />
            <meshStandardMaterial color="#6c7889" roughness={0.75} transparent={dimmed} opacity={opacity} />
          </mesh>
        ))}
        {/* tube trailer under the canopy */}
        <mesh position={[0.8, 1.9, 0]} castShadow>
          <boxGeometry args={[w * 0.62, 2.6, d * 0.44]} />
          <meshStandardMaterial color="#8f9dae" roughness={0.6} metalness={0.3} transparent={dimmed} opacity={opacity} />
        </mesh>
        <mesh position={[-w * 0.4, 1.5, 0]} castShadow>
          <boxGeometry args={[w * 0.16, 1.9, d * 0.36]} />
          <meshStandardMaterial color="#5c6a7d" roughness={0.7} transparent={dimmed} opacity={opacity} />
        </mesh>
        {/* loading post */}
        <mesh position={[w / 2 - 1.6, 1.2, -d / 2 + 1.4]} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 2.4, 10]} />
          <meshStandardMaterial color="#eab308" roughness={0.6} transparent={dimmed} opacity={opacity} />
        </mesh>
      </>
    )
  } else if (node.shape === 'skid') {
    const [w, h, d] = node.size as [number, number, number]
    geom = (
      <>
        <mesh position={[0, 0.12, 0]} receiveShadow>
          <boxGeometry args={[w + 0.5, 0.24, d + 0.5]} />
          <meshStandardMaterial color="#4a5666" roughness={0.9} transparent={dimmed} opacity={opacity} />
        </mesh>
        <mesh position={[0, h / 2 + 0.24, 0]} castShadow receiveShadow>
          <boxGeometry args={[w, h, d]} />{mat}
        </mesh>
      </>
    )
  } else {
    const [w, h, d] = node.size as [number, number, number]
    geom = (
      <>
        <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[w, h, d]} />{mat}
        </mesh>
        {band(Math.max(w, d) * 0.62)}
      </>
    )
  }

  const height = node.shape === 'dome-tank' || node.shape === 'stack' || node.shape === 'cylinder'
    ? (node.size as [number, number])[1]
    : (node.size as [number, number, number])[1]

  return (
    <group position={[x, baseY, z]} rotation={[0, node.rotationY ?? 0, 0]}>
      <group
        ref={ref}
        onClick={(e) => { e.stopPropagation(); openAsset(node.id) }}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer' }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto' }}
      >
        {geom}
      </group>

      {/* locate marker — always drawn, even for a healthy asset */}
      {highlighted && (
        <mesh position={[0, 0.06 - baseY, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[
            (node.shape === 'dome-tank' || node.shape === 'cylinder' || node.shape === 'stack'
              ? (node.size as [number, number])[0] : Math.max((node.size as [number, number, number])[0],
                (node.size as [number, number, number])[2]) * 0.62) + 1.6,
            (node.shape === 'dome-tank' || node.shape === 'cylinder' || node.shape === 'stack'
              ? (node.size as [number, number])[0] : Math.max((node.size as [number, number, number])[0],
                (node.size as [number, number, number])[2]) * 0.62) + 2.4,
            56,
          ]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.75} side={THREE.DoubleSide} />
        </mesh>
      )}

      {/* alarm beacon */}
      {alarms.length > 0 && !dimmed && (
        <Beacon y={height + (node.shape === 'dome-tank' ? (node.size as [number, number])[0] * 0.46 + 1.2 : 1.6)}
          color={worst >= 5 ? HEALTH_HEX.critical : worst >= 4 ? HEALTH_HEX.alarm : HEALTH_HEX.warning}
          urgent={worst >= 5} />
      )}

      {(node.major || hovered || highlighted) && !dimmed && (
        <Html position={[0, height + (node.shape === 'dome-tank' ? (node.size as [number, number])[0] * 0.46 + 2.6 : 2.6), 0]}
          center distanceFactor={62} zIndexRange={[20, 0]} occlude={false}>
          <div
            className="pointer-events-none rounded-md border px-2 py-1 text-[11px] font-medium whitespace-nowrap backdrop-blur"
            style={{
              background: 'color-mix(in oklab, var(--surface) 88%, transparent)',
              borderColor: health === 'normal' ? 'var(--line)' : HEALTH_HEX[health],
              color: 'var(--text)',
              boxShadow: '0 4px 14px rgb(0 0 0 / 0.35)',
            }}
          >
            {node.label}
            {alarms.length > 0 && (
              <span className="ml-1.5 rounded-full px-1.5 py-px text-[10px] font-bold"
                style={{ background: HEALTH_HEX[health], color: '#0b1220' }}>
                {alarms.length}
              </span>
            )}
          </div>
        </Html>
      )}
    </group>
  )
}

function Beacon({ y, color, urgent }: { y: number; color: string; urgent: boolean }) {
  const ref = useRef<THREE.Mesh>(null)
  const halo = useRef<THREE.Mesh>(null)
  useFrame((s) => {
    const t = s.clock.elapsedTime
    const pulse = (Math.sin(t * (urgent ? 4 : 2)) + 1) / 2
    if (ref.current) {
      const m = ref.current.material as THREE.MeshBasicMaterial
      m.opacity = 0.5 + pulse * 0.5
    }
    if (halo.current) {
      const k = 1 + pulse * 1.6
      halo.current.scale.setScalar(k)
      const m = halo.current.material as THREE.MeshBasicMaterial
      m.opacity = 0.32 * (1 - pulse)
    }
  })
  return (
    <group position={[0, y, 0]}>
      <mesh ref={ref}>
        <sphereGeometry args={[0.55, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.9} />
      </mesh>
      <mesh ref={halo}>
        <sphereGeometry args={[0.55, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.3} />
      </mesh>
      <mesh position={[0, -y / 2, 0]}>
        <cylinderGeometry args={[0.06, 0.06, y, 6]} />
        <meshBasicMaterial color={color} transparent opacity={0.22} />
      </mesh>
    </group>
  )
}

function PipeRun({ from, to, kind, dimmed }: {
  from: [number, number, number]; to: [number, number, number]; kind: keyof typeof PIPE_HEX; dimmed: boolean
}) {
  const { position, quaternion, length, supports } = useMemo(() => {
    const a = new THREE.Vector3(...from)
    const b = new THREE.Vector3(...to)
    const dir = new THREE.Vector3().subVectors(b, a)
    const len = dir.length()
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize())

    // Elevated horizontal runs get pipe-rack stanchions every ~14 m so they
    // read as pipework rather than as rods floating over the site.
    const horizontal = Math.abs(b.y - a.y) < 0.6
    const posts: { at: THREE.Vector3; h: number }[] = []
    if (horizontal && a.y > 2 && len > 10) {
      const n = Math.max(1, Math.round(len / 14))
      for (let i = 1; i < n + 1; i++) {
        const t = i / (n + 1)
        posts.push({ at: a.clone().lerp(b, t), h: a.y })
      }
    }
    return { position: a.clone().add(b).multiplyScalar(0.5), quaternion: q, length: len, supports: posts }
  }, [from, to])

  return (
    <group>
      <mesh position={position} quaternion={quaternion} castShadow>
        <cylinderGeometry args={[0.22, 0.22, length, 10]} />
        <meshStandardMaterial color={PIPE_HEX[kind]} roughness={0.5} metalness={0.35}
          emissive={PIPE_HEX[kind]} emissiveIntensity={0.12} transparent opacity={dimmed ? 0.1 : 0.85} />
      </mesh>
      {supports.map((s, i) => (
        <group key={i}>
          <mesh position={[s.at.x, s.h / 2, s.at.z]} castShadow>
            <boxGeometry args={[0.28, s.h, 0.28]} />
            <meshStandardMaterial color="#55606f" roughness={0.85} transparent={dimmed} opacity={dimmed ? 0.1 : 1} />
          </mesh>
          <mesh position={[s.at.x, s.h + 0.16, s.at.z]}>
            <boxGeometry args={[1.5, 0.16, 0.34]} />
            <meshStandardMaterial color="#55606f" roughness={0.85} transparent={dimmed} opacity={dimmed ? 0.1 : 1} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function Zone({ areaId, center, size, label, index, focused, anyFocus }: {
  areaId: string; center: [number, number]; size: [number, number]
  label: string; index: number; focused: boolean; anyFocus: boolean
}) {
  const setFocusArea = useAppStore((s) => s.setFocusArea)
  const color = AREA_HEX[index % AREA_HEX.length]
  const dim = anyFocus && !focused
  return (
    <group position={[center[0], 0.02, center[1]]}>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        onClick={(e) => { e.stopPropagation(); setFocusArea(focused ? null : areaId) }}
        onPointerOver={() => (document.body.style.cursor = 'pointer')}
        onPointerOut={() => (document.body.style.cursor = 'auto')}
      >
        <planeGeometry args={size} />
        <meshBasicMaterial color={color} transparent opacity={dim ? 0.02 : focused ? 0.16 : 0.06} />
      </mesh>
      <Html position={[0, 0.1, size[1] / 2 + 1.6]} center distanceFactor={70} zIndexRange={[10, 0]}>
        <div className="pointer-events-none text-[11px] font-semibold tracking-[0.14em] whitespace-nowrap uppercase"
          style={{ color, opacity: dim ? 0.25 : 0.85 }}>
          {label}
        </div>
      </Html>
    </group>
  )
}

/* ---------------- camera ---------------- */

function CameraRig({ controls, resetSignal }: { controls: React.RefObject<OrbitControlsImpl | null>; resetSignal?: number }) {
  const { camera } = useThree()
  const locateAssetId = useAppStore((s) => s.locateAssetId)
  const focusAreaId = useAppStore((s) => s.focusAreaId)
  const target = useRef(new THREE.Vector3(2, 4, 3))
  const desired = useRef(new THREE.Vector3(58, 62, 104))
  const active = useRef(false)

  useEffect(() => {
    if (resetSignal === undefined || resetSignal === 0) return
    target.current.set(2, 4, 3)
    desired.current.set(58, 62, 104)
    active.current = true
  }, [resetSignal])

  useEffect(() => {
    if (locateAssetId) {
      const n = nodeById(locateAssetId)
      if (n) {
        const h = n.shape === 'dome-tank' || n.shape === 'stack' || n.shape === 'cylinder'
          ? (n.size as [number, number])[1] : (n.size as [number, number, number])[1]
        target.current.set(n.position[0], h * 0.6 + 1, n.position[2])
        desired.current.set(n.position[0] + 16, h + 14, n.position[2] + 20)
        active.current = true
      }
      return
    }
    if (focusAreaId) {
      const a = areaById(focusAreaId)
      if (a) {
        target.current.set(...a.anchor3d)
        desired.current.set(a.anchor3d[0] + 24, a.anchor3d[1] + 24, a.anchor3d[2] + 34)
        active.current = true
      }
    }
  }, [locateAssetId, focusAreaId])

  useFrame(() => {
    if (!active.current || !controls.current) return
    camera.position.lerp(desired.current, 0.055)
    controls.current.target.lerp(target.current, 0.075)
    controls.current.update()
    if (camera.position.distanceTo(desired.current) < 0.6) active.current = false
  })

  return null
}

/* ---------------- scene ---------------- */

export function PlantScene({ className, resetSignal }: { className?: string; resetSignal?: number }) {
  const controls = useRef<OrbitControlsImpl>(null)
  const focusAreaId = useAppStore((s) => s.focusAreaId)
  const locateAssetId = useAppStore((s) => s.locateAssetId)
  // Isolating an area dims everything else. Locating a single asset must not —
  // the whole point of flying to an alarm is seeing what stands next to it.
  const anyFocus = !!focusAreaId && !locateAssetId

  return (
    <div className={className}>
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [58, 62, 104], fov: 40, near: 0.5, far: 600 }}
      >
        <color attach="background" args={['#0d1420']} />
        <fog attach="fog" args={['#0d1420', 120, 260]} />

        <hemisphereLight intensity={0.55} color="#cfe3ff" groundColor="#1a2434" />
        <directionalLight
          position={[48, 70, 34]} intensity={1.5} castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-left={-90} shadow-camera-right={90}
          shadow-camera-top={90} shadow-camera-bottom={-90}
        />
        <directionalLight position={[-40, 28, -30]} intensity={0.42} color="#7dd3fc" />
        <directionalLight position={[10, 18, -60]} intensity={0.22} color="#fbbf24" />
        <ambientLight intensity={0.28} />

        {/* ground */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
          <planeGeometry args={[320, 320]} />
          <meshStandardMaterial color="#16202e" roughness={0.98} metalness={0} />
        </mesh>
        <gridHelper args={[320, 64, '#243141', '#22303f']} position={[0, 0.01, 0]} />
        <ContactShadows position={[0, 0.02, 0]} opacity={0.42} scale={180} blur={2.4} far={26} />

        {ZONES.map((z, i) => (
          <Zone key={z.areaId} {...z} index={i} focused={focusAreaId === z.areaId} anyFocus={anyFocus} />
        ))}

        {PIPES.map((p, i) => (
          <PipeRun key={i} {...p} dimmed={anyFocus && !isPipeInFocus(p.from, p.to, focusAreaId)} />
        ))}

        {NODES.map((n) => (
          <NodeMesh key={n.id} node={n} dimmed={anyFocus && n.areaId !== focusAreaId} />
        ))}

        <OrbitControls
          ref={controls}
          makeDefault
          enableDamping dampingFactor={0.08}
          minDistance={10} maxDistance={240}
          maxPolarAngle={Math.PI / 2.12}
          target={[2, 4, 3]}
        />
        <CameraRig controls={controls} resetSignal={resetSignal} />
      </Canvas>
    </div>
  )
}

/** A pipe stays lit if either end sits inside the focused area's zone. */
function isPipeInFocus(from: [number, number, number], to: [number, number, number], areaId: string | null) {
  if (!areaId) return true
  const z = ZONES.find((zz) => zz.areaId === areaId)
  if (!z) return true
  const inside = (p: [number, number, number]) =>
    Math.abs(p[0] - z.center[0]) <= z.size[0] / 2 + 6 && Math.abs(p[2] - z.center[1]) <= z.size[1] / 2 + 6
  return inside(from) || inside(to)
}

export { HEALTH_HEX, AREA_HEX }
