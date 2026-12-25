import * as THREE from 'three'
import {
  createContactSignTexture,
  createCuhkPlaqueTexture,
  createDliPlaqueTexture,
} from '../canvasTextures'
import type { UpdatableProp } from './helpers'
import { createBox, createCylinder, tagStation } from './helpers'

/** Trophy shelf, NVIDIA DLI plaque, Geneva Gold Medal, META/LUCID papers & vibration sensor (Research & Awards). */
export function buildResearchStation(): UpdatableProp {
  const group = new THREE.Group()
  group.name = 'station-research'
  group.position.set(-3.2, 0, 0.45)

  const woodMat = new THREE.MeshStandardMaterial({
    color: 0x3b2f2f,
    roughness: 0.75,
  })
  const metalMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.4,
    metalness: 0.7,
  })
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xd97706,
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.85,
  })

  // Floating wall shelf on left wall
  group.add(createBox(0.52, 0.07, 2.05, woodMat, 0.02, 1.92, 0))
  group.add(createBox(0.42, 0.04, 0.06, metalMat, -0.02, 1.86, -0.78))
  group.add(createBox(0.42, 0.04, 0.06, metalMat, -0.02, 1.86, 0.78))

  // Geneva Gold Medal trophy (slowly rotating medal disc on pedestal)
  const trophyGroup = new THREE.Group()
  trophyGroup.position.set(0.05, 1.96, -0.58)
  trophyGroup.add(createBox(0.24, 0.08, 0.24, metalMat, 0, 0.04, 0))
  trophyGroup.add(createCylinder(0.03, 0.04, 0.14, 10, goldMat, 0, 0.15, 0))
  const medal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 0.035, 20),
    goldMat,
  )
  medal.rotation.z = Math.PI / 2
  medal.position.set(0, 0.33, 0)
  trophyGroup.add(medal)
  group.add(trophyGroup)

  // Stacked Research Papers (META & LUCID)
  const paperMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.9,
  })
  const coverBlue = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    roughness: 0.7,
  })
  const coverAmber = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    roughness: 0.7,
  })
  group.add(createBox(0.32, 0.05, 0.42, paperMat, 0.04, 1.98, 0.08))
  group.add(createBox(0.33, 0.02, 0.43, coverBlue, 0.04, 2.015, 0.08))
  const topPaper = createBox(0.3, 0.045, 0.4, paperMat, 0.05, 2.05, 0.12)
  topPaper.rotation.y = 0.14
  group.add(topPaper)
  const topCover = createBox(0.31, 0.018, 0.41, coverAmber, 0.05, 2.08, 0.12)
  topCover.rotation.y = 0.14
  group.add(topCover)

  // Miniature Industrial Vibration Pump Sensor (META / XTRA homage)
  const sensorGroup = new THREE.Group()
  sensorGroup.position.set(0.04, 1.96, 0.68)
  const pumpBody = createCylinder(
    0.11,
    0.11,
    0.26,
    14,
    new THREE.MeshStandardMaterial({
      color: 0x0e7490,
      roughness: 0.4,
      metalness: 0.6,
    }),
    0,
    0.13,
    0,
  )
  pumpBody.rotation.x = Math.PI / 2
  sensorGroup.add(pumpBody)
  sensorGroup.add(createBox(0.24, 0.05, 0.28, metalMat, 0, 0.025, 0))
  const sensorLedMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x34d399,
    emissiveIntensity: 1.5,
  })
  sensorGroup.add(createBox(0.06, 0.08, 0.06, sensorLedMat, 0, 0.27, 0))
  group.add(sensorGroup)

  // Framed NVIDIA DLI Plaque mounted above shelf on left wall
  const dliTex = createDliPlaqueTexture()
  const plaqueFrame = createBox(0.06, 0.92, 1.56, metalMat, -0.24, 2.95, 0)
  group.add(plaqueFrame)
  const plaqueFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.48, 0.84),
    new THREE.MeshBasicMaterial({ map: dliTex }),
  )
  plaqueFace.rotation.y = Math.PI / 2
  plaqueFace.position.set(-0.205, 2.95, 0)
  group.add(plaqueFace)

  tagStation(group, 'research')

  return {
    group,
    update: (elapsed: number) => {
      medal.rotation.y = elapsed * 0.9
      sensorLedMat.emissiveIntensity = 0.7 + 0.9 * Math.abs(Math.sin(elapsed * 3.5))
    },
    dispose: () => {
      dliTex.dispose()
    },
  }
}

/** Cozy reading corner: bookshelf, CUHK framed crest, armchair, plant & warm floor lamp (About station). */
export function buildAboutStation(): UpdatableProp {
  const group = new THREE.Group()
  group.name = 'station-about'
  group.position.set(-2.35, 0, 2.35)

  const woodMat = new THREE.MeshStandardMaterial({
    color: 0x3f2e26,
    roughness: 0.8,
  })
  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.5,
    metalness: 0.6,
  })

  // Low bookshelf against left wall
  group.add(createBox(0.68, 1.24, 1.48, woodMat, -0.74, 0.62, 0))
  // Bookshelf cutouts / colorful book rows
  const bookColors = [0x22d3ee, 0xa855f7, 0xf59e0b, 0x34d399, 0x3b82f6, 0xf472b6]
  for (let row = 0; row < 2; row++) {
    for (let b = 0; b < 6; b++) {
      const h = 0.24 + ((b * 7 + row * 3) % 4) * 0.03
      group.add(
        createBox(
          0.32,
          h,
          0.11,
          new THREE.MeshStandardMaterial({
            color: bookColors[(b + row * 2) % bookColors.length],
            roughness: 0.7,
          }),
          -0.56,
          0.32 + row * 0.48 + h / 2,
          -0.48 + b * 0.18,
        ),
      )
    }
  }

  // CUHK Framed Crest above bookshelf on left wall
  const cuhkTex = createCuhkPlaqueTexture()
  group.add(createBox(0.06, 1.12, 0.94, frameMat, -1.09, 2.18, 0))
  const cuhkFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.86, 1.04),
    new THREE.MeshBasicMaterial({ map: cuhkTex }),
  )
  cuhkFace.rotation.y = Math.PI / 2
  cuhkFace.position.set(-1.055, 2.18, 0)
  group.add(cuhkFace)

  // Cozy Lounge Chair
  const fabricMat = new THREE.MeshStandardMaterial({
    color: 0x1e3a5f,
    roughness: 0.92,
  })
  const chair = new THREE.Group()
  chair.position.set(0.45, 0, -0.05)
  chair.rotation.y = 2.35
  chair.add(createBox(0.84, 0.34, 0.78, fabricMat, 0, 0.26, 0))
  chair.add(createBox(0.84, 0.58, 0.16, fabricMat, 0, 0.62, -0.32))
  chair.add(createBox(0.14, 0.42, 0.74, fabricMat, -0.38, 0.44, 0))
  chair.add(createBox(0.14, 0.42, 0.74, fabricMat, 0.38, 0.44, 0))
  group.add(chair)

  // Potted Plant
  const potMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    roughness: 0.85,
  })
  const leafMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    roughness: 0.7,
  })
  const plantGroup = new THREE.Group()
  plantGroup.position.set(-0.62, 0, 0.96)
  plantGroup.add(createCylinder(0.18, 0.13, 0.32, 12, potMat, 0, 0.16, 0))
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.42, 5), leafMat)
    leaf.position.set(Math.cos(angle) * 0.13, 0.48, Math.sin(angle) * 0.13)
    leaf.rotation.z = -Math.cos(angle) * 0.45
    leaf.rotation.x = Math.sin(angle) * 0.45
    plantGroup.add(leaf)
  }
  group.add(plantGroup)

  // Warm Floor Lamp beside bookshelf
  const lampGroup = new THREE.Group()
  lampGroup.position.set(-0.68, 0, -0.95)
  lampGroup.add(createCylinder(0.18, 0.2, 0.04, 16, frameMat, 0, 0.02, 0))
  lampGroup.add(createCylinder(0.025, 0.025, 1.55, 10, frameMat, 0, 0.8, 0))
  const shade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.26, 0.3, 16, 1, true),
    new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.85,
      side: THREE.DoubleSide,
      roughness: 0.5,
    }),
  )
  shade.position.set(0, 1.62, 0)
  lampGroup.add(shade)
  group.add(lampGroup)

  tagStation(group, 'about')

  return {
    group,
    update: (elapsed: number) => {
      plantGroup.rotation.y = Math.sin(elapsed * 0.8) * 0.04
    },
    dispose: () => {
      cuhkTex.dispose()
    },
  }
}

/** Retro cyberpunk contact intercom pedestal + floating beacon crystal (Contact station). */
export function buildContactStation(): UpdatableProp {
  const group = new THREE.Group()
  group.name = 'station-contact'
  group.position.set(2.55, 0, 1.55)
  // Face the isometric overview camera (+x, +z) so the neon PING ME screen is clearly visible.
  group.rotation.y = Math.PI * 0.25

  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x161b2e,
    roughness: 0.45,
    metalness: 0.65,
  })
  const pinkGlowMat = new THREE.MeshStandardMaterial({
    color: 0xf472b6,
    emissive: 0xf472b6,
    emissiveIntensity: 1.4,
    roughness: 0.2,
  })

  // Pedestal base & kiosk body
  group.add(createBox(0.92, 0.1, 0.64, bodyMat, 0, 0.05, 0))
  group.add(createBox(0.76, 1.24, 0.46, bodyMat, 0, 0.72, 0))
  group.add(createBox(0.8, 0.03, 0.5, pinkGlowMat, 0, 1.35, 0))

  // Neon "PING ME" screen
  const signTex = createContactSignTexture()
  const signScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.68, 0.32),
    new THREE.MeshBasicMaterial({ map: signTex }),
  )
  signScreen.position.set(0, 1.05, 0.235)
  group.add(signScreen)

  // Tactile arcade buttons on kiosk front
  const btnColors = [0x22d3ee, 0xa855f7, 0x34d399]
  btnColors.forEach((color, idx) => {
    group.add(
      createCylinder(
        0.045,
        0.05,
        0.04,
        12,
        new THREE.MeshStandardMaterial({
          color,
          emissive: color,
          emissiveIntensity: 0.9,
        }),
        -0.18 + idx * 0.18,
        0.72,
        0.24,
      ),
    )
  })

  // Floating rotating beacon crystal above kiosk
  const beacon = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.18, 0),
    new THREE.MeshStandardMaterial({
      color: 0xf472b6,
      emissive: 0xec4899,
      emissiveIntensity: 1.2,
      roughness: 0.15,
      metalness: 0.4,
    }),
  )
  beacon.position.set(0, 1.82, 0)
  group.add(beacon)

  tagStation(group, 'contact')

  return {
    group,
    update: (elapsed: number) => {
      beacon.position.y = 1.82 + Math.sin(elapsed * 2.4) * 0.08
      beacon.rotation.y = elapsed * 1.1
      beacon.rotation.x = Math.sin(elapsed * 1.3) * 0.2
    },
    dispose: () => {
      signTex.dispose()
    },
  }
}
