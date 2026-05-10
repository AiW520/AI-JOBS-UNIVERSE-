import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

function NeuralNetwork({ count = 200 }: { count?: number }) {
  const meshRef = useRef<THREE.Points>(null!)
  const linesRef = useRef<THREE.LineSegments>(null!)
  const mouseRef = useRef(new THREE.Vector2(0, 0))
  const { viewport } = useThree()

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 15

      const color = new THREE.Color()
      color.setHSL(0.55 + Math.random() * 0.15, 0.8, 0.6 + Math.random() * 0.3)
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b

      sizes[i] = Math.random() * 3 + 1
    }
    return { positions, colors, sizes }
  }, [count])

  const lineGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(count * 6) // 2 points per line
    const colors = new Float32Array(count * 6)
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    return geometry
  }, [count])

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', handleMouse)
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [])

  useFrame((state) => {
    if (!meshRef.current) return

    const time = state.clock.getElapsedTime()
    const positions = meshRef.current.geometry.attributes.position.array as Float32Array

    // Animate particles
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      positions[i3 + 1] += Math.sin(time * 0.3 + i * 0.1) * 0.002
      positions[i3] += Math.cos(time * 0.2 + i * 0.05) * 0.001
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true

    // Update lines (connect nearby particles)
    const linePos = lineGeometry.attributes.position.array as Float32Array
    const lineCol = lineGeometry.attributes.color.array as Float32Array
    let lineIndex = 0
    const maxLines = Math.min(count * 2, 300)
    const connectionDistance = 3.5

    for (let i = 0; i < count && lineIndex < maxLines; i++) {
      for (let j = i + 1; j < count && lineIndex < maxLines; j++) {
        const dx = positions[i * 3] - positions[j * 3]
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1]
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2]
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz)

        if (dist < connectionDistance) {
          const alpha = 1 - dist / connectionDistance
          linePos[lineIndex * 6] = positions[i * 3]
          linePos[lineIndex * 6 + 1] = positions[i * 3 + 1]
          linePos[lineIndex * 6 + 2] = positions[i * 3 + 2]
          linePos[lineIndex * 6 + 3] = positions[j * 3]
          linePos[lineIndex * 6 + 4] = positions[j * 3 + 1]
          linePos[lineIndex * 6 + 5] = positions[j * 3 + 2]

          lineCol[lineIndex * 6] = 0
          lineCol[lineIndex * 6 + 1] = 0.83 * alpha
          lineCol[lineIndex * 6 + 2] = 1 * alpha
          lineCol[lineIndex * 6 + 3] = 0.66 * alpha
          lineCol[lineIndex * 6 + 4] = 0.33 * alpha
          lineCol[lineIndex * 6 + 5] = 0.97 * alpha

          lineIndex++
        }
      }
    }

    // Clear remaining lines
    for (let i = lineIndex; i < maxLines; i++) {
      linePos[i * 6] = linePos[i * 6 + 1] = linePos[i * 6 + 2] = 0
      linePos[i * 6 + 3] = linePos[i * 6 + 4] = linePos[i * 6 + 5] = 0
    }

    lineGeometry.attributes.position.needsUpdate = true
    lineGeometry.attributes.color.needsUpdate = true

    // Rotate slowly
    meshRef.current.rotation.y = time * 0.02
    meshRef.current.rotation.x = Math.sin(time * 0.01) * 0.1

    // Mouse parallax
    meshRef.current.rotation.y += mouseRef.current.x * 0.05
    meshRef.current.rotation.x += mouseRef.current.y * 0.03
  })

  return (
    <group>
      <Points ref={meshRef} limit={1000}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={count}
            array={particles.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={count}
            array={particles.colors}
            itemSize={3}
          />
        </bufferGeometry>
        <PointMaterial
          size={0.06}
          vertexColors
          transparent
          opacity={0.8}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
      <lineSegments ref={linesRef} geometry={lineGeometry}>
        <lineBasicMaterial vertexColors transparent opacity={0.15} blending={THREE.AdditiveBlending} />
      </lineSegments>
    </group>
  )
}

function StarField({ count = 3000 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null!)

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 100
      pos[i * 3 + 1] = (Math.random() - 0.5) * 100
      pos[i * 3 + 2] = (Math.random() - 0.5) * 100
    }
    return pos
  }, [count])

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.005
      ref.current.rotation.x = state.clock.getElapsedTime() * 0.002
    }
  })

  return (
    <Points ref={ref} limit={5000}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <PointMaterial
        size={0.03}
        color="#ffffff"
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  )
}

function FloatingOrbs() {
  const groupRef = useRef<THREE.Group>(null!)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.03
    }
  })

  return (
    <group ref={groupRef}>
      {[...Array(5)].map((_, i) => {
        const angle = (i / 5) * Math.PI * 2
        const radius = 8
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * radius, Math.sin(angle) * 2, Math.sin(angle) * radius]}
          >
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshBasicMaterial color={i % 2 === 0 ? '#00d4ff' : '#a855f7'} transparent opacity={0.4} />
          </mesh>
        )
      })}
    </group>
  )
}

export default function ParticleUniverse() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 15], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.2} />
        <StarField />
        <NeuralNetwork />
        <FloatingOrbs />
      </Canvas>
    </div>
  )
}
