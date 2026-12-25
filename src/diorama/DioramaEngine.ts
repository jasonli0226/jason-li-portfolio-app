import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { buildDeskStation } from './props/deskStation'
import {
  buildAboutStation,
  buildContactStation,
  buildResearchStation,
} from './props/roomStations'
import { buildServerRackStation } from './props/serverRack'
import { buildRoomShell } from './roomShell'
import type { StationId } from './stations'
import { OVERVIEW_CAMERA, STATIONS, STATION_BY_ID } from './stations'
import type { DioramaTheme } from './themePalette'
import { DIORAMA_PALETTES, readDocumentTheme } from './themePalette'

export type ProjectedPin = {
  id: StationId
  x: number
  y: number
  visible: boolean
}

export type DioramaCallbacks = {
  onHoverStation: (stationId: StationId | null) => void
  onSelectStation: (stationId: StationId) => void
  onPinsUpdate: (pins: ProjectedPin[]) => void
  onWebGLError?: () => void
}

type CameraTween = {
  fromPos: THREE.Vector3
  toPos: THREE.Vector3
  fromTarget: THREE.Vector3
  toTarget: THREE.Vector3
  startTime: number
  duration: number
}

export class DioramaEngine {
  private container: HTMLElement
  private callbacks: DioramaCallbacks
  private renderer: THREE.WebGLRenderer | null = null
  private scene: THREE.Scene | null = null
  private camera!: THREE.PerspectiveCamera
  private controls: OrbitControls | null = null
  private raycaster = new THREE.Raycaster()
  private pointer = new THREE.Vector2(-10, -10)
  private clock = new THREE.Clock()

  private stationGroups = new Map<StationId, THREE.Group>()
  private hoverRings = new Map<StationId, THREE.Mesh>()
  private updatables: Array<(elapsed: number) => void> = []
  private disposables: Array<() => void> = []

  private ambientLight!: THREE.AmbientLight
  private hemiLight!: THREE.HemisphereLight
  private keyLight!: THREE.DirectionalLight
  private cyanLight!: THREE.PointLight
  private violetLight!: THREE.PointLight
  private lampLight!: THREE.PointLight
  private roomApplyTheme!: (theme: DioramaTheme) => void

  private hoveredStation: StationId | null = null
  private activeStation: StationId | null = null
  private tween: CameraTween | null = null
  private rafId = 0
  private disposed = false
  private tabHidden = false
  private drawerPaused = false
  private clockOffset = 0

  private downX = 0
  private downY = 0
  private resizeObserver: ResizeObserver | null = null
  private themeObserver: MutationObserver | null = null

  private readonly tmpVec = new THREE.Vector3()
  private readonly anchorVectors = new Map<StationId, THREE.Vector3>()

  constructor(container: HTMLElement, callbacks: DioramaCallbacks) {
    this.container = container
    this.callbacks = callbacks

    for (const s of STATIONS) {
      this.anchorVectors.set(s.id, new THREE.Vector3(...s.labelAnchor))
    }

    this.init()
  }

  private init(): void {
    const width = Math.max(1, this.container.clientWidth)
    const height = Math.max(1, this.container.clientHeight)
    const initialTheme = readDocumentTheme()
    const palette = DIORAMA_PALETTES[initialTheme]

    try {
      this.renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'default',
      })
    } catch {
      this.callbacks.onWebGLError?.()
      return
    }

    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    this.renderer.setSize(width, height)
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.08
    this.renderer.domElement.style.display = 'block'
    this.renderer.domElement.style.width = '100%'
    this.renderer.domElement.style.height = '100%'
    this.container.appendChild(this.renderer.domElement)

    this.scene = new THREE.Scene()
    this.scene.background = new THREE.Color(palette.background)
    this.scene.fog = new THREE.FogExp2(palette.fog, 0.022)

    const aspect = width / height
    const zoomScale = aspect < 1 ? Math.min(1.42, 1 / Math.max(aspect, 0.65)) : 1
    this.camera = new THREE.PerspectiveCamera(38, aspect, 0.1, 60)
    this.camera.position.set(
      OVERVIEW_CAMERA.position[0] * zoomScale,
      OVERVIEW_CAMERA.position[1] * zoomScale,
      OVERVIEW_CAMERA.position[2] * zoomScale,
    )

    this.controls = new OrbitControls(this.camera, this.renderer.domElement)
    this.controls.target.set(...OVERVIEW_CAMERA.target)
    this.controls.enableDamping = true
    this.controls.dampingFactor = 0.065
    this.controls.enablePan = false
    this.controls.minDistance = 4.6
    this.controls.maxDistance = 20
    this.controls.minPolarAngle = 0.32
    this.controls.maxPolarAngle = Math.PI / 2 - 0.08
    this.controls.minAzimuthAngle = -0.14
    this.controls.maxAzimuthAngle = Math.PI / 2 + 0.14
    this.controls.addEventListener('start', () => {
      // Cancel any programmatic camera focus as soon as the user orbits manually.
      this.tween = null
    })

    this.setupLights(palette)
    this.buildWorld(initialTheme)
    this.bindEvents()
    this.animate()
  }

  private setupLights(palette: (typeof DIORAMA_PALETTES)['dark']): void {
    if (!this.scene) return
    this.ambientLight = new THREE.AmbientLight(
      palette.ambientColor,
      palette.ambientIntensity,
    )
    this.scene.add(this.ambientLight)

    this.hemiLight = new THREE.HemisphereLight(
      palette.hemiSky,
      palette.hemiGround,
      palette.hemiIntensity,
    )
    this.scene.add(this.hemiLight)

    this.keyLight = new THREE.DirectionalLight(
      palette.keyLightColor,
      palette.keyLightIntensity,
    )
    this.keyLight.position.set(7.5, 11.5, 6.5)
    this.keyLight.castShadow = true
    const shadowSize = Math.max(this.container.clientWidth, this.container.clientHeight) < 1024 ? 1024 : 2048
    this.keyLight.shadow.mapSize.set(shadowSize, shadowSize)
    this.keyLight.shadow.camera.near = 1
    this.keyLight.shadow.camera.far = 30
    this.keyLight.shadow.camera.left = -6.5
    this.keyLight.shadow.camera.right = 6.5
    this.keyLight.shadow.camera.top = 6.5
    this.keyLight.shadow.camera.bottom = -6.5
    this.keyLight.shadow.bias = -0.0005
    this.scene.add(this.keyLight)

    // Cozy cyberpunk accent lights
    this.cyanLight = new THREE.PointLight(0x22d3ee, palette.cyanFillIntensity, 7.5)
    this.cyanLight.position.set(-1.1, 2.2, -1.6)
    this.scene.add(this.cyanLight)

    this.violetLight = new THREE.PointLight(
      0xa855f7,
      palette.violetFillIntensity,
      7,
    )
    this.violetLight.position.set(2.1, 2.5, -1.7)
    this.scene.add(this.violetLight)

    this.lampLight = new THREE.PointLight(0xf59e0b, palette.lampIntensity, 6.5)
    this.lampLight.position.set(-2.95, 1.8, 1.4)
    this.scene.add(this.lampLight)
  }

  private buildWorld(initialTheme: DioramaTheme): void {
    if (!this.scene) return
    const shell = buildRoomShell(initialTheme)
    this.scene.add(shell.group)
    this.stationGroups.set('experience', shell.experienceGroup)
    this.updatables.push(shell.update)
    this.disposables.push(shell.dispose)
    this.roomApplyTheme = shell.applyTheme

    const desk = buildDeskStation()
    const rack = buildServerRackStation()
    const research = buildResearchStation()
    const about = buildAboutStation()
    const contact = buildContactStation()

    const props: Array<[StationId, ReturnType<typeof buildDeskStation>]> = [
      ['projects', desk],
      ['skills', rack],
      ['research', research],
      ['about', about],
      ['contact', contact],
    ]

    for (const [id, prop] of props) {
      this.scene.add(prop.group)
      this.stationGroups.set(id, prop.group)
      this.updatables.push(prop.update)
      if (prop.dispose) this.disposables.push(prop.dispose)
    }

    // Subtle glowing floor highlight rings for floor-based stations
    const ringCoords: Partial<Record<StationId, [number, number, number]>> = {
      projects: [-1.3, 0.025, -1.85],
      skills: [2.1, 0.025, -2.2],
      about: [-2.25, 0.025, 2.3],
      contact: [2.55, 0.025, 1.45],
    }

    for (const station of STATIONS) {
      const pos = ringCoords[station.id]
      if (!pos) continue
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.65, 0.74, 36),
        new THREE.MeshBasicMaterial({
          color: station.accent,
          transparent: true,
          opacity: 0.0,
          side: THREE.DoubleSide,
        }),
      )
      ring.rotation.x = -Math.PI / 2
      ring.position.set(...pos)
      this.scene.add(ring)
      this.hoverRings.set(station.id, ring)
    }
  }

  private bindEvents(): void {
    if (!this.renderer) return
    const dom = this.renderer.domElement

    const onPointerMove = (e: PointerEvent) => {
      const rect = dom.getBoundingClientRect()
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
      this.updateHover()
    }

    const onPointerDown = (e: PointerEvent) => {
      this.downX = e.clientX
      this.downY = e.clientY
    }

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - this.downX, e.clientY - this.downY)
      if (dist > 6) return
      const rect = dom.getBoundingClientRect()
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
      const hit = this.pickStation()
      if (hit) {
        this.focusStation(hit)
        this.callbacks.onSelectStation(hit)
      }
    }

    const onPointerLeave = () => {
      if (this.hoveredStation !== null) {
        this.hoveredStation = null
        dom.style.cursor = 'grab'
        this.callbacks.onHoverStation(null)
      }
    }

    dom.style.cursor = 'grab'
    dom.addEventListener('pointermove', onPointerMove)
    dom.addEventListener('pointerdown', onPointerDown)
    dom.addEventListener('pointerup', onPointerUp)
    dom.addEventListener('pointerleave', onPointerLeave)

    const onVisibilityChange = () => {
      this.tabHidden = document.visibilityState === 'hidden'
      if (this.tabHidden) {
        this.clockOffset += this.clock.getElapsedTime()
        this.clock.stop()
        this.stopLoop()
      } else {
        this.clock.start()
        this.ensureLoop()
      }
    }

    document.addEventListener('visibilitychange', onVisibilityChange)

    this.disposables.push(() => {
      dom.removeEventListener('pointermove', onPointerMove)
      dom.removeEventListener('pointerdown', onPointerDown)
      dom.removeEventListener('pointerup', onPointerUp)
      dom.removeEventListener('pointerleave', onPointerLeave)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    })

    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.handleResize())
      this.resizeObserver.observe(this.container)
    }

    if (typeof MutationObserver !== 'undefined') {
      this.themeObserver = new MutationObserver(() => {
        this.applyTheme(readDocumentTheme())
      })
      this.themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class', 'data-theme'],
      })
    }
  }

  private pickStation(): StationId | null {
    this.raycaster.setFromCamera(this.pointer, this.camera)
    const roots = Array.from(this.stationGroups.values())
    const hits = this.raycaster.intersectObjects(roots, true)
    for (const hit of hits) {
      const id = hit.object.userData.stationId as StationId | undefined
      if (id) return id
    }
    return null
  }

  private updateHover(): void {
    if (!this.renderer) return
    const hit = this.pickStation()
    if (hit !== this.hoveredStation) {
      this.hoveredStation = hit
      this.renderer.domElement.style.cursor = hit ? 'pointer' : 'grab'
      this.callbacks.onHoverStation(hit)
    }
  }

  public focusStation(id: StationId): void {
    if (!this.controls) return
    this.activeStation = id
    this.tween = {
      fromPos: this.camera.position.clone(),
      toPos: new THREE.Vector3(...STATION_BY_ID[id].cameraPosition),
      fromTarget: this.controls.target.clone(),
      toTarget: new THREE.Vector3(...STATION_BY_ID[id].cameraTarget),
      startTime: performance.now(),
      duration: 720,
    }
    this.ensureLoop()
  }

  public resetCamera(): void {
    if (!this.controls) return
    this.activeStation = null
    this.tween = {
      fromPos: this.camera.position.clone(),
      toPos: new THREE.Vector3(...OVERVIEW_CAMERA.position),
      fromTarget: this.controls.target.clone(),
      toTarget: new THREE.Vector3(...OVERVIEW_CAMERA.target),
      startTime: performance.now(),
      duration: 760,
    }
    this.ensureLoop()
  }

  public setDrawerOpen(open: boolean): void {
    this.drawerPaused = open
    if (open) {
      if (this.tween === null) {
        this.stopLoop()
      }
    } else {
      this.ensureLoop()
    }
  }

  public setHoveredStationExternal(id: StationId | null): void {
    this.hoveredStation = id
  }

  public applyTheme(theme: DioramaTheme): void {
    if (!this.scene) return
    const p = DIORAMA_PALETTES[theme]
    if (this.scene.background instanceof THREE.Color) {
      this.scene.background.setHex(p.background)
    } else {
      this.scene.background = new THREE.Color(p.background)
    }
    if (this.scene.fog instanceof THREE.FogExp2) {
      this.scene.fog.color.setHex(p.fog)
    } else {
      this.scene.fog = new THREE.FogExp2(p.fog, 0.022)
    }
    this.ambientLight.color.setHex(p.ambientColor)
    this.ambientLight.intensity = p.ambientIntensity
    this.hemiLight.color.setHex(p.hemiSky)
    this.hemiLight.groundColor.setHex(p.hemiGround)
    this.hemiLight.intensity = p.hemiIntensity
    this.keyLight.color.setHex(p.keyLightColor)
    this.keyLight.intensity = p.keyLightIntensity
    this.cyanLight.intensity = p.cyanFillIntensity
    this.violetLight.intensity = p.violetFillIntensity
    this.lampLight.intensity = p.lampIntensity
    this.roomApplyTheme(theme)
    if (this.rafId === 0 && this.renderer) {
      this.renderer.render(this.scene, this.camera)
    }
  }

  private handleResize(): void {
    if (this.disposed || !this.renderer) return
    const width = Math.max(1, this.container.clientWidth)
    const height = Math.max(1, this.container.clientHeight)
    this.camera.aspect = width / height
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(width, height)
  }

  private projectPins(): void {
    const width = this.container.clientWidth
    const height = this.container.clientHeight
    if (width === 0 || height === 0) return

    const pins: ProjectedPin[] = STATIONS.map((s) => {
      const anchor = this.anchorVectors.get(s.id)!
      this.tmpVec.copy(anchor).project(this.camera)
      const visible =
        this.tmpVec.z >= -1 &&
        this.tmpVec.z <= 1 &&
        this.tmpVec.x >= -1.05 &&
        this.tmpVec.x <= 1.05 &&
        this.tmpVec.y >= -1.05 &&
        this.tmpVec.y <= 1.05
      return {
        id: s.id,
        x: (this.tmpVec.x * 0.5 + 0.5) * width,
        y: (-this.tmpVec.y * 0.5 + 0.5) * height,
        visible,
      }
    })

    this.callbacks.onPinsUpdate(pins)
  }

  private stopLoop(): void {
    if (this.rafId !== 0) {
      cancelAnimationFrame(this.rafId)
      this.rafId = 0
    }
  }

  private ensureLoop(): void {
    if (this.disposed || this.tabHidden || this.rafId !== 0) return
    this.rafId = requestAnimationFrame(this.animate)
  }

  private animate = (): void => {
    this.rafId = 0
    if (this.disposed || !this.renderer || !this.scene || !this.controls) return
    if (this.tabHidden) return

    const elapsed = this.clockOffset + this.clock.getElapsedTime()

    if (this.tween) {
      const t = Math.min(1, (performance.now() - this.tween.startTime) / this.tween.duration)
      // Cubic ease-out
      const ease = 1 - Math.pow(1 - t, 3)
      this.camera.position.lerpVectors(this.tween.fromPos, this.tween.toPos, ease)
      this.controls.target.lerpVectors(
        this.tween.fromTarget,
        this.tween.toTarget,
        ease,
      )
      if (t >= 1) this.tween = null
    }

    for (const update of this.updatables) {
      update(elapsed)
    }

    // Smoothly animate highlight rings for hovered/active stations
    this.hoverRings.forEach((ring, id) => {
      const mat = ring.material as THREE.MeshBasicMaterial
      const emphasized = id === this.hoveredStation || id === this.activeStation
      const targetOpacity = emphasized ? 0.55 + Math.sin(elapsed * 4) * 0.15 : 0
      mat.opacity += (targetOpacity - mat.opacity) * 0.14
      const scale = emphasized ? 1 + Math.sin(elapsed * 3) * 0.04 : 0.92
      ring.scale.setScalar(scale)
    })

    this.controls.update()
    this.renderer.render(this.scene, this.camera)
    this.projectPins()

    // Pause idle rendering once camera zoom completes while the modal drawer covers the scene.
    if (!this.drawerPaused || this.tween !== null) {
      this.rafId = requestAnimationFrame(this.animate)
    }
  }

  public dispose(): void {
    this.disposed = true
    cancelAnimationFrame(this.rafId)
    this.resizeObserver?.disconnect()
    this.themeObserver?.disconnect()
    this.controls?.dispose()

    for (const fn of this.disposables) fn()

    this.scene?.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose()
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose())
        } else {
          obj.material.dispose()
        }
      }
    })

    this.renderer?.dispose()
    if (this.renderer?.domElement.parentElement === this.container) {
      this.container.removeChild(this.renderer.domElement)
    }
  }
}
