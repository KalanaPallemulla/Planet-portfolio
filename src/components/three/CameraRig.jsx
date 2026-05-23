import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '../../store/useStore'

const HOME_POS = new THREE.Vector3(0, 45, 130)
const HOME_LOOK = new THREE.Vector3(0, 0, 0)

export default function CameraRig() {
  const { camera, controls } = useThree()
  const focused = useStore(s => s.focused)
  const focusCamPos = useStore(s => s.focusCamPos)
  const focusLookAt = useStore(s => s.focusLookAt)

  const targetPos = useRef(HOME_POS.clone())
  const targetLook = useRef(HOME_LOOK.clone())
  const reEnableTimer = useRef(null)

  useEffect(() => {
    if (focused !== null && focusCamPos && focusLookAt) {
      targetPos.current.copy(focusCamPos)
      targetLook.current.copy(focusLookAt)
      if (controls) {
        controls.enabled = false
        controls.autoRotate = false
      }
      if (reEnableTimer.current) clearTimeout(reEnableTimer.current)
    } else {
      targetPos.current.copy(HOME_POS)
      targetLook.current.copy(HOME_LOOK)
      // Re-enable after animation completes
      if (reEnableTimer.current) clearTimeout(reEnableTimer.current)
      reEnableTimer.current = setTimeout(() => {
        if (controls) {
          controls.enabled = true
          controls.autoRotate = true
        }
      }, 1500)
    }
  }, [focused, focusCamPos, focusLookAt, controls])

  useFrame(() => {
    if (focused !== null) {
      camera.position.lerp(targetPos.current, 0.045)
      if (controls) {
        controls.target.lerp(targetLook.current, 0.045)
        controls.update()
      }
    } else if (controls && !controls.enabled) {
      camera.position.lerp(targetPos.current, 0.035)
      if (controls) {
        controls.target.lerp(targetLook.current, 0.035)
        controls.update()
      }
    }
  })

  return null
}
