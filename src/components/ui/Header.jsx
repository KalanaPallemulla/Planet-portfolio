import { useStore } from '../../store/useStore'

export default function Header() {
  const isLight = useStore(s => s.isLight)
  const toggleTheme = useStore(s => s.toggleTheme)

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0,
      padding: '1.4rem 2rem',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      zIndex: 200,
      background: isLight
        ? 'linear-gradient(to bottom, rgba(210,215,235,.9), transparent)'
        : 'linear-gradient(to bottom, rgba(0,0,10,.85), transparent)',
    }}>
      <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: '1.1rem', fontWeight: 900, color: isLight ? '#8b6914' : '#f4d03f', letterSpacing: '.15em' }}>
        KP
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <span style={{ fontSize: '.65rem', letterSpacing: '.25em', color: isLight ? 'rgba(0,0,0,.35)' : 'rgba(255,255,255,.4)', textTransform: 'uppercase' }}>
          {isLight ? 'LIGHT' : 'DARK'}
        </span>

        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          style={{
            width: 46, height: 24, borderRadius: 12,
            background: isLight ? 'rgba(0,0,0,.15)' : 'rgba(255,255,255,.15)',
            border: `1px solid ${isLight ? 'rgba(0,0,0,.2)' : 'rgba(255,255,255,.2)'}`,
            cursor: 'pointer', position: 'relative', transition: 'background .3s',
          }}
        >
          <div style={{
            position: 'absolute', width: 18, height: 18, borderRadius: '50%',
            background: isLight ? '#b8860b' : '#f4d03f',
            top: 2, left: isLight ? 'auto' : 2, right: isLight ? 2 : 'auto',
            transition: 'all .3s',
          }} />
        </button>
      </div>
    </header>
  )
}
