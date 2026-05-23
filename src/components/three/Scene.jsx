import { Suspense } from 'react'
import { OrbitControls } from '@react-three/drei'
import Sun from './Sun'
import Stars from './Stars'
import Nebula from './Nebula'
import AsteroidBelt from './AsteroidBelt'
import PlanetSystem from './PlanetSystem'
import CameraRig from './CameraRig'
import { SECTIONS } from '../../data/sections'

export default function Scene() {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.12} />
      <pointLight position={[0, 0, 0]} intensity={3.5} castShadow />
      <directionalLight position={[-100, 50, -100]} intensity={0.4} color="#4466ff" />

      {/* Background */}
      <Nebula />
      <Stars />

      {/* Solar system */}
      <Sun />
      <AsteroidBelt count={220} innerR={56} outerR={64} />

      {SECTIONS.map((sec, i) => (
        <PlanetSystem key={sec.id} sec={sec} index={i} />
      ))}

      {/* Controls */}
      <OrbitControls
        makeDefault
        enablePan={false}
        minDistance={12}
        maxDistance={280}
        dampingFactor={0.06}
        enableDamping
        autoRotate
        autoRotateSpeed={0.15}
      />

      {/* Custom camera animation rig */}
      <CameraRig />
    </>
  )
}
