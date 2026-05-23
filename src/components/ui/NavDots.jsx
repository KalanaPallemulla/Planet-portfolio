import { useStore } from '../../store/useStore'
import { SECTIONS } from '../../data/sections'

export default function NavDots() {
  const focused = useStore(s => s.focused)
  const focusPlanet = useStore(s => s.focusPlanet)
  const isLight = useStore(s => s.isLight)

  return (
    <div style={{
      position: 'fixed', right: '1.8rem', top: '50%',
      transform: 'translateY(-50%)',
      display: 'flex', flexDirection: 'column', gap: '.7rem',
      zIndex: 200,
    }}>
      {SECTIONS.map((sec, i) => (
        <button
          key={sec.id}
          title={sec.label}
          onClick={() => {
            /* nav dot click: try to focus — planet position not known here,
               so we rely on keyboard-style cycling; clicking a planet is the primary UX */
          }}
          style={{
            width: 8, height: 8,
            borderRadius: '50%',
            border: `1px solid ${focused === i ? sec.color : isLight ? 'rgba(0,0,0,.3)' : 'rgba(255,255,255,.3)'}`,
            background: focused === i ? sec.color : 'transparent',
            cursor: 'pointer',
            transition: 'all .3s',
            padding: 0,
          }}
        />
      ))}
    </div>
  )
}
