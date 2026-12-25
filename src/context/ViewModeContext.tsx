import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

export type ViewMode = '3d' | 'classic'
export type FallbackReason =
  | 'reduced-motion'
  | 'no-webgl'
  | 'mobile-viewport'
  | 'save-data'
  | null

const VIEW_STORAGE_KEY = 'portfolio-view'
const MIN_3D_DEFAULT_WIDTH = 768

type ViewModeContextValue = {
  viewMode: ViewMode
  setViewMode: (mode: ViewMode) => void
  toggleViewMode: () => void
  webglSupported: boolean
  fallbackReason: FallbackReason
}

const ViewModeContext = createContext<ViewModeContextValue | null>(null)

export function detectWebGLSupport(): boolean {
  if (typeof document === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl')
    return Boolean(gl)
  } catch {
    return false
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function prefersSaveData(): boolean {
  if (typeof navigator === 'undefined') return false
  const conn = (
    navigator as Navigator & { connection?: { saveData?: boolean } }
  ).connection
  return Boolean(conn?.saveData)
}

function getQueryViewOverride(): ViewMode | null {
  if (typeof window === 'undefined') return null
  const param = new URLSearchParams(window.location.search).get('view')
  return param === '3d' || param === 'classic' ? param : null
}

function getStoredViewMode(): ViewMode | null {
  if (typeof window === 'undefined') return null
  try {
    const stored = window.localStorage.getItem(VIEW_STORAGE_KEY)
    return stored === '3d' || stored === 'classic' ? stored : null
  } catch {
    return null
  }
}

export function ViewModeProvider({ children }: { children: React.ReactNode }) {
  // Default to 'classic' during SSR/prerender so crawlers and no-JS clients receive full portfolio HTML.
  const [viewMode, setViewModeState] = useState<ViewMode>('classic')
  const [webglSupported, setWebglSupported] = useState<boolean>(true)
  const [fallbackReason, setFallbackReason] = useState<FallbackReason>(null)

  useEffect(() => {
    const hasWebGL = detectWebGLSupport()
    setWebglSupported(hasWebGL)

    if (!hasWebGL) {
      setFallbackReason('no-webgl')
      setViewModeState('classic')
      return
    }

    const queryOverride = getQueryViewOverride()
    if (queryOverride) {
      setViewModeState(queryOverride)
      return
    }

    const stored = getStoredViewMode()
    if (stored) {
      setViewModeState(stored)
      return
    }

    if (prefersReducedMotion()) {
      setFallbackReason('reduced-motion')
      setViewModeState('classic')
      return
    }

    if (prefersSaveData()) {
      setFallbackReason('save-data')
      setViewModeState('classic')
      return
    }

    if (window.innerWidth < MIN_3D_DEFAULT_WIDTH) {
      setFallbackReason('mobile-viewport')
      setViewModeState('classic')
      return
    }

    setViewModeState('3d')
  }, [])

  const setViewMode = useCallback(
    (mode: ViewMode) => {
      if (mode === '3d' && !webglSupported) return
      setViewModeState(mode)
      try {
        window.localStorage.setItem(VIEW_STORAGE_KEY, mode)
      } catch {
        // Ignore storage write errors in restricted browsing contexts.
      }
    },
    [webglSupported],
  )

  const toggleViewMode = useCallback(() => {
    setViewMode(viewMode === '3d' ? 'classic' : '3d')
  }, [viewMode, setViewMode])

  const value = useMemo<ViewModeContextValue>(
    () => ({
      viewMode,
      setViewMode,
      toggleViewMode,
      webglSupported,
      fallbackReason,
    }),
    [viewMode, setViewMode, toggleViewMode, webglSupported, fallbackReason],
  )

  return (
    <ViewModeContext.Provider value={value}>
      {children}
    </ViewModeContext.Provider>
  )
}

export function useViewMode(): ViewModeContextValue {
  const ctx = useContext(ViewModeContext)
  if (!ctx) {
    throw new Error('useViewMode must be used within a ViewModeProvider')
  }
  return ctx
}
