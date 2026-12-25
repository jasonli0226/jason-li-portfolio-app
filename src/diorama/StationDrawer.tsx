import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import About from '../sections/About'
import Awards from '../sections/Awards'
import Contact from '../sections/Contact'
import Experience from '../sections/Experience'
import Projects from '../sections/Projects'
import Research from '../sections/Research'
import Skills from '../sections/Skills'
import type { StationId } from './stations'
import { STATIONS, STATION_BY_ID } from './stations'

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

type StationDrawerProps = {
  stationId: StationId | null
  onClose: () => void
  onSelectStation: (id: StationId) => void
}

function StationContent({ stationId }: { stationId: StationId }) {
  switch (stationId) {
    case 'projects':
      return <Projects />
    case 'skills':
      return <Skills />
    case 'experience':
      return <Experience />
    case 'research':
      return (
        <>
          <Awards />
          <Research />
        </>
      )
    case 'about':
      return <About />
    case 'contact':
      return <Contact />
  }
}

export default function StationDrawer({
  stationId,
  onClose,
  onSelectStation,
}: StationDrawerProps) {
  const panelRef = useRef<HTMLElement | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  // Move focus into the dialog when opened and restore focus on close.
  useEffect(() => {
    if (stationId) {
      if (!previousFocusRef.current && document.activeElement instanceof HTMLElement) {
        previousFocusRef.current = document.activeElement
      }
      const focusTarget = closeButtonRef.current ?? panelRef.current
      focusTarget?.focus()
      return
    }

    const toRestore = previousFocusRef.current
    previousFocusRef.current = null
    toRestore?.focus()
  }, [stationId])

  // Keyboard handling: Escape closes and Tab/Shift+Tab stays trapped inside the modal dialog.
  useEffect(() => {
    if (!stationId) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key !== 'Tab' || !panelRef.current) return

      const focusables = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      )
      if (focusables.length === 0) {
        e.preventDefault()
        return
      }
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement

      if (e.shiftKey && (active === first || !panelRef.current.contains(active))) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && (active === last || !panelRef.current.contains(active))) {
        e.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [stationId, onClose])

  const station = stationId ? STATION_BY_ID[stationId] : null
  const currentIdx = stationId
    ? STATIONS.findIndex((s) => s.id === stationId)
    : -1

  const stepStation = (delta: number) => {
    if (currentIdx < 0) return
    const next = STATIONS[(currentIdx + delta + STATIONS.length) % STATIONS.length]
    onSelectStation(next.id)
  }

  return (
    <AnimatePresence>
      {station && stationId && (
        <>
          {/* Click-outside dismiss overlay */}
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/35 backdrop-blur-[2px]"
            aria-hidden
          />

          {/* Slide-over panel */}
          <motion.aside
            ref={panelRef}
            key="drawer-panel"
            role="dialog"
            aria-modal="true"
            aria-label={station.label}
            tabIndex={-1}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed top-0 right-0 bottom-0 z-50 flex w-full max-w-2xl flex-col border-l border-[var(--line)] bg-[var(--bg-base)]/95 shadow-2xl backdrop-blur-xl outline-none"
          >
            {/* Sticky drawer header */}
            <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] px-5 py-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{
                      backgroundColor: station.accent,
                      boxShadow: `0 0 10px ${station.accent}`,
                    }}
                  />
                  <h2 className="truncate font-mono text-sm font-bold text-[var(--text)]">
                    {station.label}
                  </h2>
                </div>
                <p className="mt-0.5 truncate text-xs text-[var(--text-soft)]">
                  {station.tagline}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepStation(-1)}
                  aria-label="Previous station"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface-strong)] text-[var(--text-soft)] transition hover:text-[var(--text)]"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => stepStation(1)}
                  aria-label="Next station"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface-strong)] text-[var(--text-soft)] transition hover:text-[var(--text)]"
                >
                  <ChevronRight size={16} />
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close panel"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface-strong)] text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Scrollable section body */}
            <div className="diorama-drawer-content flex-1 overflow-y-auto px-2 pb-10">
              <StationContent stationId={stationId} />
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
