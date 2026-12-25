import { useCallback, useEffect, useRef, useState } from 'react'
import { useViewMode } from '../context/ViewModeContext'
import DioramaCanvas from './DioramaCanvas'
import type { DioramaEngine } from './DioramaEngine'
import DioramaHUD from './DioramaHUD'
import StationDrawer from './StationDrawer'
import type { StationId } from './stations'
import { STATIONS } from './stations'

export default function DioramaExperience() {
  const { setViewMode } = useViewMode()
  const engineRef = useRef<DioramaEngine | null>(null)
  const [activeStation, setActiveStation] = useState<StationId | null>(null)
  const [hoveredStation, setHoveredStation] = useState<StationId | null>(null)

  const handleEngineReady = useCallback((engine: DioramaEngine | null) => {
    engineRef.current = engine
  }, [])

  const handleSelectStation = useCallback((id: StationId) => {
    setActiveStation(id)
    engineRef.current?.setDrawerOpen(true)
    engineRef.current?.focusStation(id)
  }, [])

  const handleCloseDrawer = useCallback(() => {
    setActiveStation(null)
    engineRef.current?.setDrawerOpen(false)
    engineRef.current?.resetCamera()
  }, [])

  const handleResetCamera = useCallback(() => {
    setActiveStation(null)
    engineRef.current?.setDrawerOpen(false)
    engineRef.current?.resetCamera()
  }, [])

  const handleHoverStation = useCallback((id: StationId | null) => {
    setHoveredStation(id)
    engineRef.current?.setHoveredStationExternal(id)
  }, [])

  const handleWebGLError = useCallback(() => {
    setViewMode('classic')
  }, [setViewMode])

  const handleSwitchToClassic = useCallback(() => {
    setViewMode('classic')
  }, [setViewMode])

  // Keyboard shortcuts: 1-6 jump to stations, R resets camera
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return

      const matched = STATIONS.find((s) => s.shortcut === e.key)
      if (matched) {
        e.preventDefault()
        handleSelectStation(matched.id)
        return
      }
      if (e.key === 'r' || e.key === 'R') {
        e.preventDefault()
        handleResetCamera()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleSelectStation, handleResetCamera])

  return (
    <div className="relative h-dvh w-screen overflow-hidden bg-[var(--bg-base)]">
      <DioramaCanvas
        activeStation={activeStation}
        hoveredStation={hoveredStation}
        onHoverStation={handleHoverStation}
        onSelectStation={handleSelectStation}
        onEngineReady={handleEngineReady}
        onWebGLError={handleWebGLError}
      />

      <DioramaHUD
        activeStation={activeStation}
        hoveredStation={hoveredStation}
        onSelectStation={handleSelectStation}
        onHoverStation={handleHoverStation}
        onResetCamera={handleResetCamera}
        onSwitchToClassic={handleSwitchToClassic}
      />

      <StationDrawer
        stationId={activeStation}
        onClose={handleCloseDrawer}
        onSelectStation={handleSelectStation}
      />
    </div>
  )
}
