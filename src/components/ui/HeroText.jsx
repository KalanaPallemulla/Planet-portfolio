import { useStore } from '../../store/useStore'

export default function HeroText() {
  const focused = useStore(s => s.focused)
  const isLight = useStore(s => s.isLight)

  return (
    <div style={{
      position: 'fixed', left: '50%', bottom: '9%',
      transform: 'translateX(-50%)',
      textAlign: 'center',
      zIndex: 50,
      pointerEvents: 'none',
      transition: 'opacity .6s',
      opacity: focused !== null ? 0 : 1,
    }}>
      <h1 style={{
        fontFamily: "'Orbitron', sans-serif",
        fontSize: 'clamp(1.6rem, 4vw, 3.2rem)',
        fontWeight: 900,
        letterSpacing: '.06em',
        marginBottom: '.5rem',
        // Light mode: plain solid colour — gradient-clip breaks on pale backgrounds
        ...(isLight
          ? { color: '#5a4008' }
          : {
              background: 'linear-gradient(135deg, #f4d03f 0%, #fff 50%, #f4d03f 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }
        ),
      }}>
        Kalana Pallemulla
      </h1>
      <p style={{
        fontSize: '.9rem',
        color: isLight ? 'rgba(0,0,0,.4)' : 'rgba(255,255,255,.5)',
        letterSpacing: '.25em',
        textTransform: 'uppercase',
      }}>
        Senior Full Stack Developer
      </p>

      <p style={{
        marginTop: '1.5rem',
        fontSize: '.65rem',
        letterSpacing: '.3em',
        textTransform: 'uppercase',
        color: isLight ? 'rgba(0,0,0,.25)' : 'rgba(255,255,255,.25)',
        animation: 'pulse 3s infinite',
      }}>
        Click a planet to explore · Drag to rotate · Scroll to zoom
      </p>
    </div>
  )
}
