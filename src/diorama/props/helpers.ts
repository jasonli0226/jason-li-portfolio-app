import * as THREE from 'three'
import type { StationId } from '../stations'

export type UpdatableProp = {
  group: THREE.Group
  update: (elapsed: number) => void
  dispose?: () => void
}

/** Tags every mesh in a subtree with its stationId for raycasting and enables shadows. */
export function tagStation(
  root: THREE.Object3D,
  stationId: StationId,
  castShadow = true,
  receiveShadow = true,
): void {
  root.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.userData.stationId = stationId
      child.castShadow = castShadow
      child.receiveShadow = receiveShadow
    }
  })
}

export function createBox(
  w: number,
  h: number,
  d: number,
  material: THREE.Material,
  x = 0,
  y = 0,
  z = 0,
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material)
  mesh.position.set(x, y, z)
  mesh.castShadow = true
  mesh.receiveShadow = true
  return mesh
}

export function createCylinder(
  rt: number,
  rb: number,
  h: number,
  segments: number,
  material: THREE.Material,
  x = 0,
  y = 0,
  z = 0,
): THREE.Mesh {
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(rt, rb, h, segments),
    material,
  )
  mesh.position.set(x, y, z)
  mesh.castShadow = true
  mesh.receiveShadow = true
  return mesh
}
