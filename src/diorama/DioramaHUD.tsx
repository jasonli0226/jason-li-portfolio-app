import {
  BadgeCheck,
  BookOpenText,
  Github,
  Keyboard,
  RotateCcw,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import ThemeToggle from '../components/ThemeToggle'
import { dliCredential } from '../data/awards'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import type { StationId } from './stations'
import { STATIONS } from './stations'

const KEYCAPS_STORAGE_KEY = 'portfolio-show-keycaps'

type DioramaHUDProps = {
  activeStation: StationId | null
  hoveredStation: StationId | null
  onSelectStation: (id: StationId) => void
  onHoverStation: (id: StationId | null) => void
  onResetCamera: () => void
  onSwitchToClassic: () => void
}

export default function DioramaHUD({
  activeStation,
  hoveredStation,
  onSelectStation,
  onHoverStation,
  onResetCamera,
  onSwitchToClassic,
}: DioramaHUDProps) {
  const [showKeycaps, setShowKeycaps] = useState(true)

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(KEYCAPS_STORAGE_KEY)
      if (stored === 'false') setShowKeycaps(false)
    } catch {
      // Ignore storage read errors in restricted browsing contexts.
    }
  }, [])

  function toggleKeycaps() {
    setShowKeycaps((prev) => {
      const next = !prev
      try {
        window.localStorage.setItem(KEYCAPS_STORAGE_KEY, String(next))
      } catch {
        // Ignore storage write errors in restricted browsing contexts.
      }
      return next
    })
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-between p-3 sm:p-5">
      {/* Top Bar */}
      <div className="flex items-start justify-between gap-3">
        {/* Identity badge + first-sight proof strip */}
        <div className="pointer-events-auto max-w-md rounded-2xl border border-[var(--line)] bg-[var(--header-bg)]/90 px-4 py-3 shadow-xl backdrop-blur-xl">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--accent)]" />
            <span className="font-mono text-[11px] font-semibold tracking-wider text-[var(--accent)] uppercase">
              3D AI Lab · Interactive
            </span>
          </div>
          <h1 className="mt-1 text-lg font-extrabold tracking-tight text-[var(--text)] sm:text-xl">
            {profile.name}
          </h1>
          <p className="text-xs font-medium text-[var(--text-soft)] sm:text-sm">
            {profile.title}
          </p>
          <p className="mt-1.5 hidden items-center gap-1.5 font-mono text-[11px] text-[var(--accent)] sm:inline-flex">
            <BadgeCheck className="h-3.5 w-3.5 shrink-0" aria-hidden />
            <span>{dliCredential}</span>
          </p>
          <div
            aria-label="Career highlights"
            className="mt-2 hidden flex-wrap items-center gap-x-2 gap-y-1 border-t border-[var(--line)] pt-2 font-mono text-[10.5px] text-[var(--text-soft)] sm:flex"
          >
            <span>10+ yrs</span>
            <span aria-hidden>·</span>
            <span>{projects.length} projects</span>
            <span aria-hidden>·</span>
            <span>Geneva Gold</span>
            <span aria-hidden>·</span>
            <span>NCTA Best Paper</span>
          </div>
        </div>

        {/* Right controls */}
        <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={onSwitchToClassic}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--chip-line)] bg-[var(--header-bg)]/90 px-3.5 font-mono text-xs font-semibold text-[var(--text)] shadow-md backdrop-blur-xl transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <BookOpenText size={14} aria-hidden />
            <span>Classic View</span>
          </button>

          <button
            type="button"
            onClick={onResetCamera}
            aria-label="Reset 3D camera view"
            title="Reset camera (R)"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--chip-line)] bg-[var(--header-bg)]/90 text-[var(--text)] shadow-md backdrop-blur-xl transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <RotateCcw size={15} />
          </button>

          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--chip-line)] bg-[var(--header-bg)]/90 text-[var(--text)] shadow-md backdrop-blur-xl transition hover:border-[var(--accent)] hover:text-[var(--accent)] sm:inline-flex"
          >
            <Github size={16} />
          </a>

          <ThemeToggle />
        </div>
      </div>

      {/* Bottom Dock */}
      <div className="flex flex-col items-center gap-2">
        <p className="hidden rounded-full border border-[var(--line)] bg-[var(--header-bg)]/75 px-3 py-1 font-mono text-[11px] text-[var(--text-soft)] backdrop-blur-md md:block">
          {showKeycaps
            ? 'Drag to orbit · Scroll to zoom · Click any room object or press 1–6'
            : 'Drag to orbit · Scroll to zoom · Click any room object'}
        </p>

        <nav
          aria-label="3D Diorama Stations"
          className="pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-2xl border border-[var(--line)] bg-[var(--header-bg)]/90 p-1.5 shadow-2xl backdrop-blur-xl"
        >
          {STATIONS.map((station) => {
            const isActive = activeStation === station.id
            const isHovered = hoveredStation === station.id
            return (
              <button
                key={station.id}
                type="button"
                onClick={() => onSelectStation(station.id)}
                onMouseEnter={() => onHoverStation(station.id)}
                onMouseLeave={() => onHoverStation(null)}
                aria-pressed={isActive}
                title={`${station.label} — ${station.stat} (Press ${station.shortcut})`}
                className={
                  'flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 font-mono text-xs font-medium transition ' +
                  (isActive
                    ? 'bg-[var(--accent)]/18 text-[var(--text)] ring-1 ring-[var(--accent)]'
                    : isHovered
                      ? 'bg-[var(--surface-strong)] text-[var(--text)]'
                      : 'text-[var(--text-soft)] hover:bg-[var(--surface-strong)] hover:text-[var(--text)]')
                }
              >
                {showKeycaps && (
                  <kbd
                    aria-hidden="true"
                    className="hidden h-5 min-w-5 items-center justify-center rounded-md border border-[var(--line)] border-b-2 bg-[var(--bg-base)]/90 px-1 font-mono text-[10px] font-bold leading-none text-[var(--text-soft)] shadow-[0_1px_0_var(--line)] lg:inline-flex"
                  >
                    {station.shortcut}
                  </kbd>
                )}
                <span
                  className="inline-block h-2 w-2 rounded-full"
                  style={{
                    backgroundColor: station.accent,
                    boxShadow: isActive ? `0 0 8px ${station.accent}` : 'none',
                  }}
                />
                <span>{station.shortLabel}</span>
              </button>
            )
          })}

          <div
            aria-hidden
            className="mx-0.5 hidden h-5 w-px bg-[var(--line)] lg:block"
          />

          <button
            type="button"
            onClick={toggleKeycaps}
            aria-pressed={showKeycaps}
            aria-label={
              showKeycaps
                ? 'Hide keyboard shortcut keycaps'
                : 'Show keyboard shortcut keycaps'
            }
            title={
              showKeycaps
                ? 'Hide keyboard shortcut keycaps'
                : 'Show keyboard shortcut keycaps'
            }
            className={
              'hidden h-8 w-8 shrink-0 items-center justify-center rounded-xl transition lg:inline-flex ' +
              (showKeycaps
                ? 'text-[var(--accent)] hover:bg-[var(--surface-strong)]'
                : 'text-[var(--text-muted)] hover:bg-[var(--surface-strong)] hover:text-[var(--text)]')
            }
          >
            <Keyboard size={15} />
          </button>
        </nav>
      </div>
    </div>
  )
}
