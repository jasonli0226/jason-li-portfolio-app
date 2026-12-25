import * as THREE from 'three'
import {
  createCareerPosterTexture,
  createSkylineWindowTexture,
} from './canvasTextures'
import type { DioramaTheme } from './themePalette'
import { DIORAMA_PALETTES } from './themePalette'
import { createBox, tagStation } from './props/helpers'

export type RoomShellHandle = {
  group: THREE.Group
  experienceGroup: THREE.Group
  update: (elapsed: number) => void
  applyTheme: (theme: DioramaTheme) => void
  dispose: () => void
}

export function buildRoomShell(initialTheme: DioramaTheme): RoomShellHandle {
  const palette = DIORAMA_PALETTES[initialTheme]
  const group = new THREE.Group()
  group.name = 'room-shell'

  // Theme-reactive structural materials
  const wallPrimaryMat = new THREE.MeshStandardMaterial({
    color: palette.wallPrimary,
    roughness: 0.88,
    metalness: 0.05,
  })
  const wallSecondaryMat = new THREE.MeshStandardMaterial({
    color: palette.wallSecondary,
    roughness: 0.9,
    metalness: 0.05,
  })
  const floorMat = new THREE.MeshStandardMaterial({
    color: palette.floor,
    roughness: 0.78,
    metalness: 0.08,
  })
  const plankMat = new THREE.MeshStandardMaterial({
    color: palette.floorPlank,
    roughness: 0.72,
    metalness: 0.06,
  })
  const trimMat = new THREE.MeshStandardMaterial({
    color: palette.trim,
    roughness: 0.6,
    metalness: 0.2,
  })
  const rugMat = new THREE.MeshStandardMaterial({
    color: palette.rug,
    roughness: 0.95,
  })
  const neonCyanMat = new THREE.MeshStandardMaterial({
    color: 0x22d3ee,
    emissive: 0x22d3ee,
    emissiveIntensity: palette.neonEmissiveIntensity,
    roughness: 0.3,
  })
  const neonVioletMat = new THREE.MeshStandardMaterial({
    color: 0xa855f7,
    emissive: 0xa855f7,
    emissiveIntensity: palette.neonEmissiveIntensity * 0.85,
    roughness: 0.3,
  })

  // Main floor slab (top at y = 0)
  const floor = createBox(7.6, 0.36, 7.6, floorMat, 0, -0.18, 0)
  floor.castShadow = false
  group.add(floor)

  // Subtle floor planks for visual texture
  for (let i = -3; i <= 3; i += 2) {
    const plank = createBox(7.2, 0.012, 0.92, plankMat, 0, 0.006, i * 0.98)
    plank.castShadow = false
    group.add(plank)
  }

  // Outer foundation bezel rim (clean diorama plinth look)
  const plinthMat = new THREE.MeshStandardMaterial({
    color: 0x0a0f1c,
    roughness: 0.5,
    metalness: 0.35,
  })
  const plinth = createBox(7.84, 0.16, 7.84, plinthMat, 0, -0.42, 0)
  plinth.castShadow = false
  group.add(plinth)

  // Back-right wall (z = -3.6) and back-left wall (x = -3.6)
  const backWall = createBox(7.6, 4.2, 0.24, wallPrimaryMat, 0, 2.1, -3.6)
  backWall.castShadow = false
  group.add(backWall)

  const leftWall = createBox(0.24, 4.2, 7.6, wallSecondaryMat, -3.6, 2.1, 0)
  leftWall.castShadow = false
  group.add(leftWall)

  // Baseboards
  group.add(createBox(7.36, 0.16, 0.05, trimMat, 0.08, 0.08, -3.46))
  group.add(createBox(0.05, 0.16, 7.36, trimMat, -3.46, 0.08, 0.08))

  // Top neon cove strips along walls
  group.add(createBox(7.1, 0.045, 0.045, neonCyanMat, 0.12, 4.02, -3.46))
  group.add(createBox(0.045, 0.045, 7.1, neonVioletMat, -3.46, 4.02, 0.12))

  // Center cozy rug with subtle glowing edge
  const rug = createBox(3.4, 0.024, 2.75, rugMat, 0.15, 0.014, 0.55)
  rug.castShadow = false
  group.add(rug)

  const rugEdge = createBox(3.48, 0.012, 2.83, neonCyanMat, 0.15, 0.008, 0.55)
  rugEdge.castShadow = false
  group.add(rugEdge)

  // --- Experience Station: Hong Kong Skyline Window + Career Flight Path ---
  const experienceGroup = new THREE.Group()
  experienceGroup.name = 'station-experience'

  const skylineHandle = createSkylineWindowTexture(initialTheme)
  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.45,
    metalness: 0.55,
  })

  // Recessed HK skyline window centered at x = 0.05, y = 2.68, z = -3.44
  const winX = 0.05
  const winY = 2.68
  const winZ = -3.44
  const winW = 2.2
  const winH = 1.34

  experienceGroup.add(createBox(winW + 0.18, 0.09, 0.14, frameMat, winX, winY + winH / 2 + 0.03, winZ))
  experienceGroup.add(createBox(winW + 0.24, 0.1, 0.22, frameMat, winX, winY - winH / 2 - 0.04, winZ + 0.03))
  experienceGroup.add(createBox(0.09, winH + 0.1, 0.14, frameMat, winX - winW / 2 - 0.04, winY, winZ))
  experienceGroup.add(createBox(0.09, winH + 0.1, 0.14, frameMat, winX + winW / 2 + 0.04, winY, winZ))
  // Window mullion bar
  experienceGroup.add(createBox(0.05, winH, 0.06, frameMat, winX, winY, winZ + 0.03))

  const skylineMat = new THREE.MeshBasicMaterial({
    map: skylineHandle.texture,
  })
  const skylinePane = new THREE.Mesh(
    new THREE.PlaneGeometry(winW, winH),
    skylineMat,
  )
  skylinePane.position.set(winX, winY, winZ - 0.01)
  experienceGroup.add(skylinePane)

  // Framed Career Flight Path timeline board right below the window
  const careerTex = createCareerPosterTexture()
  const careerFrame = createBox(1.88, 0.94, 0.06, frameMat, winX, 1.24, -3.44)
  experienceGroup.add(careerFrame)

  const careerScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.78, 0.84),
    new THREE.MeshBasicMaterial({ map: careerTex }),
  )
  careerScreen.position.set(winX, 1.24, -3.4)
  experienceGroup.add(careerScreen)

  // Small decorative airport radar beacon on the windowsill
  const radarBase = createBox(0.24, 0.06, 0.16, frameMat, winX + 0.78, winY - winH / 2 + 0.04, winZ + 0.06)
  experienceGroup.add(radarBase)
  const radarDish = new THREE.Mesh(
    new THREE.ConeGeometry(0.07, 0.1, 12),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.7,
    }),
  )
  radarDish.position.set(winX + 0.78, winY - winH / 2 + 0.13, winZ + 0.06)
  radarDish.rotation.x = Math.PI * 0.35
  experienceGroup.add(radarDish)

  tagStation(experienceGroup, 'experience')
  group.add(experienceGroup)

  return {
    group,
    experienceGroup,
    update: (elapsed: number) => {
      skylineHandle.update(elapsed)
      radarDish.rotation.y = elapsed * 1.4
    },
    applyTheme: (theme: DioramaTheme) => {
      const next = DIORAMA_PALETTES[theme]
      wallPrimaryMat.color.setHex(next.wallPrimary)
      wallSecondaryMat.color.setHex(next.wallSecondary)
      floorMat.color.setHex(next.floor)
      plankMat.color.setHex(next.floorPlank)
      trimMat.color.setHex(next.trim)
      rugMat.color.setHex(next.rug)
      neonCyanMat.emissiveIntensity = next.neonEmissiveIntensity
      neonVioletMat.emissiveIntensity = next.neonEmissiveIntensity * 0.85
      skylineHandle.setTheme(theme)
    },
    dispose: () => {
      skylineHandle.dispose()
      careerTex.dispose()
    },
  }
}
