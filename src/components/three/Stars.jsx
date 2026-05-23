import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '../../store/useStore'

export default function Stars({ count = 9000, radius = 1800 }) {
  const ref = useRef()
  const isLight = useStore(s => s.isLight)

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = radius * (0.4 + Math.random() * 0.6)
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)
      const warm = Math.random()
      col[i * 3] = 0.8 + warm * 0.2
      col[i * 3 + 1] = 0.85 + warm * 0.1
      col[i * 3 + 2] = 1
    }
    return [pos, col]
  }, [count, radius])

  useFrame(() => {
    if (ref.current) ref.current.rotation.y += 0.00004
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.55}
        sizeAttenuation
        vertexColors
        transparent
        opacity={isLight ? 0.15 : 0.85}
      />
    </points>
  )
}
