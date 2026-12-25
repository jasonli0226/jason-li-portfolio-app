import { fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ViewModeProvider, useViewMode } from '../context/ViewModeContext'
import { dliCredential } from '../data/awards'
import { profile } from '../data/profile'
import DioramaHUD from '../diorama/DioramaHUD'
import StationDrawer from '../diorama/StationDrawer'
import type { StationId } from '../diorama/stations'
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

function DrawerHarness() {
  const [open, setOpen] = useState<StationId | null>(null)
  return (
    <div>
      <button type="button" onClick={() => setOpen('projects')}>
        Open Projects
      </button>
      <StationDrawer
        stationId={open}
        onClose={() => setOpen(null)}
        onSelectStation={setOpen}
      />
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
  const originalMatchMedia = window.matchMedia
  const originalInnerWidth = window.innerWidth

  beforeEach(() => {
    window.localStorage.clear()
    window.history.replaceState({}, '', '/')
    Object.defineProperty(window, 'innerWidth', {
      configurable: true,
      writable: true,
      value: 1280,
    })
  })

  afterEach(() => {
    window.matchMedia = originalMatchMedia
    Object.defineProperty(window, 'innerWidth', {
      configurable: true,
      writable: true,
      value: originalInnerWidth,
    })
    vi.restoreAllMocks()
  })

  it('falls back to classic when WebGL is unavailable', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
    render(
      <ViewModeProvider>
        <ViewModeProbe />
      </ViewModeProvider>,
    )
    expect(screen.getByTestId('mode').textContent).toBe('classic')
    expect(screen.getByTestId('reason').textContent).toBe('no-webgl')
    expect(screen.getByTestId('webgl').textContent).toBe('false')
  })

  it('switches to 3d on desktop when WebGL is available and persists manual toggle', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
      {} as never,
    )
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

  it('stays in classic mode on mobile viewports (<768px) by default', () => {
    Object.defineProperty(window, 'innerWidth', {
      configurable: true,
      writable: true,
      value: 390,
    })
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
      {} as never,
    )
    window.matchMedia = vi.fn().mockReturnValue({
      matches: false,
    })

    render(
      <ViewModeProvider>
        <ViewModeProbe />
      </ViewModeProvider>,
    )
    expect(screen.getByTestId('mode').textContent).toBe('classic')
    expect(screen.getByTestId('reason').textContent).toBe('mobile-viewport')
  })

  it('falls back to classic when prefers-reduced-motion is enabled', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
      {} as never,
    )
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

  it('falls back to classic when navigator.connection.saveData is enabled', () => {
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean }
    }
    const originalConnection = nav.connection
    Object.defineProperty(nav, 'connection', {
      configurable: true,
      value: { saveData: true },
    })

    try {
      vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
        {} as never,
      )
      window.matchMedia = vi.fn().mockReturnValue({
        matches: false,
      })

      render(
        <ViewModeProvider>
          <ViewModeProbe />
        </ViewModeProvider>,
      )
      expect(screen.getByTestId('mode').textContent).toBe('classic')
      expect(screen.getByTestId('reason').textContent).toBe('save-data')
    } finally {
      Object.defineProperty(nav, 'connection', {
        configurable: true,
        value: originalConnection,
      })
    }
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

    expect(screen.getByText(profile.name)).toBeInTheDocument()
    expect(screen.getByText(dliCredential)).toBeInTheDocument()
    expect(screen.getByLabelText('Career highlights')).toBeInTheDocument()

    // Toggle keyboard shortcut keycaps off and verify persistence
    const keycapToggle = screen.getByRole('button', {
      name: /Hide keyboard shortcut keycaps/i,
    })
    fireEvent.click(keycapToggle)
    expect(window.localStorage.getItem('portfolio-show-keycaps')).toBe('false')
    expect(
      screen.getByRole('button', { name: /Show keyboard shortcut keycaps/i }),
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Skills/i }))
    expect(onSelect).toHaveBeenCalledWith('skills')

    fireEvent.click(screen.getByRole('button', { name: /Classic View/i }))
    expect(onClassic).toHaveBeenCalledTimes(1)
  })
})

describe('StationDrawer', () => {
  it('moves focus into the dialog, renders real project content, and restores focus on Escape', () => {
    render(<DrawerHarness />)
    const trigger = screen.getByRole('button', { name: 'Open Projects' })
    trigger.focus()
    expect(document.activeElement).toBe(trigger)

    fireEvent.click(trigger)

    const dialog = screen.getByRole('dialog')
    expect(dialog).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /jas-agent:/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /Clawix:/i }),
    ).toBeInTheDocument()
    expect(dialog.contains(document.activeElement)).toBe(true)

    fireEvent.keyDown(window, { key: 'Escape' })
    expect(document.activeElement).toBe(trigger)
  })

  it('traps Tab and Shift+Tab focus within the open dialog', () => {
    render(<DrawerHarness />)
    fireEvent.click(screen.getByRole('button', { name: 'Open Projects' }))

    const dialog = screen.getByRole('dialog')
    const focusables = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    )
    expect(focusables.length).toBeGreaterThan(2)

    const first = focusables[0]
    const last = focusables[focusables.length - 1]

    // Shift+Tab on first focusable wraps to last
    first.focus()
    fireEvent.keyDown(window, { key: 'Tab', shiftKey: true })
    expect(document.activeElement).toBe(last)

    // Tab on last focusable wraps to first
    fireEvent.keyDown(window, { key: 'Tab' })
    expect(document.activeElement).toBe(first)
    expect(dialog.contains(document.activeElement)).toBe(true)
  })
})
