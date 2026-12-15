import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { BLUEPRINT_NODES } from '@/data/blueprint'
import type { Theme } from '@/hooks/useTheme'

function BlueprintMesh({
  node,
  isHovered,
  theme,
  onHover,
  onSelect,
}: {
  node: (typeof BLUEPRINT_NODES)[number]
  isHovered: boolean
  theme: Theme
  onHover: (id: string | null) => void
  onSelect: (href: string) => void
}) {
  const edgesGeo = useMemo(
    () => new THREE.EdgesGeometry(new THREE.BoxGeometry(...node.size)),
    [node.size],
  )

  const baseFill = theme === 'dark' ? '#0b1838' : '#dbeafe'
  const hoverFill = theme === 'dark' ? '#1d4ed8' : '#93c5fd'
  const baseEdge = theme === 'dark' ? '#60a5fa' : '#2563eb'
  const hoverEdge = theme === 'dark' ? '#bfdbfe' : '#1d4ed8'

  return (
    <mesh
      position={node.position}
      scale={isHovered ? 1.06 : 1}
      onPointerOver={(e) => {
        e.stopPropagation()
        document.body.style.cursor = 'pointer'
        onHover(node.id)
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto'
        onHover(null)
      }}
      onClick={(e) => {
        e.stopPropagation()
        onSelect(node.href)
      }}
    >
      <boxGeometry args={node.size} />
      <meshStandardMaterial
        color={isHovered ? hoverFill : baseFill}
        transparent
        opacity={theme === 'dark' ? (isHovered ? 0.9 : 0.78) : isHovered ? 0.92 : 0.85}
        roughness={0.3}
        metalness={0.18}
      />
      <lineSegments geometry={edgesGeo}>
        <lineBasicMaterial color={isHovered ? hoverEdge : baseEdge} />
      </lineSegments>
    </mesh>
  )
}

function CubeCluster({
  activeId,
  theme,
  onHover,
  onSelect,
}: {
  activeId: string | null
  theme: Theme
  onHover: (id: string | null) => void
  onSelect: (href: string) => void
}) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      -0.68 + state.pointer.x * 0.14,
      0.05,
    )
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      0.46 + state.pointer.y * 0.08,
      0.05,
    )
  })

  return (
    <group ref={groupRef} rotation={[0.46, -0.68, 0]}>
      <gridHelper
        args={[
          5.5,
          10,
          theme === 'dark' ? '#1e3a8a' : '#93c5fd',
          theme === 'dark' ? '#0f172a' : '#dbeafe',
        ]}
        position={[0, -1.12, 0]}
      />
      {BLUEPRINT_NODES.map((node) => (
        <BlueprintMesh
          key={node.id}
          node={node}
          isHovered={activeId === node.id}
          theme={theme}
          onHover={onHover}
          onSelect={onSelect}
        />
      ))}
    </group>
  )
}

export default function IsometricBlueprintCanvas({
  activeId,
  theme,
  onHover,
  onSelect,
}: {
  activeId: string | null
  theme: Theme
  onHover: (id: string | null) => void
  onSelect: (href: string) => void
}) {
  return (
    <div className="h-[340px] sm:h-[400px] w-full">
      <Canvas
        dpr={[1, 1.5]}
        orthographic
        camera={{ position: [0, 0, 10], zoom: 76 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={theme === 'dark' ? 0.85 : 1.05} />
        <directionalLight position={[5, 8, 5]} intensity={1.15} color="#eff6ff" />
        <CubeCluster
          activeId={activeId}
          theme={theme}
          onHover={onHover}
          onSelect={onSelect}
        />
      </Canvas>
    </div>
  )
}
