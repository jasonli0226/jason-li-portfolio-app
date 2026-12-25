import { useEffect, useRef } from 'react'
import type { ProjectedPin } from './DioramaEngine'
import { DioramaEngine } from './DioramaEngine'
import type { StationId } from './stations'
import { STATIONS } from './stations'

type DioramaCanvasProps = {
  activeStation: StationId | null
  hoveredStation: StationId | null
  onHoverStation: (id: StationId | null) => void
  onSelectStation: (id: StationId) => void
  onEngineReady: (engine: DioramaEngine | null) => void
  onWebGLError: () => void
}

export default function DioramaCanvas({
  activeStation,
  hoveredStation,
  onHoverStation,
  onSelectStation,
  onEngineReady,
  onWebGLError,
}: DioramaCanvasProps) {
  const hostRef = useRef<HTMLDivElement | null>(null)
  const pinElsRef = useRef<Partial<Record<StationId, HTMLButtonElement | null>>>(
    {},
  )
  const callbacksRef = useRef({
    onHoverStation,
    onSelectStation,
    onWebGLError,
  })

  useEffect(() => {
    callbacksRef.current = {
      onHoverStation,
      onSelectStation,
      onWebGLError,
    }
  }, [onHoverStation, onSelectStation, onWebGLError])

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    const applyPins = (pins: ProjectedPin[]) => {
      for (const pin of pins) {
        const el = pinElsRef.current[pin.id]
        if (!el) continue
        if (!pin.visible) {
          el.style.opacity = '0'
          el.style.visibility = 'hidden'
          el.style.pointerEvents = 'none'
          el.tabIndex = -1
          el.setAttribute('aria-hidden', 'true')
        } else {
          el.style.opacity = '1'
          el.style.visibility = 'visible'
          el.style.pointerEvents = 'auto'
          el.tabIndex = 0
          el.removeAttribute('aria-hidden')
          el.style.transform = `translate3d(${pin.x.toFixed(1)}px, ${pin.y.toFixed(1)}px, 0) translate(-50%, -100%)`
        }
      }
    }

    const engine = new DioramaEngine(host, {
      onHoverStation: (id) => callbacksRef.current.onHoverStation(id),
      onSelectStation: (id) => callbacksRef.current.onSelectStation(id),
      onPinsUpdate: applyPins,
      onWebGLError: () => callbacksRef.current.onWebGLError(),
    })

    onEngineReady(engine)

    return () => {
      onEngineReady(null)
      engine.dispose()
    }
  }, [onEngineReady])

  return (
    <div className="relative h-full w-full select-none overflow-hidden">
      <div
        ref={hostRef}
        role="img"
        className="h-full w-full"
        aria-label="Interactive 3D AI Lab Diorama. Use the station dock buttons or press keys 1 through 6 to open portfolio sections."
      />

      {/* Projected 3D hotspot pins updated via direct DOM transforms at 60fps */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {STATIONS.map((station) => {
          const isActive = activeStation === station.id
          const isHovered = hoveredStation === station.id

          return (
            <button
              key={station.id}
              ref={(el) => {
                pinElsRef.current[station.id] = el
              }}
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => onSelectStation(station.id)}
              onMouseEnter={() => onHoverStation(station.id)}
              onMouseLeave={() => onHoverStation(null)}
              style={{ opacity: 0, visibility: 'hidden' }}
              className={
                'absolute top-0 left-0 flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-semibold backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-150 will-change-transform ' +
                (isActive || isHovered
                  ? 'z-20 border-[var(--accent)] bg-[var(--header-bg)] text-[var(--text)] shadow-lg'
                  : 'z-10 border-[var(--line)] bg-[var(--header-bg)]/85 text-[var(--text-soft)] hover:text-[var(--text)]')
              }
            >
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{
                  backgroundColor: station.accent,
                  boxShadow:
                    isActive || isHovered
                      ? `0 0 8px ${station.accent}`
                      : 'none',
                }}
              />
              <span>{station.shortLabel}</span>
              {(isActive || isHovered) && (
                <span className="border-l border-[var(--line)] pl-1.5 text-[10px] font-medium text-[var(--accent)]">
                  {station.stat}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
