import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '../../store/useStore'

const GEOS = [
  new THREE.IcosahedronGeometry(1, 0),
  new THREE.OctahedronGeometry(1, 0),
  new THREE.TetrahedronGeometry(1, 0),
]

export default function AsteroidBelt({ count = 220, innerR = 56, outerR = 64 }) {
  const groupRef = useRef()
  const isLight = useStore(s => s.isLight)

  const asteroids = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const ang = Math.random() * Math.PI * 2
      const r = innerR + Math.random() * (outerR - innerR)
      const sz = 0.08 + Math.random() * 0.55
      const geo = GEOS[Math.floor(Math.random() * 3)]
      const grey = 0.35 + Math.random() * 0.2
      // Warm sandstone tones for light mode, cool grey for dark
      const lightR = 0.52 + Math.random() * 0.18
      const lightG = 0.45 + Math.random() * 0.15
      const lightB = 0.35 + Math.random() * 0.12
      return {
        key: i,
        geo,
        colorDark: new THREE.Color(grey, grey, grey),
        colorLight: new THREE.Color(lightR, lightG, lightB),
        position: [Math.cos(ang) * r, (Math.random() - 0.5) * 2.5, Math.sin(ang) * r],
        scale: sz,
        rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI],
        rotSpd: [0.003 + Math.random() * 0.003, 0.002 + Math.random() * 0.002, 0],
      }
    })
  }, [count, innerR, outerR])

  useFrame(() => {
    if (!groupRef.current) return
    groupRef.current.rotation.y += 0.00025
    groupRef.current.children.forEach((child, i) => {
      const { rotSpd } = asteroids[i]
      child.rotation.x += rotSpd[0]
      child.rotation.y += rotSpd[1]
    })
  })

  return (
    <group ref={groupRef}>
      {asteroids.map(({ key, geo, colorDark, colorLight, position, scale, rotation }) => (
        <mesh key={key} geometry={geo} position={position} scale={scale} rotation={rotation} castShadow>
          <meshStandardMaterial color={isLight ? colorLight : colorDark} roughness={0.9} metalness={0.15} />
        </mesh>
      ))}
    </group>
  )
}
