import * as THREE from 'three'
import {
  createSwarmMonitorTexture,
  createTerminalMonitorTexture,
} from '../canvasTextures'
import type { UpdatableProp } from './helpers'
import { createBox, createCylinder, tagStation } from './helpers'

/** Workstation desk with dual animated monitors, coding cat mascot, keyboard, mug, and chair. */
export function buildDeskStation(): UpdatableProp {
  const group = new THREE.Group()
  group.name = 'station-projects'
  group.position.set(-1.35, 0, -2.05)

  const deskTopMat = new THREE.MeshStandardMaterial({
    color: 0x20293b,
    roughness: 0.55,
    metalness: 0.2,
  })
  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.5,
    metalness: 0.65,
  })
  const cyanGlowMat = new THREE.MeshStandardMaterial({
    color: 0x22d3ee,
    emissive: 0x22d3ee,
    emissiveIntensity: 1.4,
    roughness: 0.25,
  })
  const violetGlowMat = new THREE.MeshStandardMaterial({
    color: 0xa855f7,
    emissive: 0xa855f7,
    emissiveIntensity: 1.15,
    roughness: 0.3,
  })

  // Tabletop + legs + under-desk LED strip
  group.add(createBox(2.45, 0.08, 1.08, deskTopMat, 0, 0.94, 0))
  group.add(createBox(2.38, 0.03, 0.04, cyanGlowMat, 0, 0.89, -0.52))
  const legPositions: [number, number][] = [
    [-1.12, -0.45],
    [1.12, -0.45],
    [-1.12, 0.45],
    [1.12, 0.45],
  ]
  for (const [lx, lz] of legPositions) {
    group.add(createBox(0.08, 0.9, 0.08, frameMat, lx, 0.45, lz))
  }
  // Desk mat
  group.add(
    createBox(
      1.35,
      0.012,
      0.56,
      new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.9 }),
      0.1,
      0.986,
      0.14,
    ),
  )

  // Dual monitor stand
  group.add(createCylinder(0.035, 0.045, 0.55, 12, frameMat, 0.15, 1.25, -0.34))
  group.add(createBox(0.32, 0.025, 0.24, frameMat, 0.15, 0.99, -0.34))

  // Left Monitor (jas-agent terminal)
  const leftScreenHandle = createTerminalMonitorTexture()
  const leftMonitor = new THREE.Group()
  leftMonitor.position.set(-0.28, 1.54, -0.25)
  leftMonitor.rotation.y = 0.18
  leftMonitor.add(createBox(0.92, 0.58, 0.05, frameMat, 0, 0, 0))
  const leftPane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.86, 0.52),
    new THREE.MeshBasicMaterial({ map: leftScreenHandle.texture }),
  )
  leftPane.position.z = 0.027
  leftMonitor.add(leftPane)
  group.add(leftMonitor)

  // Right Monitor (Clawix swarm topology)
  const rightScreenHandle = createSwarmMonitorTexture()
  const rightMonitor = new THREE.Group()
  rightMonitor.position.set(0.62, 1.54, -0.22)
  rightMonitor.rotation.y = -0.22
  rightMonitor.add(createBox(0.92, 0.58, 0.05, frameMat, 0, 0, 0))
  const rightPane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.86, 0.52),
    new THREE.MeshBasicMaterial({ map: rightScreenHandle.texture }),
  )
  rightPane.position.z = 0.027
  rightMonitor.add(rightPane)
  group.add(rightMonitor)

  // Mechanical keyboard + RGB underglow + mouse
  group.add(createBox(0.56, 0.03, 0.2, frameMat, 0.08, 1.01, 0.18))
  group.add(createBox(0.54, 0.012, 0.18, violetGlowMat, 0.08, 0.996, 0.18))
  group.add(createBox(0.09, 0.032, 0.14, frameMat, 0.54, 1.01, 0.2))

  // Coffee mug + rising steam spheres
  const mugMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.3,
  })
  group.add(createCylinder(0.065, 0.058, 0.13, 14, mugMat, 0.92, 1.05, 0.18))
  group.add(
    createCylinder(
      0.056,
      0.056,
      0.01,
      14,
      new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.4 }),
      0.92,
      1.11,
      0.18,
    ),
  )
  const steamMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.45,
    roughness: 1,
  })
  const steamPuffs: THREE.Mesh[] = []
  for (let i = 0; i < 3; i++) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), steamMat)
    puff.position.set(0.92, 1.18 + i * 0.09, 0.18)
    group.add(puff)
    steamPuffs.push(puff)
  }

  // Stylized Coding Cat Mascot (nod to about-cat.webp!) sitting on left side of desk
  const catGroup = new THREE.Group()
  catGroup.position.set(-0.88, 0.98, 0.05)
  catGroup.rotation.y = 0.42

  const catFurMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    roughness: 0.85,
  })
  const catBellyMat = new THREE.MeshStandardMaterial({
    color: 0xfef3c7,
    roughness: 0.9,
  })
  const glassesMat = new THREE.MeshStandardMaterial({
    color: 0x22d3ee,
    emissive: 0x06b6d4,
    emissiveIntensity: 0.9,
    roughness: 0.2,
    metalness: 0.5,
  })

  // Cat body + chest + paws
  catGroup.add(createBox(0.24, 0.28, 0.22, catFurMat, 0, 0.14, 0))
  catGroup.add(createBox(0.14, 0.18, 0.02, catBellyMat, 0, 0.13, 0.11))
  const leftPaw = createBox(0.06, 0.05, 0.12, catBellyMat, -0.07, 0.04, 0.14)
  const rightPaw = createBox(0.06, 0.05, 0.12, catBellyMat, 0.07, 0.04, 0.14)
  catGroup.add(leftPaw, rightPaw)

  // Cat head + ears + glasses
  const catHead = new THREE.Group()
  catHead.position.set(0, 0.36, 0.02)
  catHead.add(createBox(0.24, 0.2, 0.21, catFurMat, 0, 0, 0))
  const earGeo = new THREE.ConeGeometry(0.055, 0.11, 4)
  const leftEar = new THREE.Mesh(earGeo, catFurMat)
  leftEar.position.set(-0.08, 0.14, 0)
  const rightEar = new THREE.Mesh(earGeo, catFurMat)
  rightEar.position.set(0.08, 0.14, 0)
  catHead.add(leftEar, rightEar)

  // Glowing cyan glasses frames
  catHead.add(createBox(0.08, 0.06, 0.02, glassesMat, -0.055, 0.01, 0.11))
  catHead.add(createBox(0.08, 0.06, 0.02, glassesMat, 0.055, 0.01, 0.11))
  catHead.add(createBox(0.04, 0.015, 0.02, glassesMat, 0, 0.015, 0.11))
  catGroup.add(catHead)

  // Cute mini laptop in front of cat
  catGroup.add(createBox(0.24, 0.018, 0.16, frameMat, 0, 0.01, 0.25))
  const catScreen = createBox(0.24, 0.14, 0.015, frameMat, 0, 0.08, 0.32)
  catScreen.rotation.x = -0.25
  catGroup.add(catScreen)
  const catScreenGlow = createBox(0.21, 0.11, 0.008, cyanGlowMat, 0, 0.08, 0.312)
  catScreenGlow.rotation.x = -0.25
  catGroup.add(catScreenGlow)
  group.add(catGroup)

  // Swivel chair tucked in front of desk
  const chairGroup = new THREE.Group()
  chairGroup.position.set(0.1, 0, 1.05)
  chairGroup.rotation.y = 0.25
  const chairMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.75,
  })
  chairGroup.add(createCylinder(0.04, 0.04, 0.44, 10, frameMat, 0, 0.24, 0))
  chairGroup.add(createCylinder(0.32, 0.34, 0.05, 5, frameMat, 0, 0.04, 0))
  chairGroup.add(createBox(0.56, 0.09, 0.54, chairMat, 0, 0.48, 0))
  chairGroup.add(createBox(0.54, 0.68, 0.09, chairMat, 0, 0.85, 0.24))
  chairGroup.add(createBox(0.46, 0.05, 0.03, cyanGlowMat, 0, 1.05, 0.21))
  group.add(chairGroup)

  tagStation(group, 'projects')

  return {
    group,
    update: (elapsed: number) => {
      leftScreenHandle.update(elapsed)
      rightScreenHandle.update(elapsed)

      // Gentle cat head nod & typing paws
      catHead.rotation.z = Math.sin(elapsed * 2.1) * 0.06
      catHead.rotation.x = Math.sin(elapsed * 3.4) * 0.04
      leftPaw.position.y = 0.04 + Math.max(0, Math.sin(elapsed * 10)) * 0.018
      rightPaw.position.y =
        0.04 + Math.max(0, Math.sin(elapsed * 10 + Math.PI)) * 0.018

      // Rising coffee steam puffs
      steamPuffs.forEach((puff, idx) => {
        const phase = (elapsed * 0.55 + idx / 3) % 1
        puff.position.y = 1.16 + phase * 0.36
        puff.position.x = 0.92 + Math.sin(elapsed * 2 + idx) * 0.025
        const scale = 0.6 + phase * 0.85
        puff.scale.setScalar(scale)
      })
    },
    dispose: () => {
      leftScreenHandle.dispose()
      rightScreenHandle.dispose()
    },
  }
}
