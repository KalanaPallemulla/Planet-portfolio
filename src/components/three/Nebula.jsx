import * as THREE from 'three'
import { useStore } from '../../store/useStore'

const darkVert = `
  varying vec3 vPos;
  void main() {
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
const darkFrag = `
  uniform vec3 c1, c2;
  varying vec3 vPos;
  void main() {
    float n = sin(vPos.x * 0.003) * sin(vPos.y * 0.004) * sin(vPos.z * 0.003);
    vec3 col = mix(c1, c2, n * 0.5 + 0.5);
    gl_FragColor = vec4(col, 0.6);
  }
`

export default function Nebula() {
  const isLight = useStore(s => s.isLight)

  if (isLight) {
    return (
      <mesh>
        <sphereGeometry args={[600, 16, 16]} />
        <meshBasicMaterial color="#c8d0e8" side={THREE.BackSide} />
      </mesh>
    )
  }

  return (
    <mesh>
      <sphereGeometry args={[600, 16, 16]} />
      <shaderMaterial
        uniforms={{
          c1: { value: new THREE.Color(0x0a0a2a) },
          c2: { value: new THREE.Color(0x120820) },
        }}
        vertexShader={darkVert}
        fragmentShader={darkFrag}
        side={THREE.BackSide}
        transparent
      />
    </mesh>
  )
}
