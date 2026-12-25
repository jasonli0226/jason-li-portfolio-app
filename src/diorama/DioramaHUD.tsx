import {
  BadgeCheck,
  BookOpenText,
  Github,
  RotateCcw,
} from 'lucide-react'
import ThemeToggle from '../components/ThemeToggle'
import { dliCredential } from '../data/awards'
import { profile } from '../data/profile'
import type { StationId } from './stations'
import { STATIONS } from './stations'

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
  return (
    <div className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-between p-3 sm:p-5">
      {/* Top Bar */}
      <div className="flex items-start justify-between gap-3">
        {/* Identity badge */}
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
          Drag to orbit · Scroll to zoom · Click any room object or press 1–6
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
                className={
                  'flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 font-mono text-xs font-medium transition ' +
                  (isActive
                    ? 'bg-[var(--accent)]/18 text-[var(--text)] ring-1 ring-[var(--accent)]'
                    : isHovered
                      ? 'bg-[var(--surface-strong)] text-[var(--text)]'
                      : 'text-[var(--text-soft)] hover:bg-[var(--surface-strong)] hover:text-[var(--text)]')
                }
              >
                <span
                  className="inline-block h-2 w-2 rounded-full"
                  style={{
                    backgroundColor: station.accent,
                    boxShadow: isActive ? `0 0 8px ${station.accent}` : 'none',
                  }}
                />
                <span>{station.shortLabel}</span>
                <kbd
                  aria-hidden="true"
                  className="hidden rounded border border-[var(--line)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] leading-none opacity-70 lg:inline-block"
                >
                  {station.shortcut}
                </kbd>
              </button>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
