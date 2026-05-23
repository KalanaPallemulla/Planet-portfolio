import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '../../store/useStore'

const vertexShader = `
  varying vec2 vUv;
  varying vec3 vNormal;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragmentShader = `
  uniform float time;
  varying vec2 vUv;
  varying vec3 vNormal;

  float hash(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }
  float noise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p);
    float a = hash(i), b = hash(i + vec2(1,0)), c = hash(i + vec2(0,1)), d = hash(i + vec2(1,1));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }

  void main() {
    vec2 uv = vUv * 4.0 + time * 0.05;
    float n = noise(uv) + noise(uv * 2.0 + 1.5) * 0.5 + noise(uv * 4.0 + 3.0) * 0.25;
    vec3 col = mix(vec3(1.0, 0.4, 0.0), vec3(1.0, 0.85, 0.1), n);
    col = mix(col, vec3(1.0, 1.0, 0.6), smoothstep(0.7, 1.0, n));
    float rim = 1.0 - max(dot(vNormal, vec3(0, 0, 1)), 0.0);
    col += vec3(1.0, 0.5, 0.0) * pow(rim, 3.0) * 0.5;
    gl_FragColor = vec4(col, 1.0);
  }
`

const coronaVert = `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
const coronaFrag = `
  varying vec3 vNormal;
  void main() {
    float i = pow(max(0.0, 0.55 - dot(vNormal, vec3(0, 0, 1))), 2.5);
    gl_FragColor = vec4(vec3(1.0, 0.8, 0.0), i * 0.6);
  }
`

export default function Sun() {
  const sunRef = useRef()
  const coronaRef = useRef()
  const matRef = useRef()
  const isLight = useStore(s => s.isLight)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (sunRef.current) sunRef.current.rotation.y = t * 0.08
    if (coronaRef.current) coronaRef.current.rotation.y = t * 0.04
    if (matRef.current) matRef.current.uniforms.time.value = t
  })

  return (
    <group>
      {/* Core */}
      <mesh ref={sunRef} castShadow>
        <sphereGeometry args={[7, 64, 64]} />
        <shaderMaterial
          ref={matRef}
          uniforms={{ time: { value: 0 } }}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
        />
      </mesh>

      {/* Glow halos — hidden in light mode (opaque-looking on pale backgrounds) */}
      {!isLight && [{ s: 1.3, c: 0xffaa00, o: 0.12 }, { s: 1.65, c: 0xff6600, o: 0.07 }, { s: 2.2, c: 0xff3300, o: 0.04 }].map(({ s, c, o }) => (
        <mesh key={s}>
          <sphereGeometry args={[7 * s, 32, 32]} />
          <meshBasicMaterial color={c} transparent opacity={o} side={THREE.BackSide} />
        </mesh>
      ))}

      {/* Subtle light-mode halo */}
      {isLight && (
        <mesh>
          <sphereGeometry args={[9.5, 32, 32]} />
          <meshBasicMaterial color={0xffcc44} transparent opacity={0.08} side={THREE.BackSide} />
        </mesh>
      )}

      {/* Corona — additive blend invisible on light bg, replace with soft glow */}
      {!isLight && (
        <mesh ref={coronaRef}>
          <sphereGeometry args={[22, 32, 32]} />
          <shaderMaterial
            vertexShader={coronaVert}
            fragmentShader={coronaFrag}
            blending={THREE.AdditiveBlending}
            transparent
            side={THREE.BackSide}
            depthWrite={false}
          />
        </mesh>
      )}
    </group>
  )
}
