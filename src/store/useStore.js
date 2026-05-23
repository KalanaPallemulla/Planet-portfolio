import { create } from 'zustand'
import * as THREE from 'three'

export const useStore = create((set) => ({
  loaded: false,          // true after loading screen finishes
  focused: null,          // index of focused planet, or null
  focusCamPos: null,      // THREE.Vector3 target camera position
  focusLookAt: null,      // THREE.Vector3 target look-at
  isLight: false,
  hovered: null,          // index of hovered planet

  setLoaded: () => set({ loaded: true }),

  focusPlanet: (idx, worldPos, radius) => {
    const dir = worldPos.clone().normalize()
    const camPos = worldPos.clone()
      .addScaledVector(dir, radius * 6.5)
      .add(new THREE.Vector3(0, radius * 3.5, 0))
    set({ focused: idx, focusCamPos: camPos, focusLookAt: worldPos.clone() })
  },

  resetView: () => set({
    focused: null,
    focusCamPos: new THREE.Vector3(0, 45, 130),
    focusLookAt: new THREE.Vector3(0, 0, 0),
  }),

  setHovered: (idx) => set({ hovered: idx }),
  toggleTheme: () => set((s) => ({ isLight: !s.isLight })),
}))
