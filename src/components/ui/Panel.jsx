import { useStore } from '../../store/useStore'
import { SECTIONS } from '../../data/sections'

export default function Panel() {
  const focused = useStore(s => s.focused)
  const resetView = useStore(s => s.resetView)
  const isLight = useStore(s => s.isLight)
  const isOpen = focused !== null
  const sec = focused !== null ? SECTIONS[focused] : null

  return (
    <>
      {/* Sliding panel */}
      <div style={{
        position: 'fixed', top: 0, bottom: 0,
        right: isOpen ? 0 : '-520px',
        width: 'min(500px, 92vw)',
        zIndex: 400,
        transition: 'right .65s cubic-bezier(.16,1,.3,1)',
        display: 'flex', flexDirection: 'column',
      }}>
        <div style={{
          flex: 1, overflowY: 'auto',
          padding: '5.5rem 2rem 2.5rem',
          background: isLight ? 'rgba(238,242,255,.97)' : 'rgba(4,4,24,.94)',
          borderLeft: isLight ? '1px solid rgba(180,140,0,.2)' : '1px solid rgba(244,208,63,.18)',
          backdropFilter: 'blur(24px)',
        }}>
          {sec && <div key={sec.id} style={{ animation: 'fadeIn .4s ease' }}>{sec.content}</div>}
        </div>
      </div>

      {/* Close button */}
      <button
        onClick={resetView}
        style={{
          position: 'fixed', right: '1.4rem', top: '1.4rem',
          width: 40, height: 40, borderRadius: '50%',
          background: 'rgba(244,208,63,.15)',
          border: '1px solid rgba(244,208,63,.35)',
          color: '#f4d03f', fontSize: '1rem',
          cursor: 'pointer', zIndex: 500,
          display: isOpen ? 'flex' : 'none',
          alignItems: 'center', justifyContent: 'center',
          transition: 'background .25s',
          fontFamily: 'sans-serif',
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(244,208,63,.3)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(244,208,63,.15)'}
      >
        ✕
      </button>

      {/* Back button */}
      <button
        onClick={resetView}
        style={{
          position: 'fixed', left: '2rem', top: '50%',
          transform: 'translateY(-50%)',
          display: isOpen ? 'flex' : 'none',
          flexDirection: 'column', alignItems: 'center', gap: '.4rem',
          cursor: 'pointer', zIndex: 500,
          background: 'none', border: 'none',
          color: isLight ? 'rgba(0,0,0,.4)' : 'rgba(255,255,255,.4)',
          fontSize: '.6rem', letterSpacing: '.2em', textTransform: 'uppercase',
          fontFamily: "'Space Grotesk',sans-serif",
          transition: 'color .3s',
        }}
        onMouseEnter={e => { e.currentTarget.style.color = sec?.color ?? '#f4d03f'; e.currentTarget.querySelector('.arr').style.borderColor = (sec?.color ?? '#f4d03f') + '99' }}
        onMouseLeave={e => { e.currentTarget.style.color = isLight ? 'rgba(0,0,0,.4)' : 'rgba(255,255,255,.4)'; e.currentTarget.querySelector('.arr').style.borderColor = isLight ? 'rgba(0,0,0,.2)' : 'rgba(255,255,255,.2)' }}
      >
        <div className="arr" style={{
          width: 38, height: 38, borderRadius: '50%',
          border: `1px solid ${isLight ? 'rgba(0,0,0,.2)' : 'rgba(255,255,255,.2)'}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1rem', transition: 'border-color .3s',
        }}>←</div>
        Back
      </button>
    </>
  )
}
