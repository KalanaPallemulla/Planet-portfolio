import { useEffect, useRef, useState } from 'react'
import { useStore } from '../../store/useStore'

export default function LoadingScreen() {
  const onDone = useStore(s => s.setLoaded)
  const [pct, setPct] = useState(0)
  const [hidden, setHidden] = useState(false)
  const iv = useRef(null)

  useEffect(() => {
    iv.current = setInterval(() => {
      setPct(p => {
        const next = Math.min(p + Math.random() * 30, 100)
        if (next >= 100) {
          clearInterval(iv.current)
          setTimeout(() => {
            setHidden(true)
            onDone?.()
          }, 600)
        }
        return next
      })
    }, 180)
    return () => clearInterval(iv.current)
  }, [onDone])

  if (hidden) return null

  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: '#000014',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      zIndex: 9999,
      opacity: pct >= 100 ? 0 : 1,
      transition: 'opacity 1.2s',
      pointerEvents: pct >= 100 ? 'none' : 'all',
    }}>
      <h1 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 'clamp(1.5rem,4vw,3rem)', color: '#f4d03f', letterSpacing: '.3em', marginBottom: '.5rem' }}>
        KALANA.DEV
      </h1>
      <p style={{ fontSize: '.7rem', letterSpacing: '.5em', color: 'rgba(255,255,255,.3)', marginBottom: '2.5rem', textTransform: 'uppercase' }}>
        Loading Universe
      </p>
      <div style={{ width: 260, height: 2, background: 'rgba(255,255,255,.1)', borderRadius: 2, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${pct}%`, background: 'linear-gradient(90deg,#f4d03f,#ff8c42)', transition: 'width .3s', borderRadius: 2 }} />
      </div>
    </div>
  )
}
