import * as THREE from 'three'
import type { UpdatableProp } from './helpers'
import { createBox, createCylinder, tagStation } from './helpers'

/** MLOps server rack + glowing Docker container swarm cubes (Skills station). */
export function buildServerRackStation(): UpdatableProp {
  const group = new THREE.Group()
  group.name = 'station-skills'
  group.position.set(2.3, 0, -2.25)

  const chassisMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.45,
    metalness: 0.7,
  })
  const bladeMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.5,
    metalness: 0.55,
  })
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.16,
    roughness: 0.15,
    metalness: 0.8,
  })

  // Main rack cabinet (1.1 x 2.75 x 0.92)
  group.add(createBox(1.12, 2.75, 0.92, chassisMat, 0, 1.375, 0))
  // Glass front face
  const frontGlass = createBox(0.98, 2.52, 0.02, glassMat, 0, 1.38, 0.46)
  frontGlass.castShadow = false
  group.add(frontGlass)

  // 6 server blades with blinking LEDs
  const ledMaterials: THREE.MeshStandardMaterial[] = []
  const ledColors = [0x22d3ee, 0xa855f7, 0x34d399, 0x38bdf8, 0xf59e0b, 0x22d3ee]

  for (let i = 0; i < 6; i++) {
    const y = 0.42 + i * 0.39
    group.add(createBox(0.92, 0.28, 0.82, bladeMat, 0, y, 0.03))
    // Horizontal vent slots bar
    group.add(createBox(0.54, 0.06, 0.03, chassisMat, -0.1, y, 0.445))

    const ledMat = new THREE.MeshStandardMaterial({
      color: ledColors[i],
      emissive: ledColors[i],
      emissiveIntensity: 1.5,
      roughness: 0.2,
    })
    ledMaterials.push(ledMat)
    group.add(createBox(0.08, 0.06, 0.03, ledMat, 0.34, y + 0.04, 0.445))
    group.add(createBox(0.06, 0.04, 0.03, ledMat, 0.23, y - 0.04, 0.445))
  }

  // Top violet crown accent bar
  group.add(
    createBox(
      1.04,
      0.04,
      0.04,
      new THREE.MeshStandardMaterial({
        color: 0xa855f7,
        emissive: 0xa855f7,
        emissiveIntensity: 1.4,
      }),
      0,
      2.76,
      0.44,
    ),
  )

  // Floating Docker Container Swarm Holo-Pad beside rack
  const padGroup = new THREE.Group()
  padGroup.position.set(-0.92, 0, 0.22)
  padGroup.add(createCylinder(0.42, 0.46, 0.08, 24, chassisMat, 0, 0.04, 0))
  padGroup.add(
    createCylinder(
      0.34,
      0.34,
      0.015,
      24,
      new THREE.MeshStandardMaterial({
        color: 0x22d3ee,
        emissive: 0x22d3ee,
        emissiveIntensity: 1.3,
      }),
      0,
      0.085,
      0,
    ),
  )

  const pods: THREE.Mesh[] = []
  const podSpecs = [
    { x: -0.16, y: 0.38, z: 0.08, color: 0x22d3ee },
    { x: 0.16, y: 0.46, z: -0.06, color: 0xa855f7 },
    { x: 0.0, y: 0.72, z: 0.04, color: 0x34d399 },
  ]
  for (const spec of podSpecs) {
    const pod = createBox(
      0.24,
      0.18,
      0.2,
      new THREE.MeshStandardMaterial({
        color: spec.color,
        emissive: spec.color,
        emissiveIntensity: 0.65,
        roughness: 0.3,
        metalness: 0.3,
      }),
      spec.x,
      spec.y,
      spec.z,
    )
    padGroup.add(pod)
    pods.push(pod)
  }
  group.add(padGroup)

  tagStation(group, 'skills')

  return {
    group,
    update: (elapsed: number) => {
      ledMaterials.forEach((mat, idx) => {
        const wave = 0.55 + 0.45 * Math.sin(elapsed * (3.2 + idx * 0.7) + idx)
        mat.emissiveIntensity = 0.4 + wave * 1.4
      })
      pods.forEach((pod, idx) => {
        const baseY = podSpecs[idx].y
        pod.position.y = baseY + Math.sin(elapsed * 2.1 + idx * 2.1) * 0.045
        pod.rotation.y = elapsed * (0.45 + idx * 0.12)
      })
    },
  }
}
