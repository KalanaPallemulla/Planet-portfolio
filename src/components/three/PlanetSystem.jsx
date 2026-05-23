import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import { useStore } from '../../store/useStore'

/* ── planet shaders ── */
const jupiterVert = `varying vec2 vUv; varying vec3 vN;
void main() { vUv = uv; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`

const jupiterFrag = `uniform vec3 c1,c2,c3; varying vec2 vUv; varying vec3 vN;
float n(float x){ return sin(x*8.)*.5+sin(x*13.+1.5)*.3+sin(x*3.)*.2; }
void main(){
  float b=n(vUv.y*4.);
  vec3 col=mix(c1,c2,smoothstep(-.2,.2,b));
  col=mix(col,c3,smoothstep(.3,.5,abs(b)));
  float l=dot(vN,normalize(vec3(-1,.5,1)))*.5+.5;
  gl_FragColor=vec4(col*(.55+l*.45),1.);
}`

const earthFrag = `uniform vec3 c1,c2; varying vec2 vUv; varying vec3 vN;
float h(vec2 p){ p=fract(p*vec2(234.34,435.345)); p+=dot(p,p+34.23); return fract(p.x*p.y); }
void main(){
  float n=h(floor(vUv*10.));
  vec3 col=mix(c1,c2,step(.52,n));
  float l=dot(vN,normalize(vec3(-1,.5,1)))*.5+.5;
  gl_FragColor=vec4(col*(.5+l*.5),1.);
}`

function PlanetMesh({ sec }) {
  if (sec.id === 'education') {
    return (
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[sec.r, 64, 64]} />
        <shaderMaterial
          uniforms={{
            c1: { value: new THREE.Color(0xf4d03f) },
            c2: { value: new THREE.Color(0xc9a227) },
            c3: { value: new THREE.Color(0xe8b86d) },
          }}
          vertexShader={jupiterVert}
          fragmentShader={jupiterFrag}
        />
      </mesh>
    )
  }
  if (sec.id === 'about') {
    return (
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[sec.r, 64, 64]} />
        <shaderMaterial
          uniforms={{
            c1: { value: new THREE.Color(0x1a6eb5) },
            c2: { value: new THREE.Color(0x2e8b57) },
          }}
          vertexShader={jupiterVert}
          fragmentShader={earthFrag}
        />
      </mesh>
    )
  }
  return (
    <mesh castShadow receiveShadow>
      <sphereGeometry args={[sec.r, 64, 64]} />
      <meshStandardMaterial
        color={sec.colorHex}
        roughness={0.6}
        metalness={0.25}
        emissive={new THREE.Color(sec.colorHex).multiplyScalar(0.08)}
      />
    </mesh>
  )
}

function Moon({ planetDist, orbitDist, speed, initAngle, size }) {
  const ref = useRef()
  const angle = useRef(initAngle)

  useFrame((_, delta) => {
    if (!ref.current) return
    angle.current += speed * delta * 60
    ref.current.position.set(
      planetDist + Math.cos(angle.current) * orbitDist,
      Math.sin(angle.current) * orbitDist * 0.3,
      Math.sin(angle.current) * orbitDist
    )
  })

  return (
    <mesh ref={ref} castShadow>
      <sphereGeometry args={[size, 16, 16]} />
      <meshStandardMaterial color={0xaaaaaa} roughness={0.9} />
    </mesh>
  )
}

export default function PlanetSystem({ sec, index }) {
  const orbitGroupRef = useRef()
  const planetRef = useRef()
  const focused = useStore(s => s.focused)
  const focusPlanet = useStore(s => s.focusPlanet)
  const setHovered = useStore(s => s.setHovered)
  const hovered = useStore(s => s.hovered)
  const loaded = useStore(s => s.loaded)
  const isLight = useStore(s => s.isLight)

  const orbiting = focused === null

  useFrame((_, delta) => {
    if (orbitGroupRef.current && orbiting) {
      orbitGroupRef.current.rotation.y += sec.spd * delta * 60
    }
    if (planetRef.current) {
      planetRef.current.rotation.y += 0.005 * delta * 60
    }
  })

  const handleClick = (e) => {
    e.stopPropagation()
    if (focused !== null) return
    const wp = new THREE.Vector3()
    e.object.getWorldPosition(wp)
    focusPlanet(index, wp, sec.r)
  }

  const isHovered = hovered === index

  const moons = useMemo(() => {
    const cnt = sec.moons || 0
    return Array.from({ length: cnt }, (_, m) => ({
      orbitDist: sec.r * (1.8 + m * 1.3),
      speed: 0.025 + m * 0.012,
      initAngle: (m / cnt) * Math.PI * 2,
      size: sec.r * 0.22,
    }))
  }, [sec])

  return (
    <>
      {/* Orbit ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[sec.dist - 0.1, sec.dist + 0.1, 128]} />
        <meshBasicMaterial
          color={isLight ? 0x334466 : 0xffffff}
          transparent
          opacity={isLight ? 0.18 : 0.07}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Orbit group rotates around Y axis */}
      <group ref={orbitGroupRef} rotation={[0, sec.ang, sec.incl || 0]}>
        {/* Planet positioned at its orbital radius */}
        <group position={[sec.dist, 0, 0]}>
          {/* Clickable planet */}
          <group
            ref={planetRef}
            onClick={handleClick}
            onPointerOver={(e) => { e.stopPropagation(); setHovered(index); document.body.style.cursor = 'pointer' }}
            onPointerOut={() => { setHovered(null); document.body.style.cursor = 'default' }}
          >
            <PlanetMesh sec={sec} />

            {/* Atmosphere glow */}
            <mesh>
              <sphereGeometry args={[sec.r * 1.12, 32, 32]} />
              <meshBasicMaterial color={sec.colorHex} transparent opacity={isHovered ? 0.22 : 0.12} side={THREE.BackSide} />
            </mesh>

            {/* Label via drei/Html — only after loading screen is gone */}
            {loaded && focused === null && (
              <Html
                center
                position={[0, sec.r + 1.2, 0]}
                style={{
                  pointerEvents: 'none',
                  whiteSpace: 'nowrap',
                  padding: '3px 10px',
                  borderRadius: 20,
                  fontSize: '0.62rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: sec.color,
                  background: 'rgba(0,0,10,0.7)',
                  border: `1px solid ${sec.color}40`,
                  backdropFilter: 'blur(6px)',
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
              >
                {sec.label}
              </Html>
            )}
          </group>

          {/* Saturn rings */}
          {sec.rings && (
            <>
              <mesh rotation={[Math.PI / 2.4, 0, 0]}>
                <ringGeometry args={[sec.r * 1.4, sec.r * 2.9, 80, 3]} />
                <meshBasicMaterial color={sec.colorHex} transparent opacity={0.38} side={THREE.DoubleSide} />
              </mesh>
              <mesh rotation={[Math.PI / 2.4, 0, 0]}>
                <ringGeometry args={[sec.r * 1.1, sec.r * 1.38, 80, 2]} />
                <meshBasicMaterial color={sec.colorHex} transparent opacity={0.18} side={THREE.DoubleSide} />
              </mesh>
            </>
          )}
        </group>

        {/* Moons */}
        {moons.map((m, i) => (
          <Moon key={i} planetDist={sec.dist} {...m} />
        ))}
      </group>
    </>
  )
}
