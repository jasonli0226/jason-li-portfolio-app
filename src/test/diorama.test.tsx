import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ViewModeProvider, useViewMode } from '../context/ViewModeContext'
import DioramaHUD from '../diorama/DioramaHUD'
import StationDrawer from '../diorama/StationDrawer'
import { STATIONS } from '../diorama/stations'

function ViewModeProbe() {
  const { viewMode, setViewMode, fallbackReason, webglSupported } =
    useViewMode()
  return (
    <div>
      <span data-testid="mode">{viewMode}</span>
      <span data-testid="reason">{fallbackReason ?? 'none'}</span>
      <span data-testid="webgl">{String(webglSupported)}</span>
      <button type="button" onClick={() => setViewMode('classic')}>
        to-classic
      </button>
      <button type="button" onClick={() => setViewMode('3d')}>
        to-3d
      </button>
    </div>
  )
}

describe('3D Diorama station config', () => {
  it('defines 6 unique stations with shortcuts 1-6', () => {
    expect(STATIONS).toHaveLength(6)
    const ids = new Set(STATIONS.map((s) => s.id))
    const shortcuts = STATIONS.map((s) => s.shortcut)
    expect(ids.size).toBe(6)
    expect(shortcuts).toEqual(['1', '2', '3', '4', '5', '6'])
  })
})

describe('ViewModeProvider', () => {
  const originalGetContext = HTMLCanvasElement.prototype.getContext
  const originalMatchMedia = window.matchMedia

  beforeEach(() => {
    window.localStorage.clear()
    window.history.replaceState({}, '', '/')
  })

  afterEach(() => {
    HTMLCanvasElement.prototype.getContext = originalGetContext
    window.matchMedia = originalMatchMedia
    vi.restoreAllMocks()
  })

  it('falls back to classic when WebGL is unavailable', () => {
    HTMLCanvasElement.prototype.getContext = vi.fn().mockReturnValue(null)
    render(
      <ViewModeProvider>
        <ViewModeProbe />
      </ViewModeProvider>,
    )
    expect(screen.getByTestId('mode').textContent).toBe('classic')
    expect(screen.getByTestId('reason').textContent).toBe('no-webgl')
    expect(screen.getByTestId('webgl').textContent).toBe('false')
  })

  it('defaults to 3d when WebGL is available and persists manual toggle', () => {
    HTMLCanvasElement.prototype.getContext = vi
      .fn()
      .mockReturnValue({})
    window.matchMedia = vi.fn().mockReturnValue({
      matches: false,
    })

    render(
      <ViewModeProvider>
        <ViewModeProbe />
      </ViewModeProvider>,
    )
    expect(screen.getByTestId('mode').textContent).toBe('3d')

    fireEvent.click(screen.getByText('to-classic'))
    expect(screen.getByTestId('mode').textContent).toBe('classic')
    expect(window.localStorage.getItem('portfolio-view')).toBe('classic')
  })

  it('falls back to classic when prefers-reduced-motion is enabled', () => {
    HTMLCanvasElement.prototype.getContext = vi
      .fn()
      .mockReturnValue({})
    window.matchMedia = vi.fn().mockReturnValue({
      matches: true,
    })

    render(
      <ViewModeProvider>
        <ViewModeProbe />
      </ViewModeProvider>,
    )
    expect(screen.getByTestId('mode').textContent).toBe('classic')
    expect(screen.getByTestId('reason').textContent).toBe('reduced-motion')
  })
})

describe('DioramaHUD', () => {
  it('renders identity, DLI credential, all 6 stations, and Classic View button', () => {
    const onSelect = vi.fn()
    const onClassic = vi.fn()

    render(
      <DioramaHUD
        activeStation="projects"
        hoveredStation={null}
        onSelectStation={onSelect}
        onHoverStation={vi.fn()}
        onResetCamera={vi.fn()}
        onSwitchToClassic={onClassic}
      />,
    )

    expect(screen.getByText('LI KWAN HO JASON')).toBeInTheDocument()
    expect(
      screen.getByText(
        'Certified Instructor, NVIDIA DLI: Fundamentals of Deep Learning',
      ),
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Skills/i }))
    expect(onSelect).toHaveBeenCalledWith('skills')

    fireEvent.click(screen.getByRole('button', { name: /Classic View/i }))
    expect(onClassic).toHaveBeenCalledTimes(1)
  })
})

describe('StationDrawer', () => {
  it('renders real project section content and closes on Escape', () => {
    const onClose = vi.fn()
    render(
      <StationDrawer
        stationId="projects"
        onClose={onClose}
        onSelectStation={vi.fn()}
      />,
    )

    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /Clawix:/i }),
    ).toBeInTheDocument()

    fireEvent.keyDown(window, { key: 'Escape' })
    expect(onClose).toHaveBeenCalledTimes(1)
  })
})
