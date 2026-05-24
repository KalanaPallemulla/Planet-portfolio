import { Suspense, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import Scene from './components/three/Scene'
import LoadingScreen from './components/ui/LoadingScreen'
import Header from './components/ui/Header'
import HeroText from './components/ui/HeroText'
import NavDots from './components/ui/NavDots'
import Panel from './components/ui/Panel'
import { useStore } from './store/useStore'

export default function App() {
  const isLight = useStore(s => s.isLight)

  // Sync Zustand state → body class so CSS variables (--text, --text-muted, etc.) resolve correctly
  useEffect(() => {
    document.body.classList.toggle('light', isLight)
  }, [isLight])

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden', background: isLight ? '#c8d0e8' : '#000010' }}>
      {/* 3D Canvas */}
      <Canvas
        shadows
        camera={{ position: [0, 45, 130], fov: 58, near: 0.1, far: 5000 }}
        gl={{ antialias: true, alpha: true }}
        style={{ position: 'absolute', inset: 0 }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>

      {/* UI overlays */}
      <Header />
      <HeroText />
      <NavDots />
      <Panel />
      <LoadingScreen />
    </div>
  )
}
