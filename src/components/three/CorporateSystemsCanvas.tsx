import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function CubeCoreScene({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  const sphereRef = useRef<THREE.Mesh>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)

  const surroundingCubes = useMemo<[number, number, number][]>(
    () => [
      [-1.55, 0.85, -0.55],
      [1.55, 0.9, -0.45],
      [-1.5, -0.85, 0.45],
      [1.5, -0.85, 0.5],
    ],
    [],
  )

  useFrame((state, delta) => {
    if (reducedMotion || !groupRef.current) return
    const dt = Math.min(delta, 0.05)

    // Smooth isometric tilt + pointer parallax
    groupRef.current.rotation.y += dt * 0.24
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      0.35 + state.pointer.y * 0.22,
      0.06,
    )
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      -state.pointer.x * 0.16,
      0.06,
    )

    if (sphereRef.current) {
      sphereRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.6) * 0.06
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += dt * 0.32
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= dt * 0.24
    }
  })

  return (
    <group ref={groupRef} rotation={[0.35, 0.6, 0]}>
      {/* Central Translucent Architectural Cube */}
      <mesh>
        <boxGeometry args={[1.38, 1.38, 1.38]} />
        <meshPhysicalMaterial
          color="#FFFFFF"
          transmission={0.55}
          opacity={0.75}
          transparent
          roughness={0.18}
          metalness={0.05}
          ior={1.4}
        />
      </mesh>

      {/* Crisp Navy Wireframe Edge on Central Cube */}
      <mesh>
        <boxGeometry args={[1.4, 1.4, 1.4]} />
        <meshBasicMaterial color="#142B45" wireframe transparent opacity={0.35} />
      </mesh>

      {/* Inner Floating Core Sphere */}
      <mesh ref={sphereRef}>
        <sphereGeometry args={[0.42, 32, 32]} />
        <meshStandardMaterial
          color="#168C88"
          roughness={0.22}
          metalness={0.35}
          emissive="#168C88"
          emissiveIntensity={0.18}
        />
      </mesh>

      {/* Dual Orbital Rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2.2, 0.25, 0]}>
        <torusGeometry args={[1.12, 0.016, 12, 72]} />
        <meshBasicMaterial color="#168C88" transparent opacity={0.55} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[-Math.PI / 2.6, -0.35, 0]}>
        <torusGeometry args={[1.3, 0.012, 12, 72]} />
        <meshBasicMaterial color="#496780" transparent opacity={0.4} />
      </mesh>

      {/* Surrounding Isometric Satellite Cubes */}
      {surroundingCubes.map((pos, idx) => (
        <group key={idx} position={pos}>
          <mesh>
            <boxGeometry args={[0.36, 0.36, 0.36]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#142B45' : '#496780'}
              roughness={0.35}
              metalness={0.2}
            />
          </mesh>
          <mesh>
            <boxGeometry args={[0.38, 0.38, 0.38]} />
            <meshBasicMaterial color="#168C88" wireframe transparent opacity={0.28} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export function CorporateSystemsCanvas() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative h-[220px] sm:h-[250px] w-full overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-gradient-to-br from-[#FFFFFF] via-[#F7F9FC] to-[#EEF3F8]"
      aria-label="Interactive 3D digital systems cube"
    >
      {isVisible && (
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 4.8], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={1.0} />
          <directionalLight position={[4, 5, 4]} intensity={1.25} color="#FFFFFF" />
          <directionalLight position={[-4, -3, -2]} intensity={0.5} color="#168C88" />
          <CubeCoreScene reducedMotion={reducedMotion} />
        </Canvas>
      )}
      <div className="pointer-events-none absolute bottom-3 left-3.5 flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-secondary)]" />
        Interactive 3D Systems View
      </div>
    </div>
  )
}
