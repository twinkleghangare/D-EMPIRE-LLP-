import type { MutableRefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const ARCH_COUNT = 8

function WarmCorridorScene({ progressRef }: { progressRef: MutableRefObject<number> }) {
  useFrame((state) => {
    const targetZ = 2 - progressRef.current * 24
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.08)
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 0.35, 0.05)
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      0.15 + state.pointer.y * 0.2,
      0.05,
    )
    state.camera.lookAt(0, 0, state.camera.position.z - 8)
  })

  return (
    <>
      <fog attach="fog" args={['#05060b', 6, 28]} />
      <ambientLight intensity={0.35} />
      <pointLight position={[0, 2.5, -6]} intensity={2.2} color="#f59e0b" />
      <pointLight position={[0, 2.5, -16]} intensity={2.2} color="#fb923c" />
      <pointLight position={[0, 2.5, -24]} intensity={2.0} color="#a78bfa" />

      {Array.from({ length: ARCH_COUNT }).map((_, i) => {
        const z = -i * 3.6
        return (
          <group key={i} position={[0, 0, z]}>
            <mesh>
              <torusGeometry args={[3.2, 0.055, 16, 48, Math.PI]} />
              <meshStandardMaterial
                color="#fbbf24"
                emissive="#f59e0b"
                emissiveIntensity={0.95}
                roughness={0.25}
              />
            </mesh>
            <mesh position={[-3.2, -1.6, 0]}>
              <boxGeometry args={[0.1, 3.2, 0.1]} />
              <meshStandardMaterial color="#f59e0b" emissive="#d97706" emissiveIntensity={0.6} />
            </mesh>
            <mesh position={[3.2, -1.6, 0]}>
              <boxGeometry args={[0.1, 3.2, 0.1]} />
              <meshStandardMaterial color="#f59e0b" emissive="#d97706" emissiveIntensity={0.6} />
            </mesh>
          </group>
        )
      })}

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.2, -14]}>
        <planeGeometry args={[12, 42]} />
        <meshStandardMaterial color="#0b1120" metalness={0.7} roughness={0.3} />
      </mesh>
    </>
  )
}

export default function CorridorCanvas({
  progressRef,
}: {
  progressRef: MutableRefObject<number>
}) {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.15, 2], fov: 55 }} gl={{ alpha: true }}>
        <WarmCorridorScene progressRef={progressRef} />
      </Canvas>
    </div>
  )
}
